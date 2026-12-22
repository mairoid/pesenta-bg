/* Топлият вид на писмата (22.12.2026): по писмото с 20 % от 21.12, което Мирослав хареса най-много
   („То обаче е твърде коледно“) — без топки, снежинки и „Коледа“. Тъмно само горе, защото логото
   е с печен тъмен фон; отдолу кремаво, червено и злато. Готови HTML парчета, без чужди данни:
   каквото идва от клиента, се екранира от този, който вика. */
import { langKod, naglasiEzik } from "./ezik-html.js";
import { esc } from "./vaucher.js";

const F = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif;";
const SERIF = "font-family:Georgia,'Times New Roman',serif;";
const CHERVENO = "#A8202A", ZLATO = "#B8893B", ZLATO_TEKST = "#8A6220", TEKST = "#4A3F38", TAMNO = "#2B211C", RAMKA = "#E8DCC6", KREM = "#FFFBF4", SIVO = "#75685E";
const TBL = 'role="presentation" cellpadding="0" cellspacing="0" border="0"';

export const toploAbzac = (t, st) => '<p style="margin:0 0 16px 0;' + F + "font-size:16px;line-height:1.7;color:" + TEKST + ";" + (st || "") + '">' + t + "</p>";
export const toploMalko = (t) => toploAbzac(t, "font-size:14px;color:" + SIVO + ";");
export const toploVrazka = (url, t) => '<a href="' + esc(url) + '" style="color:' + CHERVENO + ';text-decoration:underline;">' + t + "</a>";

/* Плейърът горе (22.12.2026, Мирослав: „Да бъде повече като плейър“). Писмата не пускат звук,
   затова целият е връзка към страницата с откъса. Само таблици и цветове, без снимки. */
export function toploPleyar({ url, nadpis, zaglavie, dalzh, buton }) {
  const VIS = [8, 14, 22, 30, 20, 12, 18, 28, 36, 24, 14, 10, 18, 26, 34, 22, 12, 20, 30, 36, 28, 16, 12, 20, 28, 22, 14, 8];
  const IZSV = 9;
  const v = (t, st) => '<a href="' + esc(url) + '" style="text-decoration:none;' + (st || "") + '">' + t + "</a>";
  const lenti = VIS.map((h, i) => '<td valign="bottom" style="padding:0 1px;"><div style="height:' + h + "px;background-color:" + (i < IZSV ? "#E8C27A" : "#4B4468") +
    ';border-radius:2px;font-size:0;line-height:0;">&nbsp;</div></td>').join("");
  const vreme = (t, al) => '<td align="' + al + '" style="' + F + 'font-size:12px;line-height:1;color:#B9B3D6;">' + t + "</td>";
  return '<table ' + TBL + ' width="100%" bgcolor="#1D1932" style="background-color:#1D1932;border:1px solid #4A3F2A;border-radius:14px;"><tr><td style="padding:22px 20px 20px 20px;">' +
    '<table ' + TBL + ' width="100%"><tr><td width="68" valign="middle">' +
    '<table ' + TBL + '><tr><td width="68" height="68" align="center" valign="middle" bgcolor="' + CHERVENO + '" style="width:68px;height:68px;border-radius:34px;background-color:' + CHERVENO + ';">' +
    v("&#9654;&#xFE0E;", "display:block;" + F + "font-size:26px;line-height:68px;color:#FFFFFF;padding-left:4px;") + "</td></tr></table></td>" +
    '<td valign="middle" style="padding-left:16px;"><p style="margin:0 0 6px 0;' + F + 'font-size:11px;line-height:1.3;letter-spacing:0.18em;text-transform:uppercase;color:#E8C27A;">' + nadpis + "</p>" +
    '<p style="margin:0;' + SERIF + 'font-size:23px;line-height:1.2;color:#FFFFFF;">' + v(zaglavie, "color:#FFFFFF;") + "</p></td></tr></table>" +
    v('<table ' + TBL + ' width="100%" style="margin:20px 0 0 0;table-layout:fixed;"><tr>' + lenti + "</tr></table>" +
      '<table ' + TBL + ' width="100%" style="margin:8px 0 0 0;"><tr><td width="32%" height="4" bgcolor="#E8C27A" style="height:4px;background-color:#E8C27A;border-radius:2px;font-size:0;line-height:0;">&nbsp;</td>' +
      '<td height="4" bgcolor="#4B4468" style="height:4px;background-color:#4B4468;border-radius:2px;font-size:0;line-height:0;">&nbsp;</td></tr></table>', "display:block;") +
    '<table ' + TBL + ' width="100%" style="margin:12px 0 0 0;"><tr><td align="left">' + v(buton, F + "font-size:15px;line-height:1.3;font-weight:700;color:#FFFFFF;text-decoration:underline;") + "</td>" + vreme(dalzh, "right") + "</tr></table>" +
    "</td></tr></table>";
}

/* Офертата: голям процент (ако има), стара и нова цена, един бутон. */
export function toploOferta({ nadpis, pct, stara, nova, url, buton, dolu }) {
  const nb = (t) => esc(t).replace(/ /g, "&nbsp;");
  const red = (pad, v) => '<tr><td align="center" style="padding:' + pad + ' 20px 0 20px;">' + v + "</td></tr>";
  const cenata = '<span style="' + SERIF + "font-size:" + (pct ? 30 : 44) + "px;line-height:1.1;color:" + (pct ? TAMNO : CHERVENO) + ';">' + nb(nova) + "</span>";
  return '<table ' + TBL + ' width="100%" bgcolor="#FBF1E1" style="margin:4px 0 26px 0;background-color:#FBF1E1;border:2px solid ' + ZLATO + ';border-radius:10px;">' +
    red("22px", '<p style="margin:0;' + F + 'font-size:12px;line-height:1.4;letter-spacing:0.2em;text-transform:uppercase;color:' + ZLATO_TEKST + ';">' + nadpis + "</p>") +
    (pct ? red("8px", '<p style="margin:0;' + SERIF + 'font-size:58px;line-height:1;color:' + CHERVENO + ';white-space:nowrap;">&minus;' + Number(pct) + "&nbsp;%</p>") : "") +
    red("10px", '<p style="margin:0;white-space:nowrap;">' + (pct && stara ? '<s style="' + F + "font-size:17px;color:" + SIVO + ';">' + nb(stara) + "</s>&nbsp;&nbsp;" : "") + cenata + "</p>") +
    red("18px", '<table ' + TBL + ' align="center"><tr><td align="center" bgcolor="' + CHERVENO + '" style="background-color:' + CHERVENO + ';border-radius:6px;">' +
      '<a href="' + esc(url) + '" style="display:inline-block;padding:17px 28px;' + F + 'font-size:16px;font-weight:700;letter-spacing:0.03em;text-decoration:none;color:#FFFFFF;">' + buton + "</a></td></tr></table>") +
    '<tr><td align="center" style="padding:14px 20px 22px 20px;"><p style="margin:0;' + F + 'font-size:14px;line-height:1.6;color:' + SIVO + ';">' + dolu + "</p></td></tr></table>";
}

export function toploPismo({ lang, subject, nadzaglavie, zaglavie, gore, redove, zashto }) {
  const en = lang === "en";
  const linia = '<tr><td style="padding:0 28px;"><table ' + TBL + ' width="100%"><tr><td height="1" bgcolor="' + RAMKA + '" style="height:1px;background-color:' + RAMKA + ';font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>';
  return naglasiEzik('<!DOCTYPE html><html lang="' + langKod(lang || "bg") + '"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>' + esc(subject) + "</title></head>" +
    '<body style="margin:0;padding:0;background-color:#F3ECE1;" bgcolor="#F3ECE1">' +
    '<table ' + TBL + ' width="100%" bgcolor="#F3ECE1" style="background-color:#F3ECE1;"><tr><td align="center" style="padding:20px 8px;">' +
    '<table ' + TBL + ' width="100%" bgcolor="' + KREM + '" style="max-width:560px;background-color:' + KREM + ';border:1px solid ' + RAMKA + ';border-radius:18px;overflow:hidden;">' +
    '<tr><td bgcolor="#12101F" style="background-color:#12101F;padding:20px;border-radius:18px 18px 0 0;border-bottom:3px solid ' + ZLATO + ';">' +
    '<a href="https://pesenta.bg" style="text-decoration:none;"><img src="https://pesenta.bg/assets/img/logo-mail-v1-podpis.png" width="157" height="30" alt="pesenta.bg" style="display:block;width:157px;height:30px;border:0;margin:0 0 ' + (gore ? 16 : 0) + 'px 4px;' + F + 'font-size:16px;color:#F4F2FF;"></a>' +
    (gore || "") + "</td></tr>" +
    '<tr><td style="padding:26px 28px 8px 28px;">' +
    '<p style="margin:0 0 10px 0;' + F + 'font-size:11px;line-height:1.4;letter-spacing:0.22em;text-transform:uppercase;color:' + CHERVENO + ';">' + nadzaglavie + "</p>" +
    '<h1 style="margin:0 0 18px 0;' + SERIF + 'font-size:27px;line-height:1.25;font-weight:normal;color:' + TAMNO + ';">' + zaglavie + "</h1>" + redove.join("") + "</td></tr>" + linia +
    '<tr><td style="padding:20px 28px 28px 28px;"><p style="margin:0 0 2px 0;' + F + 'font-size:15px;line-height:1.5;color:' + TEKST + ';">' + (en ? "Best," : "Поздрави,") + "</p>" +
    '<p style="margin:0 0 8px 0;' + SERIF + 'font-size:21px;line-height:1.3;color:' + CHERVENO + ';">' + (en ? "Miro" : "Миро") + "</p>" +
    '<p style="margin:0;' + F + 'font-size:13px;line-height:1.7;color:' + SIVO + ';"><a href="tel:+359899456326" style="color:' + TEKST + ';text-decoration:none;white-space:nowrap;">+359 899 456 326</a>&nbsp;&middot; ' +
    '<a href="mailto:sales@pesenta.bg" style="color:' + SIVO + ';text-decoration:none;">sales@pesenta.bg</a>&nbsp;&middot; <a href="https://pesenta.bg" style="color:' + SIVO + ';text-decoration:none;">pesenta.bg</a></p></td></tr></table>' +
    (zashto ? '<p style="max-width:520px;margin:18px auto 0 auto;' + F + 'font-size:12px;line-height:1.6;color:' + SIVO + ';">' + zashto + "</p>" : "") +
    "</td></tr></table></body></html>", lang || "bg");
}
