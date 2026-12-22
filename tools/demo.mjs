// Демо за НЕПЛАТЕНА поръчка (07.12.2026) — правилата и писмото. Чисти функции, без мрежа.
// Ползва ги tools/odobrenie.mjs (командите neplateni, demo-zapochni, demo-tg) и тестът
// tools/demo-proba.mjs. Веригата е описана в worker/src/telegram.js.

import { IME_NA_EZIK, ezikOtVid, imaDemo, imeNaEzika, tekstoveDemo } from "../worker/src/ezici.js";
import { langKod, naglasiEzik } from "../worker/src/ezik-html.js";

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
  /* 18.12.2026, Мирослав: „да правим демото за всички езици“. Езикът на песента и английският
     сайт вече не са причина. Остава само песен с видео от чужда форма: за нея няма текст. */
  if (String(p.plan || "") === "pesenVideo" && ezikOtVid(r.vid) !== "bg") prichini.push("песен с видео от чужда форма");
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
export function demoCena(plan, links, pct) {
  const video = String(plan || "") === "pesenVideo" && !!links.video;
  /* 20 % (решение на Мирослав, 12.12.2026: „дай опция за 20 % отстъпка с демо“) — втори бутон
     в Telegram. PRIYATELI20 е проверен на касата на песента (19,90 → 15,92). За песен с видео
     код за 20 % в Stripe няма (PESENVIDEO20 е „невалиден“, PRIYATELI20 не важи за видеото),
     затова там 20 % не се предлага (null), докато не се направи такъв код. */
  // Без отстъпка (12.12.2026: „бота да има опция за писмо без отстъпка“): пълна цена, без код.
  if (pct !== undefined && pct !== null && Number(pct) === 0) {
    return video
      ? { video: true, pct: 0, kod: "", stara: "24,90 €", nova: "24,90 €", link: links.video }
      : { video: false, pct: 0, kod: "", stara: "19,90 €", nova: "19,90 €", link: links.pesen };
  }
  if (Number(pct) === 20) {
    return video ? null : { video: false, pct: 20, kod: "PRIYATELI20", stara: "19,90 €", nova: "15,92 €", link: links.pesen };
  }
  return video
    ? { video: true, pct: 10, kod: "PESENVIDEO10", stara: "24,90 €", nova: "22,41 €", link: links.video }
    : { video: false, pct: 10, kod: "PESEN10", stara: "19,90 €", nova: "17,91 €", link: links.pesen };
}

const mss = (sek) => Math.floor(sek / 60) + ":" + String(Math.floor(sek % 60)).padStart(2, "0");

/* Писмото с демото — нов вид от 11.12.2026. Мирослав: „изглежда много архаично, прекалено
   много розово“, после „малко златисто, розово-оранжево като цветовете на сайта, луксозно“.
   Собствена обвивка, не brandPismo: тъмен фон на сайта, тънка златна рамка и надпис,
   заглавие с Georgia, розово-оранжевата преливка на сайта (#FF4D8D → #FFA14D) само в бутона
   за пускане, изсвирените ленти и бутона за плащане. Текстът „Хайде да я запеем!“ и
   задрасканата цена остават (одобрени на 30.11). Логото logo-mail-v1-podpis.png е с
   печен фон #12101F, затова картата е в същия цвят. */
export async function demoPismo(d) {
  if (!/^PSN-[0-9]{6}-[0-9]{4}$/.test(d.orderNo || "")) throw new Error("лош номер");
  if (!/^[0-9a-f]{16}$/.test(d.token || "")) throw new Error("лош токен");
  if (!SLUG_RE.test(d.slug || "")) throw new Error("slug извън [a-z0-9-]: " + d.slug);
  if (!d.zaglavie) throw new Error("няма заглавие");
  if (!IMEIL_RE.test(String(d.email || "").trim())) throw new Error("няма имейл");
  const sek = Math.round(Number(d.sek));
  if (!(sek >= DEMO_MIN_SEK && sek <= DEMO_MAX_SEK)) throw new Error("демото е " + d.sek + " s — трябва да е между " + DEMO_MIN_SEK + " и " + DEMO_MAX_SEK);
  const c = demoCena(d.plan, d.links, d.pct);
  if (!c) throw new Error("няма код за " + d.pct + " % за този пакет");
  if (!/^https:\/\/(buy\.stripe\.com\/|pesenta-nap\.pesenta-nap\.workers\.dev\/kasa\/)/.test(c.link || "")) throw new Error("няма каса за плащане");

  /* Език на КЛИЕНТА (17.12.2026): „ru“/„el“ само от /ru/ и /el/. Руска песен, поръчана от
     българската форма, е с българско писмо. zaKogo за тях идва вече в правилния падеж. */
  const ezik = imaDemo(d.ezik) ? d.ezik : "bg";
  const L = ezik === "bg" ? null : tekstoveDemo(ezik), D = L && L.demo;
  if (L && c.video) throw new Error("няма текст за видео на " + ezik);

  const F = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif;";
  const SERIF = "font-family:Georgia,'Times New Roman',serif;";
  const ZLATO = "#E8C27A", ZLATO_TAMNO = "#4A3F2A";
  const PREL = "background-image:linear-gradient(90deg,#FF4D8D,#FFA14D);";
  const bezImeil = c.link + "?client_reference_id=" + encodeURIComponent(d.orderNo) + "&locale=" + ezik + (c.kod ? "&prefilled_promo_code=" + c.kod : "");
  const url = bezImeil + "&prefilled_email=" + encodeURIComponent(String(d.email).trim());
  const str = d.base + "/demo/" + d.token;
  const zaKogo = String(d.zaKogo || "").trim();
  const ime = String(d.ime || "").trim();
  const TBL = 'role="presentation" cellpadding="0" cellspacing="0" border="0"';
  const p = (t, st) => '<p style="margin:0 0 16px 0;' + F + "font-size:16px;line-height:1.65;color:#C9C5E2;" + (st || "") + '">' + t + "</p>";

  // Вълната: тънки ленти; изсвирените минават от розово към оранжево като логото, останалите са сиви.
  const VIS = [6, 10, 16, 22, 14, 8, 12, 20, 26, 18, 10, 6, 12, 18, 24, 16, 9, 14, 22, 26, 20, 12, 8, 14, 20, 16, 10, 6];
  const IZSV = 9;
  const smes = (i) => {
    const t = i / (IZSV - 1), a = [0xFF, 0x4D, 0x8D], b = [0xFF, 0xA1, 0x4D];
    return "#" + a.map((v, k) => Math.round(v + (b[k] - v) * t).toString(16).padStart(2, "0")).join("").toUpperCase();
  };
  const lenti = '<table ' + TBL + ' style="margin-top:12px;"><tr>' + VIS.map((h, i) =>
    '<td valign="bottom" style="padding-right:' + (i === VIS.length - 1 ? 0 : 3) + 'px;height:26px;">' +
    '<div style="width:3px;height:' + h + 'px;background-color:' + (i < IZSV ? smes(i) : "#3E3B5E") + ';border-radius:2px;font-size:0;line-height:0;">&nbsp;</div></td>').join("") +
    "</tr></table>";

  /* 12.12.2026: в Gmail на телефона клетката на бутона се свиваше до хапче, цената и кодът
     се чупеха на два реда. Бутонът е блок с твърд размер, цената, старата цена и кодът са с
     неразделими интервали, кодът е на свой ред, страничните полета са по-тесни. */
  const nb = (t) => String(t).replace(/ /g, "&nbsp;");
  const karta = '<table ' + TBL + ' width="100%" style="margin:10px 0 28px 0;"><tr>' +
    '<td bgcolor="#1A1830" style="background-color:#1A1830;border:1px solid ' + ZLATO_TAMNO + ';border-radius:18px;padding:16px;">' +
    '<a href="' + esc(str) + '" style="text-decoration:none;display:block;">' +
    '<table ' + TBL + ' width="100%"><tr>' +
    '<td width="56" valign="top" style="width:56px;min-width:56px;max-width:56px;">' +
    // Картинка, не знак ▶: Gmail рисува знака със свой шрифт и го слага встрани от центъра (12.12.2026).
    '<img src="https://pesenta.bg/assets/img/mail-play.png" width="56" height="56" alt="&#9654; ' + (D ? D.pusni : "Пусни") + '" ' +
    'style="display:block;width:56px;min-width:56px;height:56px;border:0;border-radius:28px;background-color:#FF6F6E;' + F + 'font-size:14px;line-height:56px;color:#FFFFFF;text-align:center;"></td>' +
    '<td valign="middle" style="padding-left:14px;">' +
    '<p style="margin:0;' + SERIF + 'font-size:18px;line-height:1.25;color:#F4F2FF;">' + esc(d.zaglavie) + "</p>" +
    '<p style="margin:4px 0 0 0;' + F + 'font-size:11px;line-height:1.3;letter-spacing:0.16em;text-transform:uppercase;color:' + ZLATO + ';">' + (D ? D.pripev : "Припев") + '&nbsp;·&nbsp;' + mss(sek) + "</p>" +
    lenti + "</td></tr></table></a></td></tr></table>";

  const cena = !c.kod
    ? '<p style="margin:2px 0 18px 0;white-space:nowrap;"><span style="' + SERIF + 'font-size:30px;line-height:1.1;color:#F4F2FF;">' + nb(c.nova) + "</span></p>"
    : '<p style="margin:2px 0 10px 0;white-space:nowrap;">' +
    '<span style="' + SERIF + 'font-size:30px;line-height:1.1;color:#F4F2FF;">' + nb(c.nova) + "</span>&nbsp;&nbsp;" +
    '<s style="' + F + 'font-size:15px;line-height:1;color:#6E6A90;">' + nb(c.stara) + "</s></p>" +
    '<table ' + TBL + ' style="margin:0 0 18px 0;"><tr>' +
    '<td style="border:1px solid ' + ZLATO + ';border-radius:999px;padding:6px 12px;' + F + 'font-size:11px;line-height:1;font-weight:600;letter-spacing:0.08em;color:' + ZLATO + ';white-space:nowrap;">' +
    nb("−" + c.pct + " % · " + c.kod) + "</td></tr></table>";

  const buton = '<table ' + TBL + ' width="100%" style="margin:0 0 16px 0;"><tr>' +
    '<td align="center" bgcolor="#FF6F6E" style="background-color:#FF6F6E;' + PREL + 'border-radius:14px;">' +
    '<a href="' + esc(url) + '" style="display:block;padding:18px 24px;' + F + 'font-size:17px;font-weight:700;letter-spacing:0.01em;color:#FFFFFF;text-decoration:none;border-radius:14px;">' +
    (D ? D.buton : "Хайде да я запеем!") + "</a></td></tr></table>";

  const zlatnaLiniya = (w) => '<table ' + TBL + ' width="' + w + '"><tr><td height="1" bgcolor="' + ZLATO_TAMNO + '" style="height:1px;background-color:' + ZLATO_TAMNO + ';font-size:0;line-height:0;">&nbsp;</td></tr></table>';

  const subject = String(d.tema || "").trim() || (D ? D.tema : "Чуй припева на песента" + (zaKogo ? " за " + zaKogo : "") + " ♪");
  const zaglavieGore = D ? D.zaglavie(esc(zaKogo)) : zaKogo ? "Песента за " + esc(zaKogo) + " вече звучи" : "Песента ти вече звучи";
  const sadarzhanie =
    '<p style="margin:0 0 14px 0;' + F + 'font-size:11px;line-height:1.4;letter-spacing:0.22em;text-transform:uppercase;color:' + ZLATO + ';">' + (D ? D.nadzaglavie : "Песен по поръчка · първо слушане") + '</p>' +
    '<h1 style="margin:0 0 18px 0;' + SERIF + 'font-size:28px;line-height:1.2;font-weight:normal;color:#F4F2FF;">' + zaglavieGore + "</h1>" +
    p(D ? L.zdravey(esc(ime)) + " " + D.uvod : "Здравей" + (ime ? ", " + esc(ime) : "") + ". Започнахме я. Ето припева — пусни го:") +
    karta +
    (d.molba ? p(esc(String(d.molba).trim())) : "") +
    p(D ? D.cyala : c.video
      ? "Цялата песен и видеото са при теб до 24 часа след плащането."
      : "Цялата песен, с куплетите от твоята история, е при теб до 24 часа след плащането.") +
    cena + buton +
    (c.kod ? p(D ? D.kod : "Кодът е вече в линка, не е нужно да го пишеш.", "font-size:13px;color:#8F8AB0;margin:0 0 6px 0;") : "") +
    p(D ? D.prikachen : "Припевът е прикачен и към писмото. Ако вече не ти трябва, не е нужно да правиш нищо.", "font-size:13px;color:#8F8AB0;");

  const podpis =
    '<tr><td style="padding:0 24px;">' + zlatnaLiniya("100%") + "</td></tr>" +
    '<tr><td style="padding:22px 24px 30px 24px;">' +
    '<p style="margin:0 0 2px 0;' + F + 'font-size:15px;line-height:1.5;color:#C9C5E2;">' + (L ? L.pozdrav : "Поздрави,") + '</p>' +
    '<p style="margin:0 0 10px 0;' + SERIF + 'font-size:20px;line-height:1.3;color:' + ZLATO + ';">' + (L ? L.podpis : "Миро") + '</p>' +
    '<p style="margin:0;' + F + 'font-size:13px;line-height:1.7;color:#8F8AB0;">' +
    '<a href="tel:+359899456326" style="color:#C9C5E2;text-decoration:none;">+359 899 456 326</a>&nbsp;&middot;&nbsp;' +
    '<a href="mailto:sales@pesenta.bg" style="color:#8F8AB0;text-decoration:none;">sales@pesenta.bg</a>&nbsp;&middot;&nbsp;' +
    '<a href="https://pesenta.bg" style="color:#8F8AB0;text-decoration:none;">pesenta.bg</a></p>' +
    "</td></tr>";

  const html = naglasiEzik('<!DOCTYPE html><html lang="' + langKod(ezik) + '"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>' + esc(subject) + "</title></head>" +
    '<body style="margin:0;padding:0;background-color:#0B0A1A;" bgcolor="#0B0A1A">' +
    '<table ' + TBL + ' width="100%" bgcolor="#0B0A1A" style="background-color:#0B0A1A;"><tr><td align="center" style="padding:20px 8px;">' +
    '<table ' + TBL + ' width="100%" bgcolor="#12101F" style="max-width:560px;background-color:#12101F;border:1px solid ' + ZLATO_TAMNO + ';border-radius:24px;">' +
    '<tr><td style="padding:24px 24px 6px 24px;"><a href="https://pesenta.bg" style="text-decoration:none;">' +
    '<img src="https://pesenta.bg/assets/img/logo-mail-v1-podpis.png" width="157" height="30" alt="pesenta.bg" style="display:block;width:157px;height:30px;border:0;' + F + 'font-size:15px;font-weight:bold;color:#F4F2FF;"></a></td></tr>' +
    '<tr><td style="padding:22px 24px 12px 24px;">' + sadarzhanie + "</td></tr>" +
    podpis +
    "</table>" +
    '<p style="margin:18px 0 0 0;' + F + 'font-size:11px;line-height:1.5;letter-spacing:0.18em;text-transform:uppercase;color:#4E4A6E;">' + (D ? D.lozung : "pesenta.bg · песни с история") + '</p>' +
    "</td></tr></table></body></html>", ezik);

  const fail = d.slug + "-pripev.mp3";
  return {
    subject, html, url, fail, kod: c.kod, pct: c.pct, staraCena: c.stara, novaCena: c.nova, video: c.video, stranica: str,
    meta: { token: d.token, ime: zaKogo, zaglavie: d.zaglavie, porachka: d.orderNo, plashtane: bezImeil, staraCena: c.stara, novaCena: c.nova, pct: c.pct, fail, sek, ...(L ? { ezik } : {}) },
    pismo: { order_no: d.orderNo, to: String(d.email).trim(), toName: ime, subject, html, fail, kod: c.kod, pct: c.pct, ...(L ? { ezik } : {}) }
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
    "Писма: без отстъпка " + d.staraCena + " · " + d.kod + " → " + d.novaCena + (d.kod20 ? " · " + d.kod20 + " → " + d.novaCena20 : " · 20 % няма за този пакет"),
    ...(d.ezikPesen && d.ezikPesen !== "bg" ? ["🌍 Песента е на " + imeNaEzika(d.ezikPesen, d.ezikSurov) + ", писмото е на " + IME_NA_EZIK[d.ezik || "bg"] + ". Преводът е в текста горе."] : []),
    "До: " + d.email,
    "Suno: " + d.krediti + " кр.",
    "",
    "„Прати“ проверява пак плащането и чак тогава праща писмото."
  ];
  return red.join("\n").slice(0, 1020);
}
