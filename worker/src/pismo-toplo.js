/* Общият вид на писмата до клиенти. От 22.12.2026 вечерта е изцяло тъмен, в цветовете на brandPismo:
   „Не ми харесва смесването на стилове тъмен и светъл. Нека да се върнем към тъмната тема“ (Мирослав).
   Без кремаво, червено и злато. Имената topl… останаха от светлия вариант. Готови HTML парчета, без чужди данни:
   каквото идва от клиента, се екранира от този, който вика. */
import { langKod, naglasiEzik } from "./ezik-html.js";
import { esc } from "./vaucher.js";
import { imaPrevod, tekstove } from "./ezici.js";

const F = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif;";
const SERIF = "font-family:Georgia,'Times New Roman',serif;";
const BUTON = "#FF4D8D", ROZOVO = "#FF7DAC", LINIA = "#D2577F", TEKST = "#D9D5EE", BYALO = "#F4F2FF", RAMKA = "#2A2640", FON = "#0B0A1A", KARTA = "#12101F", KUTIA = "#1A1830", SIVO = "#A9A4C9";
const TBL = 'role="presentation" cellpadding="0" cellspacing="0" border="0"';

export const toploAbzac = (t, st) => '<p style="margin:0 0 16px 0;' + F + "font-size:16px;line-height:1.7;color:" + TEKST + ";" + (st || "") + '">' + t + "</p>";
export const toploMalko = (t) => toploAbzac(t, "font-size:14px;color:" + SIVO + ";");
export const toploVrazka = (url, t) => '<a href="' + esc(url) + '" style="color:' + ROZOVO + ';text-decoration:underline;">' + t + "</a>";

/* Розовият бутон, като в досегашните писма до клиенти (pismoButon). */
export const toploButon = (url, t) => '<table ' + TBL + ' style="margin:0 0 24px 0;"><tr><td align="center" bgcolor="' + BUTON + '" style="background-color:' + BUTON + ';border-radius:999px;">' +
  '<a href="' + esc(url) + '" style="display:inline-block;padding:15px 28px;' + F + 'font-size:16px;font-weight:700;text-decoration:none;color:#FFFFFF;border-radius:999px;">' + t + "</a></td></tr></table>";
/* Тиха рамка: думите в нея се четат отделно от писмото. */
export const toplaRamka = (malko, golyamo) => '<table ' + TBL + ' width="100%" bgcolor="' + KUTIA + '" style="margin:0 0 24px 0;background-color:' + KUTIA + ';border:1px solid ' + RAMKA + ';border-radius:12px;"><tr><td style="padding:20px 22px;">' +
  toploAbzac(malko, "font-size:15px;margin:0 0 10px 0;") + '<p style="margin:0;' + F + 'font-size:21px;line-height:1.35;font-weight:bold;color:' + ROZOVO + ';">' + golyamo + "</p></td></tr></table>";

/* Малкият плейър на писмото с откъса (22.12.2026, Мирослав за големия: „Много е огромен плейър“,
   „Тук е по-добре“). Един за двете писма. Писмата не пускат звук, затова целият е връзка към
   страницата с откъса. Лентите са нарочно неравни: тихо, пик, пак тихо. */
const VIS = [5, 9, 7, 14, 21, 12, 25, 17, 8, 4, 11, 19, 26, 22, 13, 24, 9, 6, 16, 10, 20, 26, 15, 7, 12, 5, 9, 4];
const IZSV = 9;
const smes = (i) => {
  const t = i / (IZSV - 1), a = [0xFF, 0x4D, 0x8D], b = [0xFF, 0xA1, 0x4D];
  return "#" + a.map((v, k) => Math.round(v + (b[k] - v) * t).toString(16).padStart(2, "0")).join("").toUpperCase();
};
/* tih = без злато, за тъмните писма от toploPismo; писмото с откъса (tools/demo.mjs) остава със златния кант. */
export function malakPleyar({ url, zaglavie, pripev, dalzh, pusni, tih }) {
  const lenti = '<table ' + TBL + ' style="margin-top:12px;"><tr>' + VIS.map((h, i) =>
    '<td valign="bottom" style="padding-right:' + (i === VIS.length - 1 ? 0 : 3) + 'px;height:26px;">' +
    '<div style="width:3px;height:' + h + 'px;background-color:' + (i < IZSV ? smes(i) : "#3E3B5E") + ';border-radius:2px;font-size:0;line-height:0;">&nbsp;</div></td>').join("") +
    "</tr></table>";
  return '<table ' + TBL + ' width="100%"><tr><td bgcolor="#1A1830" style="background-color:#1A1830;border:1px solid ' + (tih ? RAMKA : "#4A3F2A") + ';border-radius:18px;padding:16px;">' +
    '<a href="' + esc(url) + '" style="text-decoration:none;display:block;">' +
    '<table ' + TBL + ' width="100%"><tr>' +
    '<td width="56" valign="top" style="width:56px;min-width:56px;max-width:56px;">' +
    // Картинка, не знак ▶: Gmail рисува знака със свой шрифт и го слага встрани от центъра (12.12.2026).
    '<img src="https://pesenta.bg/assets/img/mail-play.png" width="56" height="56" alt="&#9654; ' + pusni + '" ' +
    'style="display:block;width:56px;min-width:56px;height:56px;border:0;border-radius:28px;background-color:#FF6F6E;' + F + 'font-size:14px;line-height:56px;color:#FFFFFF;text-align:center;"></td>' +
    '<td width="14" style="width:14px;font-size:0;">&nbsp;</td><td valign="middle">' +
    '<p style="margin:0;' + (tih ? F + "font-weight:bold;" : SERIF) + 'font-size:18px;line-height:1.25;color:#F4F2FF;">' + zaglavie + "</p>" +
    '<p style="margin:4px 0 0 0;' + F + 'font-size:11px;line-height:1.3;letter-spacing:0.16em;text-transform:uppercase;color:' + (tih ? SIVO : "#E8C27A") + ';">' + pripev + (dalzh ? "&nbsp;·&nbsp;" + dalzh : "") + "</p>" +
    lenti + "</td></tr></table></a></td></tr></table>";
}

/* Кодът в собствена рамка с прекъсната линия, като купон („Кода не се вижда толкова ясно“). */
export function kodKupon({ kod, pct, belezhka, tamen }) {
  const c = tamen ? { ramka: "#E8C27A", fon: "#1A1830", kod: "#FFFFFF", pct: "#E8C27A", t: "#C9C5E2" }
                  : { ramka: LINIA, fon: KARTA, kod: "#FFFFFF", pct: ROZOVO, t: TEKST };
  return '<table ' + TBL + ' width="100%" style="margin:0 0 18px 0;"><tr><td align="center" bgcolor="' + c.fon + '" style="background-color:' + c.fon + ";border:2px dashed " + c.ramka + ';border-radius:12px;padding:14px 12px;">' +
    '<p style="margin:0;white-space:nowrap;' + F + 'line-height:1.2;"><span style="font-size:24px;font-weight:800;letter-spacing:0.1em;color:' + c.kod + ';">' + esc(kod) + "</span>" +
    '<span style="font-size:16px;font-weight:700;color:' + c.pct + ';">&nbsp;&nbsp;−' + Number(pct) + "&nbsp;%</span></p>" +
    (belezhka ? '<p style="margin:6px 0 0 0;' + F + "font-size:14px;line-height:1.5;color:" + c.t + ';">' + belezhka + "</p>" : "") + "</td></tr></table>";
}
/* „pesenta.bg“ в текста като наша връзка: без нея Gmail слага своя, синя, и на тъмното не се чете. */
export const saytVrazka = (t, cvyat) => String(t).replace("pesenta.bg", '<a href="https://pesenta.bg" style="color:' + cvyat + ';text-decoration:none;">pesenta.bg</a>');

/* Офертата: голям процент (ако има), стара и нова цена, един бутон. */
export function toploOferta({ nadpis, pct, stara, nova, kod, belezhka, url, buton, dolu }) {
  const nb = (t) => esc(t).replace(/ /g, "&nbsp;");
  const red = (pad, v) => '<tr><td align="center" style="padding:' + pad + ' 20px 0 20px;">' + v + "</td></tr>";
  const cenata = '<span style="' + F + "font-size:" + (pct ? 28 : 40) + "px;line-height:1.1;font-weight:bold;color:" + BYALO + ';">' + nb(nova) + "</span>";
  return '<table ' + TBL + ' width="100%" bgcolor="' + KUTIA + '" style="margin:4px 0 26px 0;background-color:' + KUTIA + ';border:1px solid ' + RAMKA + ';border-radius:18px;">' +
    red("22px", '<p style="margin:0;' + F + 'font-size:12px;line-height:1.4;letter-spacing:0.2em;text-transform:uppercase;color:' + SIVO + ';">' + nadpis + "</p>") +
    (pct ? red("8px", '<p style="margin:0;' + F + 'font-size:52px;line-height:1;font-weight:800;color:' + ROZOVO + ';white-space:nowrap;">&minus;' + Number(pct) + "&nbsp;%</p>") : "") +
    red("10px", '<p style="margin:0;white-space:nowrap;">' + (pct && stara ? '<s style="' + F + "font-size:17px;color:" + SIVO + ';">' + nb(stara) + "</s>&nbsp;&nbsp;" : "") + cenata + "</p>") +
    (kod ? red("16px", kodKupon({ kod, pct, belezhka })) : "") +
    red(kod ? "0" : "18px", '<table ' + TBL + ' align="center"><tr><td align="center" bgcolor="' + BUTON + '" style="background-color:' + BUTON + ';border-radius:999px;">' +
      '<a href="' + esc(url) + '" style="display:inline-block;padding:15px 28px;' + F + 'font-size:16px;font-weight:700;text-decoration:none;color:#FFFFFF;border-radius:999px;">' + buton + "</a></td></tr></table>") +
    '<tr><td align="center" style="padding:14px 20px 22px 20px;"><p style="margin:0;' + F + 'font-size:14px;line-height:1.6;color:' + SIVO + ';">' + dolu + "</p></td></tr></table>";
}

export function toploPismo({ lang, subject, nadzaglavie, zaglavie, gore, redove, zashto }) {
  const en = lang === "en", L = imaPrevod(lang) ? tekstove(lang) : null;
  const linia = '<tr><td style="padding:0 28px;"><table ' + TBL + ' width="100%"><tr><td height="1" bgcolor="' + RAMKA + '" style="height:1px;background-color:' + RAMKA + ';font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>';
  return naglasiEzik('<!DOCTYPE html><html lang="' + langKod(lang || "bg") + '"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<meta name="color-scheme" content="dark light"><meta name="supported-color-schemes" content="dark light"><title>' + esc(subject) + "</title></head>" +
    '<body style="margin:0;padding:0;background-color:' + FON + ';" bgcolor="' + FON + '">' +
    '<table ' + TBL + ' width="100%" bgcolor="' + FON + '" style="background-color:' + FON + ';"><tr><td align="center" style="padding:20px 8px;">' +
    '<table ' + TBL + ' width="100%" bgcolor="' + KARTA + '" style="max-width:560px;background-color:' + KARTA + ';border:1px solid ' + RAMKA + ';border-radius:18px;overflow:hidden;">' +
    '<tr><td style="padding:22px 20px 20px 20px;border-bottom:3px solid ' + LINIA + ';">' +
    '<a href="https://pesenta.bg" style="text-decoration:none;"><img src="https://pesenta.bg/assets/img/logo-mail-v1-podpis.png" width="157" height="30" alt="pesenta.bg" style="display:block;width:157px;height:30px;border:0;margin:0 0 ' + (gore ? 16 : 0) + 'px 4px;' + F + 'font-size:16px;color:#F4F2FF;"></a>' +
    (gore || "") + "</td></tr>" +
    '<tr><td style="padding:26px 28px 8px 28px;">' +
    '<p style="margin:0 0 10px 0;' + F + 'font-size:11px;line-height:1.4;letter-spacing:0.22em;text-transform:uppercase;color:' + SIVO + ';">' + nadzaglavie + "</p>" +
    '<h1 style="margin:0 0 18px 0;' + F + 'font-size:24px;line-height:1.3;font-weight:bold;color:' + BYALO + ';">' + zaglavie + "</h1>" + redove.join("") + "</td></tr>" + linia +
    '<tr><td style="padding:20px 28px 28px 28px;"><p style="margin:0 0 2px 0;' + F + 'font-size:15px;line-height:1.5;color:' + TEKST + ';">' + (en ? "Best," : L ? L.pozdrav : "Поздрави,") + "</p>" +
    '<p style="margin:0 0 8px 0;' + F + 'font-size:19px;line-height:1.3;font-weight:bold;color:' + BYALO + ';">' + (en ? "Miro" : L ? L.podpis : "Миро") + "</p>" +
    '<p style="margin:0;' + F + 'font-size:13px;line-height:1.7;color:' + SIVO + ';"><a href="tel:+359899456326" style="color:' + TEKST + ';text-decoration:none;white-space:nowrap;">+359 899 456 326</a>&nbsp;&middot; ' +
    '<a href="mailto:sales@pesenta.bg" style="color:' + SIVO + ';text-decoration:none;">sales@pesenta.bg</a>&nbsp;&middot; <a href="https://pesenta.bg" style="color:' + SIVO + ';text-decoration:none;">pesenta.bg</a></p></td></tr></table>' +
    (zashto ? '<p style="max-width:520px;margin:18px auto 0 auto;' + F + 'font-size:12px;line-height:1.6;color:' + SIVO + ';">' + zashto + "</p>" : "") +
    "</td></tr></table></body></html>", lang || "bg");
}
