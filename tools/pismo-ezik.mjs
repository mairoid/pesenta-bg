#!/usr/bin/env node
// Писмото с готовата песен за клиент от /ru/ или /el/ (17.12.2026). Без мрежа.
//   node tools/pismo-ezik.mjs <данни.json> <изход.html>      печата темата (полето "tema" за kachi)
// данни.json: { "ezik": "ru"|"el", "ime": "Наталья" (по желание),
//   "zaKogo": "Наташи" | "τον Νίκο"   — ВЕЧЕ в правилния падеж: „Песня для …“, „Το τραγούδι για …“,
//   "pesni": [{ "zaglavie": "…", "page_url": "https://pesenta.bg/pesni/<slug>.html", "sek": 187 }],
//   "kartinka": "https://pesenta.bg/assets/img/mail-<slug>.jpg",
//   "lichno": "едно изречение на езика на клиента" (по желание) }
import fs from "node:fs";
import path from "node:path";
import { toploPismo, toploAbzac as A, toploButon } from "../worker/src/pismo-toplo.js";
import { tekstove } from "../worker/src/ezici.js";
import { esc, B, kolazh, trustpilot } from "./pismo-gotova.mjs";

const STR_RE = /^https:\/\/pesenta\.bg\/pesni\/[a-z0-9-]+\.html$/;

export function pismoEzik(d) {
  const L = tekstove(d.ezik), D = L.dostavka, pesni = d.pesni || [];
  if (!d.zaKogo) throw new Error("липсва zaKogo (в правилния падеж)");
  if (!pesni.length) throw new Error("няма песни");
  for (const p of pesni) if (!p.zaglavie || !STR_RE.test(p.page_url || "")) throw new Error("лоша песен: " + JSON.stringify(p));
  if (d.kartinka && !/^https:\/\/pesenta\.bg\/assets\/img\/[\w.-]+$/.test(d.kartinka)) throw new Error("лоша картинка");
  const mn = pesni.length > 1, prva = pesni[0];
  const kav = (t) => D.kav[0] + esc(t) + D.kav[1];
  const tema = mn ? D.temaMn(d.zaKogo) : D.tema(d.zaKogo, prva.zaglavie);
  const html = toploPismo({
    lang: d.ezik, subject: tema, predi: d.lichno || (mn ? D.prikachenoMn : D.prikacheno), nadzaglavie: L.podzaglavie, zaglavie: mn ? esc(tema) : kav(prva.zaglavie),
    redove: [
      A(L.zdravey(esc(d.ime))),
      A(mn ? D.gotoviMn(esc(d.zaKogo)) : D.gotova(esc(d.zaKogo), B(kav(prva.zaglavie)))),
      d.lichno ? A(esc(d.lichno)) : "",
      d.kartinka ? kolazh(prva.page_url, d.kartinka, D.alt(prva.zaglavie)) : "",
      ...pesni.map((p) => toploButon(p.page_url, mn ? D.butonMn(esc(p.zaglavie)) : D.buton)),
      A(mn ? D.prikachenoMn : D.prikacheno),
      A(D.korekciya), A(D.tp), trustpilot(D.tpButon)
    ]
  });
  return { tema, html };
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const [vh, izh] = process.argv.slice(2);
  if (!izh) { console.error("node tools/pismo-ezik.mjs <данни.json> <изход.html>"); process.exit(2); }
  const r = pismoEzik(JSON.parse(fs.readFileSync(vh, "utf8")));
  fs.writeFileSync(izh, r.html);
  console.log(JSON.stringify({ ok: true, tema: r.tema, html: path.resolve(izh) }));
}
