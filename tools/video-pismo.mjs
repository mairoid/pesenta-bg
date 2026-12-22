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
import { toploPismo, toploAbzac as A, toploButon } from "../worker/src/pismo-toplo.js";
import { esc as e, B, kolazh, trustpilot, MOLBA } from "./pismo-gotova.mjs";

export function videoTema(zaKogo) {
  return zaKogo ? "Песента и видеото за " + zaKogo + " са готови" : "Песента и видеото са готови";
}

export function videoPismo({ ime, zaKogo, zaglavie, slug, licheno, pozhelanie }) {
  if (!zaglavie || !/^[a-z0-9-]{1,80}$/.test(slug || "")) throw new Error("трябват zaglavie и slug");
  const str = "https://pesenta.bg/pesni/" + slug + ".html";
  const za = zaKogo ? " за " + zaKogo : "", tema = videoTema(zaKogo);
  /* Без плейър горе: тук първото е видеото и картинката с бутона за пускане е негова. */
  return toploPismo({ lang: "bg", subject: tema, predi: licheno || "Видеото е най-горе на страницата — докосни го и тръгва.", nadzaglavie: "Песен и видео по поръчка", zaglavie: e(tema), redove: [
    A(ime ? "Здравей, " + e(ime) + "!" : "Здравей!"),
    A("Песента се казва " + B("„" + e(zaglavie) + "“") + ", а видеото е от вашите снимки." + (licheno ? " " + e(licheno) : "")),
    kolazh(str, "https://pesenta.bg/assets/img/mail-" + slug + ".jpg", "„" + zaglavie + "“ — песен и видео" + za),
    toploButon(str, "Гледай видеото"),
    A("Видеото е най-горе на страницата — докосни го и тръгва. Под него са текстът и връзките „Свали песента“ и „Свали клипа“."),
    A("Песента е прикачена и към това писмо като MP3."),
    A("Ако нещо не е както трябва — име, дума в текста, кадър във видеото — отговори на това писмо и ще го поправим. Една корекция е безплатна."),
    A(MOLBA), trustpilot("Остави оценка в"),
    pozhelanie ? A(e(pozhelanie)) : ""
  ] });
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  process.stdout.write(videoPismo(JSON.parse(fs.readFileSync(process.argv[2], "utf8"))));
}
