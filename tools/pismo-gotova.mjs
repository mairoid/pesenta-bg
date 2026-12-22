#!/usr/bin/env node
// Писмото с готовата песен във вида на писмото с откъса (22.12.2026). Без мрежа.
//   node tools/pismo-gotova.mjs <данни.json> <изход.html>     печата темата (полето "tema" за kachi)
// данни.json: { "ime": "Мария", "zaKogo": "Иван",
//   "lichno": "изречението с нещо от разказа",
//   "pesni": [{ "zaglavie": "Пак теб", "slug": "pak-teb", "sek": 187,
//               "kartinka": "mail-pak-teb.jpg"  (по желание; сама е mail-<slug>.jpg, false = без),
//               "nadpis": "Версия 1" (по желание), "lichno": "…" (по желание, при две и повече) }],
//   "dopalnitelno": ["още един абзац"]          по желание, преди изречението за MP3
//   "pozhelanie": "Весели празници! 💛" }
// Песента се отваря от картинката и от бутона (Мирослав: „По-добре е“). Без плейър горе и без съвета
// „Просто слушай“ (Мирослав, 22.12.2026). Старо поле savet се пренебрегва.
// Картинката стои веднъж, под първата песен; друга се показва само ако е различна.
// Клиент от чужда страница → tools/pismo-ezik.mjs; песен с видео → tools/video-pismo.mjs (същият вид).
import fs from "node:fs";
import path from "node:path";
import { toploPismo, toploAbzac as A, toploButon } from "../worker/src/pismo-toplo.js";

export const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const B = (t) => '<b style="color:#F4F2FF;">' + t + "</b>";
const TBL = 'role="presentation" cellpadding="0" cellspacing="0" border="0"', F = "font-family:'Segoe UI',Arial,sans-serif;";

export const kolazh = (url, src, alt) => {
  const img = '<img src="' + esc(src) + '" width="510" alt="' + esc(alt) + '" style="display:block;font-size:15px;color:#F4F2FF;width:100%;max-width:510px;height:auto;border:0;border-radius:14px;">';
  return '<table ' + TBL + ' width="100%" style="margin:6px 0 22px 0;"><tr><td>' + '<a href="' + url + '" style="text-decoration:none;">' + img + "</a>" + "</td></tr></table>";
};

export function trustpilot(tekst) {
  const u = "https://www.trustpilot.com/evaluate/pesenta.bg";
  return '<table ' + TBL + ' style="margin:0 0 22px 0;"><tr><td bgcolor="#FFFFFF" style="background-color:#FFFFFF;border:1px solid #FFFFFF;border-radius:999px;padding:10px 22px;">' +
    '<table ' + TBL + '><tr><td style="' + F + 'font-size:15px;font-weight:bold;color:#191919;white-space:nowrap;"><a href="' + u + '" style="color:#191919;text-decoration:none;">' + tekst + "</a></td>" +
    '<td width="8" style="width:8px;font-size:0;">&nbsp;</td><td><a href="' + u + '" style="text-decoration:none;"><img src="https://pesenta.bg/assets/img/mail-trustpilot.png" width="98" height="22" alt="Trustpilot" ' +
    'style="display:block;width:98px;height:22px;border:0;' + F + 'font-size:15px;font-weight:bold;color:#191919;"></a></td></tr></table></td></tr></table>';
}
/* Първо пътят за корекция, после оценката: сайтът обещава безплатна корекция (poruchay.html), а писмото
   мълчеше и пращаше направо в Trustpilot (одит 22.12.2026). Молбата е за всички, не само за доволните. */
export const KOREKCIYA = "Ако някоя дума, име или ударение не звучи както трябва, отговори на това писмо и напиши коя. Една корекция е безплатна.";
export const MOLBA = "И една молба за след първото слушане: " + B("оцени ни в Trustpilot.") + " Отнема около минута, а така и други хора ще ни намерят.";

export function gotovaPismo(d) {
  const l = (d.pesni || []).map((p) => {
    if (!p.zaglavie || !/^[a-z0-9-]{1,80}$/.test(p.slug || "")) throw new Error("лоша песен: " + JSON.stringify(p));
    const k = p.kartinka === false ? "" : p.kartinka || "mail-" + p.slug + ".jpg";
    if (k && !/^[a-z0-9-]+\.(jpg|png)$/.test(k)) throw new Error("лоша картинка: " + k);
    return { ...p, url: "https://pesenta.bg/pesni/" + p.slug + ".html", k };
  });
  if (!l.length) throw new Error("няма песни");
  const mn = l.length > 1, za = d.zaKogo ? " за " + d.zaKogo : "";
  /* Две версии на една песен: темата и заглавието остават в единствено число. */
  const versii = mn && l.every((p) => p.zaglavie === l[0].zaglavie);
  if (versii && l.some((p) => !p.nadpis)) throw new Error("еднакви заглавия искат nadpis („Версия 1“, „Версия 2“)");
  const edna = !mn || versii, kav = (p) => "„" + esc(p.zaglavie) + "“";
  const tema = edna ? "Песента" + za + " е готова — „" + l[0].zaglavie + "“" : "Песните" + za + " са готови";
  const chuy = (p) => (!mn ? "Чуй песента" : versii ? "Чуй " + esc(p.nadpis.charAt(0).toLowerCase() + p.nadpis.slice(1)) : "Чуй " + kav(p));
  let predna = "";
  const pesen = (p) => {
    const nova = p.k && p.k !== predna; if (p.k) predna = p.k;
    return (mn && p.lichno ? A(B(kav(p)) + " — " + esc(p.lichno)) : "") +
      (nova ? kolazh(p.url, "https://pesenta.bg/assets/img/" + p.k, "„" + p.zaglavie + "“" + za) : "") + toploButon(p.url, chuy(p));
  };
  const html = toploPismo({
    lang: "bg", subject: tema, predi: d.lichno || (edna ? "Чуй я, виж текста и я свали." : "Чуй ги, виж текстовете и ги свали."), nadzaglavie: edna ? "Песен по поръчка" : "Песни по поръчка", zaglavie: edna ? "Песента" + esc(za) + " е готова" : "Песните" + esc(za) + " са готови",
    redove: [
      A(d.ime ? "Здравей, " + esc(d.ime) + "!" : "Здравей!"),
      A((edna ? "Казва се " + B(kav(l[0])) : "Казват се " + l.map((p) => B(kav(p))).join(" и ")) + "." + (d.lichno ? " " + esc(d.lichno) : "")),
      ...(d.dopalnitelno || []).map((t) => A(esc(t))),
      ...l.map(pesen),
      A(mn ? (l.length === 2 ? "И двете" : "Всички") + " са прикачени и към това писмо като MP3. Всяка има своя страница с текста и бутон за сваляне."
           : "Прикачена е и към това писмо като MP3. Има и своя страница с текста и бутон за сваляне."),
      A(KOREKCIYA), A(MOLBA), trustpilot("Остави оценка в"),
      d.pozhelanie ? A(esc(d.pozhelanie)) : ""
    ]
  });
  return { tema, html };
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const [vh, izh] = process.argv.slice(2);
  if (!izh) { console.error("node tools/pismo-gotova.mjs <данни.json> <изход.html>"); process.exit(2); }
  const r = gotovaPismo(JSON.parse(fs.readFileSync(vh, "utf8")));
  fs.writeFileSync(izh, r.html);
  console.log(JSON.stringify({ ok: true, tema: r.tema, html: path.resolve(izh) }));
}
