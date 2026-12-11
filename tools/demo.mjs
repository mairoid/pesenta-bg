// Демо за НЕПЛАТЕНА поръчка (07.12.2026) — правилата и писмото. Чисти функции, без мрежа.
// Ползва ги tools/odobrenie.mjs (командите neplateni, demo-zapochni, demo-tg) и тестът
// tools/demo-proba.mjs. Веригата е описана в worker/src/telegram.js.

export const DEMO_MIN_MIN = 15;         // толкова минути след брифа не се пипа: клиентът може още да плаща
export const DEMO_MAX_CH = 24;          // по-стар бриф не получава демо
export const DEMO_MAX_CH_ISKANO = 72;   // когато Мирослав сам го поиска: докато вървят напомнянията
export const DEMO_NA_DEN = 5;          // таван на демата за едно денонощие (всяко е 20 + 1 кредита в Suno)
export const DEMO_DNI_NA_IMEIL = 30;    // едно демо на адрес за толкова дни
export const DEMO_MIN_SEK = 12;
export const DEMO_MAX_SEK = 30;         // „не повече от 20–30 секунди“
export const DEMO_MIN_RAZKAZ = 60;      // под толкова знака в брифа няма от какво да стане песен
export const DEMO_SUNO_MIN = 150;       // под този баланс в Suno демо не се прави — кредитите са за платените

const VATRESHNI = /@(russev\.net|pesenta\.bg|energieausweis-shop\.at)$/i;
const IMEIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const SLUG_RE = /^[a-z0-9-]{1,60}$/;

const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function brifEmail(poleta) {
  return String((poleta && poleta.email) || "").trim().toLowerCase();
}

/* Става ли тази неплатена поръчка за демо. r = ред от briefs с poleta като обект;
   k = { platilDrug, demoNaImeil, dnes } — това, което се пита от базата.
   Връща { reshenie: "chakay" | "propusni" | "demo", prichini, minuti, email }. */
export function demoReshenie(r, segaMs, k) {
  k = k || {};
  const p = r.poleta || {};
  const email = brifEmail(p);
  const minuti = Math.round((segaMs - Date.parse(r.created_at)) / 60000);
  const prichini = [];
  /* k.poIskane (09.12.2026): Мирослав сам е поискал демото от Telegram. Тогава падат моите
     предпазни числа — възрастта до 24 ч (остава 72 ч, колкото вървят напомнянията), късият
     разказ, „едно демо на адрес“, таванът за деня и изчакването от 15 минути. Остават
     нещата, при които демо няма смисъл или не може да се прати. */
  const isk = !!k.poIskane;
  const maxCh = isk ? DEMO_MAX_CH_ISKANO : DEMO_MAX_CH;
  if (!(minuti >= 0)) prichini.push("брифът е с бъдеща дата");
  if (minuti > maxCh * 60) prichini.push("брифът е по-стар от " + maxCh + " часа");
  if (!IMEIL_RE.test(email)) prichini.push("без имейл");
  else if (VATRESHNI.test(email)) prichini.push("вътрешен адрес (проба)");
  if (/\(EN\)/.test(String(r.vid || ""))) prichini.push("поръчка от английския сайт");
  if (r.ezik && r.ezik !== "Български") prichini.push("език: " + r.ezik);
  if (/ваучер/i.test(String(r.vid || ""))) prichini.push("ваучер");
  const obem = ["razkaz", "qualities", "jokes", "must_have"].map((f) => String(p[f] || "")).join(" ").trim().length +
    (p.razkaz ? 0 : String(r.razkaz || "").trim().length);
  /* 11.12.2026, Мирослав: „правим демо за всички, които имат емейл“. Късият разказ и
     таванът за деня вече не спират демото; беден бриф → обща песен без измислени случки
     (ZADACHA, стъпка Д.4). DEMO_MIN_RAZKAZ и DEMO_NA_DEN остават само за справка. */
  void obem;
  const dnes = new Date(segaMs).toISOString().slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(p.event_date || "")) && p.event_date < dnes) prichini.push("поводът мина");
  if (k.platilDrug) prichini.push("платил с друга поръчка");
  if (!isk && k.demoNaImeil) prichini.push("този адрес вече получи демо в последните " + DEMO_DNI_NA_IMEIL + " дни");
  const reshenie = prichini.length ? "propusni" : !isk && minuti < DEMO_MIN_MIN ? "chakay" : "demo";
  return { reshenie, prichini, minuti, email };
}

/* Кодът, цената и касата според пакета. PESEN10 важи само за песен (19,90),
   PESENVIDEO10 — само за песен с видео (24,90). */
export function demoCena(plan, links) {
  const video = String(plan || "") === "pesenVideo" && !!links.video;
  return video
    ? { video: true, kod: "PESENVIDEO10", stara: "24,90 €", nova: "22,41 €", link: links.video }
    : { video: false, kod: "PESEN10", stara: "19,90 €", nova: "17,91 €", link: links.pesen };
}

const mss = (sek) => Math.floor(sek / 60) + ":" + String(Math.floor(sek % 60)).padStart(2, "0");

/* Писмото с демото: тъмният шаблон (brandPismo), карта-плейър към страницата /demo/<токен>,
   хапчето „♫ Хайде да я запеем!“ със задраскана стара и едра нова цена (вид, одобрен на 30.11),
   кодът вече е в линка. Връща и данните за страницата с плейъра (без имейл в тях). */
export async function demoPismo(d) {
  const { brandPismo, pismoAbzac } = await import("../worker/src/index.js");
  if (!/^PSN-[0-9]{6}-[0-9]{4}$/.test(d.orderNo || "")) throw new Error("лош номер");
  if (!/^[0-9a-f]{16}$/.test(d.token || "")) throw new Error("лош токен");
  if (!SLUG_RE.test(d.slug || "")) throw new Error("slug извън [a-z0-9-]: " + d.slug);
  if (!d.zaglavie) throw new Error("няма заглавие");
  if (!IMEIL_RE.test(String(d.email || "").trim())) throw new Error("няма имейл");
  const sek = Math.round(Number(d.sek));
  if (!(sek >= DEMO_MIN_SEK && sek <= DEMO_MAX_SEK)) throw new Error("демото е " + d.sek + " s — трябва да е между " + DEMO_MIN_SEK + " и " + DEMO_MAX_SEK);
  const c = demoCena(d.plan, d.links);
  if (!/^https:\/\/buy\.stripe\.com\//.test(c.link || "")) throw new Error("няма каса за плащане");

  const F = "font-family:'Segoe UI','Helvetica Neue',Arial,sans-serif;";
  const bezImeil = c.link + "?client_reference_id=" + encodeURIComponent(d.orderNo) + "&locale=bg&prefilled_promo_code=" + c.kod;
  const url = bezImeil + "&prefilled_email=" + encodeURIComponent(String(d.email).trim());
  const str = d.base + "/demo/" + d.token;
  const zaKogo = String(d.zaKogo || "").trim();
  const ime = String(d.ime || "").trim();

  const karta = '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:4px 0 18px 0;"><tr>' +
    '<td bgcolor="#1C1930" style="background-color:#1C1930;border-radius:16px;padding:14px 16px;">' +
    '<a href="' + esc(str) + '" style="text-decoration:none;display:block;">' +
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>' +
    '<td width="56" valign="middle" style="width:56px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>' +
    '<td width="52" height="52" align="center" valign="middle" bgcolor="#FF4D8D" style="width:52px;height:52px;background-color:#FF4D8D;' +
    'background-image:linear-gradient(135deg,#D2577F,#B4498F);border-radius:26px;' + F + 'font-size:20px;line-height:52px;color:#FFFFFF;">&#9654;</td></tr></table></td>' +
    '<td valign="middle" style="padding-left:14px;">' +
    '<p style="margin:0;' + F + 'font-size:16px;line-height:1.3;font-weight:bold;color:#F4F2FF;">' + esc(d.zaglavie) + "</p>" +
    '<p style="margin:2px 0 4px 0;' + F + 'font-size:12px;line-height:1.3;color:#A9A4C9;">' + (zaKogo ? "за " + esc(zaKogo) + " · " : "") + "припевът</p>" +
    '<p style="margin:0;' + F + 'font-size:13px;line-height:1;letter-spacing:1px;color:#FF4D8D;">▂▃▅▇▆▄▂▃▅▇▅▃▂▄▆▇▅▃▂▃▅</p></td>' +
    '<td width="44" align="right" valign="middle" style="width:44px;' + F + 'font-size:13px;color:#A9A4C9;">' + mss(sek) + "</td>" +
    "</tr></table></a></td></tr></table>";

  const hapche = '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 10px 0;"><tr>' +
    '<td bgcolor="#C8508A" style="background-color:#C8508A;background-image:linear-gradient(90deg,#D2577F,#B4498F);border-radius:999px;">' +
    '<a href="' + esc(url) + '" style="display:inline-block;padding:14px 28px;' + F + 'font-size:16px;font-weight:bold;color:#FFFFFF;text-decoration:none;border-radius:999px;">' +
    '♫ Хайде да я запеем! &nbsp;·&nbsp; <s style="font-size:13px;font-weight:normal;color:#FFC9DA;">' + c.stara + "</s>&nbsp; " +
    '<span style="font-size:17px;color:#FFFFFF;">' + c.nova + "</span></a></td></tr></table>";

  const subject = String(d.tema || "").trim() || ("Чуй припева на песента" + (zaKogo ? " за " + zaKogo : "") + " ♪");
  const redove = [
    pismoAbzac("Започнахме песента" + (zaKogo ? " за " + esc(zaKogo) : " ти") + ". Ето припева:"),
    karta,
    d.molba ? pismoAbzac(esc(String(d.molba).trim())) : "",
    pismoAbzac(c.video
      ? "Цялата песен и видеото са при теб до 24 часа след плащането."
      : "Цялата песен, с куплетите от твоята история, е при теб до 24 часа след плащането."),
    hapche,
    pismoAbzac("С код <strong>" + c.kod + "</strong> — вече е вътре. Останалото е музика ♪", "font-size:13px;color:#A9A4C9;"),
    pismoAbzac("Припевът е и прикачен към писмото. Ако вече не ти трябва, не е нужно да правиш нищо.", "font-size:13px;color:#8F8AB0;")
  ];
  const html = brandPismo(subject, "Здравей" + (ime ? ", " + esc(ime) : "") + ",", redove);
  const fail = d.slug + "-pripev.mp3";
  return {
    subject, html, url, fail, kod: c.kod, staraCena: c.stara, novaCena: c.nova, video: c.video, stranica: str,
    meta: { token: d.token, ime: zaKogo, zaglavie: d.zaglavie, porachka: d.orderNo, plashtane: bezImeil, staraCena: c.stara, novaCena: c.nova, fail, sek },
    pismo: { order_no: d.orderNo, to: String(d.email).trim(), toName: ime, subject, html, fail, kod: c.kod }
  };
}

/* Надписът под демото в Telegram — започва с „НЕПЛАТЕНА ПОРЪЧКА“, за да не се обърка с платена. */
export function demoNadpis(d) {
  const red = [
    "🟡 НЕПЛАТЕНА ПОРЪЧКА · " + d.orderNo + (d.proba ? " · 🧪 ПРОБА" : ""),
    "Демо за одобрение. Клиентът НЕ е платил.",
    "",
    (d.ime || "клиент") + (d.zaKogo ? " → за " + d.zaKogo : "") + (d.povod ? " · " + d.povod : "") + " · " + (d.video ? "песен с видео" : "песен"),
    "Бриф: преди " + (d.minuti >= 120 ? Math.round(d.minuti / 60) + " ч" : d.minuti + " мин") + " · плащане няма (проверено " + d.provereno + ")",
    "„" + d.zaglavie + "“ — припевът, " + mss(d.sek) + ", от версия " + d.izbrana,
    "Писмото: код " + d.kod + ", " + d.staraCena + " → " + d.novaCena,
    "До: " + d.email,
    "Suno: " + d.krediti + " кр.",
    "",
    "„Прати“ проверява пак плащането и чак тогава праща писмото."
  ];
  return red.join("\n").slice(0, 1020);
}
