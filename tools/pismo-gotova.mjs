#!/usr/bin/env node
// Писмото с готовата песен в тъмния вид (22.12.2026). Без мрежа.
//   node tools/pismo-gotova.mjs <данни.json> <изход.html>     печата темата (полето "tema" за kachi)
// данни.json: { "ime": "Мария", "zaKogo": "Иван",
//   "lichno": "изречението с нещо от разказа",
//   "pesni": [{ "zaglavie": "Пак теб", "slug": "pak-teb", "sek": 187,
//               "kartinka": "mail-pak-teb.jpg"  (по желание; сама е mail-<slug>.jpg, false = без),
//               "nadpis": "Версия 1" (по желание), "lichno": "…" (по желание, при две и повече) }],
//   "dopalnitelno": ["още един абзац"]          по желание, преди изречението за MP3
//   "savet": { "ime": "Иван", "na": "му" }      „Просто слушай“ — само по правилото от ZADACHA.md, В.7
//   "pozhelanie": "Весели празници! 💛" }
// Картинката стои веднъж, под първата песен; друга се показва само ако е различна.
// Клиент от чужда страница → tools/pismo-ezik.mjs; песен с видео → tools/video-pismo.mjs (същият вид).
import fs from "node:fs";
import path from "node:path";
import { toploPismo, malakPleyar, toploAbzac as A, toploButon, toplaRamka } from "../worker/src/pismo-toplo.js";

export const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const B = (t) => '<b style="color:#F4F2FF;">' + t + "</b>";
export const minuti = (sek) => { const n = Math.floor(Number(sek)); return n > 0 ? Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0") : ""; };
const TBL = 'role="presentation" cellpadding="0" cellspacing="0" border="0"', F = "font-family:'Segoe UI',Arial,sans-serif;";

/* По един малък плейър на песен, в тъмното поле горе. Писмата не пускат звук: води към страницата. */
export const pleyari = (l) => l.map((p, i) => (i ? '<div style="height:12px;font-size:0;line-height:12px;">&nbsp;</div>' : "") +
  malakPleyar({ url: p.url, zaglavie: esc(p.zaglavie), pripev: esc(p.nadpis), dalzh: minuti(p.sek), pusni: esc(p.pusni), tih: true })).join("");

export const kolazh = (url, src, alt) => '<table ' + TBL + ' width="100%" style="margin:4px 0 22px 0;"><tr><td>' +
  '<a href="' + url + '" style="text-decoration:none;"><img src="' + esc(src) + '" width="502" alt="' + esc(alt) + '" ' +
  'style="display:block;width:100%;max-width:502px;height:auto;border:0;border-radius:12px;"></a></td></tr></table>';

export function trustpilot(tekst) {
  const u = "https://www.trustpilot.com/evaluate/pesenta.bg";
  return '<table ' + TBL + ' style="margin:0 0 22px 0;"><tr><td bgcolor="#FFFFFF" style="background-color:#FFFFFF;border:1px solid #FFFFFF;border-radius:999px;padding:10px 22px;">' +
    '<table ' + TBL + '><tr><td style="' + F + 'font-size:15px;font-weight:bold;color:#191919;white-space:nowrap;"><a href="' + u + '" style="color:#191919;text-decoration:none;">' + tekst + "</a></td>" +
    '<td width="8" style="width:8px;font-size:0;">&nbsp;</td><td><a href="' + u + '" style="text-decoration:none;"><img src="https://pesenta.bg/assets/img/mail-trustpilot.png" width="98" height="22" alt="Trustpilot" ' +
    'style="display:block;width:98px;height:22px;border:0;' + F + 'font-size:15px;font-weight:bold;color:#191919;"></a></td></tr></table></td></tr></table>';
}
export const MOLBA = "И една малка молба, само ако ти е удобно: " + B("оцени ни в Trustpilot.") + " Отнема около минута, а за нас значи много — така и други хора ще ни намерят.";

export function gotovaPismo(d) {
  const l = (d.pesni || []).map((p) => {
    if (!p.zaglavie || !/^[a-z0-9-]{1,80}$/.test(p.slug || "")) throw new Error("лоша песен: " + JSON.stringify(p));
    const k = p.kartinka === false ? "" : p.kartinka || "mail-" + p.slug + ".jpg";
    if (k && !/^[a-z0-9-]+\.(jpg|png)$/.test(k)) throw new Error("лоша картинка: " + k);
    return { ...p, url: "https://pesenta.bg/pesni/" + p.slug + ".html", k };
  });
  if (!l.length) throw new Error("няма песни");
  if (d.savet && (!d.savet.ime || !/^(му|ѝ)$/.test(d.savet.na || ""))) throw new Error("savet иска ime и na: му или ѝ");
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
    lang: "bg", subject: tema, nadzaglavie: edna ? "Песен по поръчка" : "Песни по поръчка", zaglavie: edna ? "Песента" + esc(za) + " е готова" : "Песните" + esc(za) + " са готови",
    gore: pleyari(l.map((p) => ({ ...p, nadpis: p.nadpis || "Цялата песен", pusni: "Чуй „" + p.zaglavie + "“" }))),
    redove: [
      A(d.ime ? "Здравей, " + esc(d.ime) + "!" : "Здравей!"),
      A((edna ? "Казва се " + B(kav(l[0])) : "Казват се " + l.map((p) => B(kav(p))).join(" и ")) + "." + (d.lichno ? " " + esc(d.lichno) : "")),
      ...(d.dopalnitelno || []).map((t) => A(esc(t))),
      ...l.map(pesen),
      A(mn ? (l.length === 2 ? "И двете" : "Всички") + " са прикачени и към това писмо като MP3. Всяка има своя страница с текста и бутон за сваляне."
           : "Прикачена е и към това писмо като MP3. Има и своя страница с текста и бутон за сваляне."),
      d.savet ? toplaRamka(B("Един съвет, преди да я пуснеш на " + esc(d.savet.ime) + ".") + " Избери тих момент, когато сте само двамата. Не обяснявай нищо предварително. Подай " + d.savet.na + " телефона и кажи само:", "„Просто слушай.“") : "",
      A(MOLBA), trustpilot("Остави оценка в"),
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
