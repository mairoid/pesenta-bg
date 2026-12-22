/* Общият вид на писмата до клиенти (22.12.2026): същият като на писмото с откъса (tools/demo.mjs) —
   тъмна карта, тънко злато, Georgia в заглавието и подписа, преливащ бутон. Мирослав за светлия вид:
   „Не ми харесва смесването на стилове тъмен и светъл“; за розово-виолетовия: „много евтино и
   безвкусно“, „Да има златните мотиви от другите писма“. Имената topl… останаха от първия вариант.
   Готови HTML парчета, без чужди данни: каквото идва от клиента, се екранира от този, който вика. */
import { langKod, naglasiEzik } from "./ezik-html.js";
import { esc } from "./vaucher.js";
import { imaPrevod, tekstove } from "./ezici.js";

const F = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif;";
const SERIF = "font-family:Georgia,'Times New Roman',serif;";
const ZLATO = "#E8C27A", RAMKA = "#4A3F2A", TEKST = "#C9C5E2", BYALO = "#F4F2FF", SIVO = "#8F8AB0", FON = "#0B0A1A", KARTA = "#12101F";
/* Надписът на бутона е тъмен: бял върху тази преливка е 2,0–3,1 : 1, тъмният е 5,9–9,2 : 1 (нужни 4,5). */
export const NADPIS = "#12101F";
const PREL = "background-image:linear-gradient(90deg,#FF4D8D,#FFA14D);";
const TBL = 'role="presentation" cellpadding="0" cellspacing="0" border="0"';

export const toploAbzac = (t, st) => '<p style="margin:0 0 16px 0;' + F + "font-size:17px;line-height:1.6;color:" + TEKST + ";" + (st || "") + '">' + t + "</p>";
export const toploMalko = (t) => toploAbzac(t, "font-size:14px;color:" + SIVO + ";");
export const toploVrazka = (url, t) => '<a href="' + esc(url) + '" style="color:' + ZLATO + ';text-decoration:underline;">' + t + "</a>";

/* Бутонът е блок с твърд размер: в Gmail на телефона клетката се свиваше до хапче (12.12.2026). */
export const toploButon = (url, t) => '<table ' + TBL + ' width="100%" style="margin:0 0 18px 0;"><tr><td align="center" bgcolor="#FF6F6E" style="background-color:#FF6F6E;' + PREL + 'border-radius:14px;">' +
  '<a href="' + esc(url) + '" style="display:block;padding:18px 24px;' + F + 'font-size:17px;font-weight:700;letter-spacing:0.01em;color:' + NADPIS + ';text-decoration:none;border-radius:14px;">' + t + "</a></td></tr></table>";

/* Малкият плейър на писмото с откъса (22.12.2026, Мирослав за големия: „Много е огромен плейър“,
   „Тук е по-добре“). Един за двете писма. Писмата не пускат звук, затова целият е връзка към
   страницата с откъса. Лентите са нарочно неравни: тихо, пик, пак тихо. */
const VIS = [5, 9, 7, 14, 21, 12, 25, 17, 8, 4, 11, 19, 26, 22, 13, 24, 9, 6, 16, 10, 20, 26, 15, 7, 12, 5, 9, 4];
const IZSV = 9;
const smes = (i) => {
  const t = i / (IZSV - 1), a = [0xFF, 0x4D, 0x8D], b = [0xFF, 0xA1, 0x4D];
  return "#" + a.map((v, k) => Math.round(v + (b[k] - v) * t).toString(16).padStart(2, "0")).join("").toUpperCase();
};
export function malakPleyar({ url, zaglavie, pripev, dalzh, pusni }) {
  const lenti = '<table ' + TBL + ' style="margin-top:12px;"><tr>' + VIS.map((h, i) =>
    '<td valign="bottom" style="padding-right:' + (i === VIS.length - 1 ? 0 : 3) + 'px;height:26px;">' +
    '<div style="width:3px;height:' + h + 'px;background-color:' + (i < IZSV ? smes(i) : "#3E3B5E") + ';border-radius:2px;font-size:0;line-height:0;">&nbsp;</div></td>').join("") +
    "</tr></table>";
  return '<table ' + TBL + ' width="100%"><tr><td bgcolor="#1A1830" style="background-color:#1A1830;border:1px solid #4A3F2A;border-radius:18px;padding:16px;">' +
    '<a href="' + esc(url) + '" style="text-decoration:none;display:block;">' +
    '<table ' + TBL + ' width="100%"><tr>' +
    '<td width="56" valign="top" style="width:56px;min-width:56px;max-width:56px;">' +
    // Картинка, не знак ▶: Gmail рисува знака със свой шрифт и го слага встрани от центъра (12.12.2026).
    '<img src="https://pesenta.bg/assets/img/mail-play.png" width="56" height="56" alt="&#9654; ' + pusni + '" ' +
    'style="display:block;width:56px;min-width:56px;height:56px;border:0;border-radius:28px;background-color:#FF6F6E;' + F + 'font-size:14px;line-height:56px;color:#FFFFFF;text-align:center;"></td>' +
    '<td width="14" style="width:14px;font-size:0;">&nbsp;</td><td valign="middle">' +
    '<p style="margin:0;' + SERIF + 'font-size:18px;line-height:1.25;color:#F4F2FF;">' + zaglavie + "</p>" +
    '<p style="margin:4px 0 0 0;' + F + 'font-size:12px;line-height:1.3;letter-spacing:0.14em;text-transform:uppercase;color:#E8C27A;">' + pripev + (dalzh ? "&nbsp;·&nbsp;" + dalzh : "") + "</p>" +
    lenti + "</td></tr></table></a></td></tr></table>";
}

/* Кодът в собствена рамка с прекъсната линия, като купон („Кода не се вижда толкова ясно“). */
export function kodKupon({ kod, pct, belezhka }) {
  const c = { ramka: ZLATO, fon: "#1A1830", kod: "#FFFFFF", pct: ZLATO, t: TEKST };
  return '<table ' + TBL + ' width="100%" style="margin:0 0 18px 0;"><tr><td align="center" bgcolor="' + c.fon + '" style="background-color:' + c.fon + ";border:2px dashed " + c.ramka + ';border-radius:12px;padding:14px 12px;">' +
    '<p style="margin:0;white-space:nowrap;' + F + 'line-height:1.2;"><span style="font-size:' + (String(kod).length > 12 ? 18 : 24) + 'px;font-weight:800;letter-spacing:0.1em;color:' + c.kod + ';">' + esc(kod) + "</span>" +
    (pct ? '<span style="font-size:16px;font-weight:700;color:' + c.pct + ';">&nbsp;&nbsp;−' + Number(pct) + "&nbsp;%</span>" : "") + "</p>" +
    (belezhka ? '<p style="margin:6px 0 0 0;' + F + "font-size:14px;line-height:1.5;color:" + c.t + ';">' + belezhka + "</p>" : "") + "</td></tr></table>";
}
/* „pesenta.bg“ в текста като наша връзка: без нея Gmail слага своя, синя, и на тъмното не се чете. */
export const saytVrazka = (t, cvyat) => String(t).replace("pesenta.bg", '<a href="https://pesenta.bg" style="color:' + cvyat + ';text-decoration:none;">pesenta.bg</a>');

/* Офертата, както в писмото с откъса: цена, старата до нея, кодът, един бутон. Без огромен процент. */
export function toploOferta({ nadpis, pct, stara, nova, kod, belezhka, url, buton, dolu }) {
  const nb = (t) => esc(t).replace(/ /g, "&nbsp;");
  return nadzag(nadpis, "10px 0 6px 0") +
    '<p style="margin:2px 0 12px 0;white-space:nowrap;"><span style="' + SERIF + 'font-size:30px;line-height:1.1;color:' + BYALO + ';">' + nb(nova) + "</span>" +
    (pct && stara ? '&nbsp;&nbsp;<s style="' + F + 'font-size:15px;line-height:1;color:' + SIVO + ';">' + nb(stara) + "</s>" : "") + "</p>" +
    (kod ? kodKupon({ kod, pct, belezhka }) : "") + toploButon(url, buton) + toploMalko(dolu);
}
const nadzag = (t, m) => '<p style="margin:' + m + ';' + F + 'font-size:12px;line-height:1.4;letter-spacing:0.18em;text-transform:uppercase;color:' + ZLATO + ';">' + t + "</p>";

/* Първият ред в списъка с писма (22.12.2026). Без него пощата показва „pesenta.bg Песен по поръчка…“,
   тоест темата още веднъж. Празните знаци след него спират остатъка от писмото. */
export const parviRed = (t) => t ? '<div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all;font-size:1px;line-height:1px;color:' + FON + ';">' +
  esc(t) + "&#847;&zwnj;&nbsp;".repeat(70) + "</div>" : "";

/* Текстовият вариант на писмото — за пощи и часовници без HTML. Прави се от самото писмо. */
export function tekstOt(html) {
  const zn = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " ", middot: "·" };
  return String(html).replace(/<head[\s\S]*?<\/head>/i, "").replace(/<div style="display:none[\s\S]*?<\/div>/i, "")
    .replace(/<img[^>]*?alt="([^"]*)"[^>]*>/gi, " $1 ")
    .replace(/<a [^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (m, u, t) => {
      const v = t.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
      return /^(tel:|mailto:sales@pesenta\.bg$|https:\/\/pesenta\.bg$)/.test(u) || !v ? v : v + ": " + u;
    })
    .replace(/<\/(p|h1|table|div)>/gi, "\n").replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(Number(n))).replace(/&(amp|lt|gt|quot|nbsp|middot);/g, (m, k) => zn[k])
    .split("\n").map((r) => r.replace(/\s+/g, " ").trim()).join("\n").replace(/\n{2,}/g, "\n\n").trim();
}

export function toploPismo({ lang, subject, nadzaglavie, zaglavie, redove, zashto, predi }) {
  const en = lang === "en", L = imaPrevod(lang) ? tekstove(lang) : null;
  const linia = '<tr><td style="padding:0 24px;"><table ' + TBL + ' width="100%"><tr><td height="1" bgcolor="' + RAMKA + '" style="height:1px;background-color:' + RAMKA + ';font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>';
  return naglasiEzik('<!DOCTYPE html><html lang="' + langKod(lang || "bg") + '"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>' + esc(subject) + "</title></head>" +
    '<body style="margin:0;padding:0;background-color:' + FON + ';" bgcolor="' + FON + '">' + parviRed(predi) +
    '<table ' + TBL + ' width="100%" bgcolor="' + FON + '" style="background-color:' + FON + ';"><tr><td align="center" style="padding:20px 8px;">' +
    '<table ' + TBL + ' width="100%" bgcolor="' + KARTA + '" style="max-width:560px;background-color:' + KARTA + ';border:1px solid ' + RAMKA + ';border-radius:24px;">' +
    '<tr><td style="padding:24px 24px 6px 24px;"><a href="https://pesenta.bg" style="text-decoration:none;">' +
    '<img src="https://pesenta.bg/assets/img/logo-mail-v1-podpis.png" width="157" height="30" alt="pesenta.bg" style="display:block;width:157px;height:30px;border:0;' + F + 'font-size:15px;font-weight:bold;color:#F4F2FF;"></a></td></tr>' +
    '<tr><td style="padding:22px 24px 12px 24px;">' + nadzag(nadzaglavie, "0 0 14px 0") +
    '<h1 style="margin:0 0 18px 0;' + SERIF + 'font-size:28px;line-height:1.2;font-weight:normal;color:' + BYALO + ';">' + zaglavie + "</h1>" + redove.join("") + "</td></tr>" + linia +
    '<tr><td style="padding:22px 24px 30px 24px;"><p style="margin:0 0 2px 0;' + F + 'font-size:15px;line-height:1.5;color:' + TEKST + ';">' + (en ? "Best," : L ? L.pozdrav : "Поздрави,") + "</p>" +
    '<p style="margin:0 0 10px 0;' + SERIF + 'font-size:20px;line-height:1.3;color:' + ZLATO + ';">' + (en ? "Miro" : L ? L.podpis : "Миро") + "</p>" +
    '<p style="margin:0;' + F + 'font-size:14px;line-height:2;color:' + SIVO + ';"><a href="tel:+359899456326" style="color:' + TEKST + ';text-decoration:none;white-space:nowrap;">+359 899 456 326</a>&nbsp;&middot; ' +
    '<a href="mailto:sales@pesenta.bg" style="color:' + SIVO + ';text-decoration:none;">sales@pesenta.bg</a></p></td></tr></table>' +
    (zashto ? '<p style="max-width:520px;margin:18px auto 0 auto;' + F + 'font-size:13px;line-height:1.6;color:' + SIVO + ';">' + zashto + "</p>" : "") +
    "</td></tr></table></body></html>", lang || "bg");
}
