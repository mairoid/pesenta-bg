#!/usr/bin/env node
// Писмото за доставка на „песен + видео“ — по образеца от 09.12.2026 (10.12.2026).
// Редът: песента с видеото → картинката с бутона за пускане → обяснението, че видеото тръгва
// с докосване → MP3 → „ако нещо не е както трябва, отговори“ → Trustpilot → пожелание.
// Съветът „Просто слушай“ НЕ влиза в този вид писмо.
//
//   node tools/video-pismo.mjs <pismo.json> > pismo.html
// pismo.json: { "ime": "Иво", "zaKogo": "Мила", "zaglavie": "Нашето лято",
//               "slug": "nasheto-lyato", "licheno": "едно лично изречение от разказа",
//               "pozhelanie": "Честит рожден ден на Мила! 💛" }
// Темата за kachi.json: „Песента и видеото за <кого> са готови“.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { brandPismo, pismoAbzac, pismoButon } from "../worker/src/index.js";

const e = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function videoTema(zaKogo) {
  return zaKogo ? "Песента и видеото за " + zaKogo + " са готови" : "Песента и видеото са готови";
}

export function videoPismo({ ime, zaKogo, zaglavie, slug, licheno, pozhelanie }) {
  if (!zaglavie || !/^[a-z0-9-]{1,80}$/.test(slug || "")) throw new Error("трябват zaglavie и slug");
  const str = "https://pesenta.bg/pesni/" + slug + ".html";
  const B = 'style="color:#F4F2FF;"';
  const za = zaKogo ? " за " + e(zaKogo) : "";
  const kartinka =
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:4px 0 20px 0;"><tr><td>' +
    '<a href="' + str + '" style="text-decoration:none;"><img src="https://pesenta.bg/assets/img/mail-' + slug + '.jpg" width="536" alt="„' + e(zaglavie) + "“ — песен и видео" + za + '" ' +
    'style="display:block;width:100%;max-width:536px;height:auto;border:0;border-radius:10px;"></a></td></tr></table>';
  const tp = "https://www.trustpilot.com/evaluate/pesenta.bg";
  const tpButon =
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 20px 0;"><tr>' +
    '<td bgcolor="#FFFFFF" style="background-color:#FFFFFF;border-radius:999px;padding:11px 24px;">' +
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>' +
    '<td style="font-family:\'Segoe UI\',Arial,sans-serif;font-size:16px;font-weight:bold;color:#191919;padding-right:8px;white-space:nowrap;">' +
    '<a href="' + tp + '" style="color:#191919;text-decoration:none;">Остави оценка в</a></td>' +
    '<td><a href="' + tp + '" style="text-decoration:none;"><img src="https://pesenta.bg/assets/img/mail-trustpilot.png" width="98" height="22" alt="Trustpilot" ' +
    'style="display:block;width:98px;height:22px;border:0;font-family:Arial,sans-serif;font-size:16px;font-weight:bold;color:#191919;"></a></td>' +
    "</tr></table></td></tr></table>";
  return brandPismo(videoTema(zaKogo), ime ? "Здравей, " + e(ime) + "," : "Здравей,", [
    pismoAbzac("Песента" + za + " е готова — заедно с видеото от вашите снимки."),
    pismoAbzac("Казва се <b " + B + ">„" + e(zaglavie) + "“</b>." + (licheno ? " " + e(licheno) : "")),
    pismoAbzac("<b " + B + ">Щракни върху картинката</b> и се отваря страницата на песента. Видеото е най-отгоре — докосни го и тръгва. Под него са текстът и връзките „Свали песента“ и „Свали клипа“."),
    kartinka,
    pismoButon(str, "Гледай видеото"),
    pismoAbzac("Песента е прикачена и към това писмо като MP3."),
    pismoAbzac("Ако нещо не е както трябва — име, дума в текста, кадър във видеото — отговори на това писмо и ще го поправим."),
    pismoAbzac("И една малка молба, само ако ти е удобно: <b " + B + ">оцени ни в Trustpilot.</b> Отнема около минута, а за нас значи много — така и други хора ще ни намерят."),
    tpButon,
    ...(pozhelanie ? [pismoAbzac(e(pozhelanie))] : [])
  ]);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  process.stdout.write(videoPismo(JSON.parse(fs.readFileSync(process.argv[2], "utf8"))));
}
