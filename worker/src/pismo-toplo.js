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

/* Златна картичка с едно действие. dolu — готов HTML под бутона. */
export function toploKarta({ nadpis, zaglavie, url, buton, dolu }) {
  const red = (pad, v) => '<tr><td align="center" style="padding:' + pad + ' 20px 0 20px;">' + v + "</td></tr>";
  return '<table ' + TBL + ' width="100%" bgcolor="#FBF1E1" style="margin:8px 0 24px 0;background-color:#FBF1E1;border:1px solid ' + ZLATO + ';border-radius:10px;">' +
    red("20px", '<p style="margin:0;' + SERIF + 'font-size:20px;line-height:1;letter-spacing:0.3em;color:' + ZLATO + ';">&#9834;&nbsp;&#9835;&nbsp;&#9834;</p>') +
    red("12px", '<p style="margin:0;' + F + 'font-size:11px;line-height:1.4;letter-spacing:0.22em;text-transform:uppercase;color:' + ZLATO_TEKST + ';">' + nadpis + "</p>") +
    red("8px", '<p style="margin:0;' + SERIF + 'font-size:26px;line-height:1.25;color:' + CHERVENO + ';">' + zaglavie + "</p>") +
    red("18px", '<table ' + TBL + ' align="center"><tr><td align="center" bgcolor="' + CHERVENO + '" style="background-color:' + CHERVENO + ';border-radius:6px;">' +
      '<a href="' + esc(url) + '" style="display:inline-block;padding:16px 30px;' + F + 'font-size:15px;font-weight:700;letter-spacing:0.06em;text-decoration:none;color:#FFFFFF;">' + buton + "</a></td></tr></table>") +
    '<tr><td align="center" style="padding:14px 20px 22px 20px;"><p style="margin:0;' + F + 'font-size:14px;line-height:1.6;color:' + SIVO + ';">' + dolu + "</p></td></tr></table>";
}

export function toploPismo({ lang, subject, nadzaglavie, zaglavie, snimka, alt, url, redove, zashto }) {
  const en = lang === "en";
  const linia = '<tr><td style="padding:0 28px;"><table ' + TBL + ' width="100%"><tr><td height="1" bgcolor="' + RAMKA + '" style="height:1px;background-color:' + RAMKA + ';font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>';
  return naglasiEzik('<!DOCTYPE html><html lang="' + langKod(lang || "bg") + '"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>' + esc(subject) + "</title></head>" +
    '<body style="margin:0;padding:0;background-color:#F3ECE1;" bgcolor="#F3ECE1">' +
    '<table ' + TBL + ' width="100%" bgcolor="#F3ECE1" style="background-color:#F3ECE1;"><tr><td align="center" style="padding:20px 8px;">' +
    '<table ' + TBL + ' width="100%" bgcolor="' + KREM + '" style="max-width:560px;background-color:' + KREM + ';border:1px solid ' + RAMKA + ';border-radius:18px;overflow:hidden;">' +
    '<tr><td bgcolor="#12101F" style="background-color:#12101F;padding:20px;border-radius:18px 18px 0 0;border-bottom:3px solid ' + ZLATO + ';">' +
    '<a href="https://pesenta.bg" style="text-decoration:none;"><img src="https://pesenta.bg/assets/img/logo-mail-v1-podpis.png" width="157" height="30" alt="pesenta.bg" style="display:block;width:157px;height:30px;border:0;margin:0 0 ' + (snimka ? 14 : 0) + 'px 4px;' + F + 'font-size:16px;color:#F4F2FF;"></a>' +
    (snimka ? '<a href="' + esc(url) + '" style="text-decoration:none;"><img src="' + esc(snimka) + '" width="518" alt="' + esc(alt || "") + '" style="display:block;width:100%;max-width:518px;height:auto;border:0;border-radius:10px;"></a>' : "") + "</td></tr>" +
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
