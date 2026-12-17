#!/usr/bin/env node
// Писмото с готовата песен за клиент от /ru/ или /el/ (17.12.2026). Без мрежа.
//   node tools/pismo-ezik.mjs <данни.json> <изход.html>      печата темата (полето "tema" за kachi)
// данни.json: { "ezik": "ru"|"el", "ime": "Наталья" (по желание),
//   "zaKogo": "Наташи" | "τον Νίκο"   — ВЕЧЕ в правилния падеж: „Песня для …“, „Το τραγούδι για …“,
//   "pesni": [{ "zaglavie": "…", "page_url": "https://pesenta.bg/pesni/<slug>.html" }],
//   "kartinka": "https://pesenta.bg/assets/img/mail-<slug>.jpg",
//   "savet": true — само за лична песен за двама; за празник с гости не се слага,
//   "lichno": "едно изречение на езика на клиента" (по желание) }
import fs from "node:fs";
import path from "node:path";
import { brandPismo, pismoAbzac as A, pismoButon } from "../worker/src/index.js";
import { tekstove } from "../worker/src/ezici.js";

const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const STR_RE = /^https:\/\/pesenta\.bg\/pesni\/[a-z0-9-]+\.html$/;

export function pismoEzik(d) {
  const L = tekstove(d.ezik), D = L.dostavka, pesni = d.pesni || [];
  if (!d.zaKogo) throw new Error("липсва zaKogo (в правилния падеж)");
  if (!pesni.length) throw new Error("няма песни");
  for (const p of pesni) if (!p.zaglavie || !STR_RE.test(p.page_url || "")) throw new Error("лоша песен: " + JSON.stringify(p));
  if (d.kartinka && !/^https:\/\/pesenta\.bg\/assets\/img\/[\w.-]+$/.test(d.kartinka)) throw new Error("лоша картинка");
  const mn = pesni.length > 1, prva = pesni[0];
  const B = (t) => '<b style="color:#F4F2FF;">' + t + "</b>";
  const kav = (t) => D.kav[0] + esc(t) + D.kav[1];
  const tema = mn ? D.temaMn(d.zaKogo) : D.tema(d.zaKogo, prva.zaglavie);
  const kolazh = !d.kartinka ? "" :
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:4px 0 20px 0;"><tr><td>' +
    '<a href="' + prva.page_url + '" style="text-decoration:none;"><img src="' + d.kartinka + '" width="536" alt="' + esc(D.alt(prva.zaglavie)) + '" ' +
    'style="display:block;width:100%;max-width:536px;height:auto;border:0;border-radius:10px;"></a></td></tr></table>';
  const tpUrl = "https://www.trustpilot.com/evaluate/pesenta.bg";
  const tp = '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 20px 0;"><tr>' +
    '<td bgcolor="#FFFFFF" style="background-color:#FFFFFF;border-radius:999px;padding:11px 24px;">' +
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>' +
    "<td style=\"font-family:'Segoe UI',Arial,sans-serif;font-size:16px;font-weight:bold;color:#191919;padding-right:8px;white-space:nowrap;\">" +
    '<a href="' + tpUrl + '" style="color:#191919;text-decoration:none;">' + D.tpButon + "</a></td>" +
    '<td><a href="' + tpUrl + '" style="text-decoration:none;"><img src="https://pesenta.bg/assets/img/mail-trustpilot.png" width="98" height="22" alt="Trustpilot" ' +
    'style="display:block;width:98px;height:22px;border:0;"></a></td></tr></table></td></tr></table>';
  const html = brandPismo(tema, L.zdravey(esc(d.ime)), [
    A(mn ? D.gotoviMn(esc(d.zaKogo)) : D.gotova(esc(d.zaKogo), B(kav(prva.zaglavie)))),
    d.lichno ? A(esc(d.lichno)) : "",
    A(mn ? D.prikachenoMn : D.prikacheno),
    kolazh,
    ...pesni.map((p) => pismoButon(p.page_url, mn ? D.butonMn(esc(p.zaglavie)) : D.buton)),
    d.savet === true ? A(B(D.savet1) + " " + D.savet2 + " " + D.savet3 + " " + B(D.savet4)) : "",
    A(D.korekciya), A(D.tp), tp
  ], d.ezik);
  return { tema, html };
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const [vh, izh] = process.argv.slice(2);
  if (!izh) { console.error("node tools/pismo-ezik.mjs <данни.json> <изход.html>"); process.exit(2); }
  const r = pismoEzik(JSON.parse(fs.readFileSync(vh, "utf8")));
  fs.writeFileSync(izh, r.html);
  console.log(JSON.stringify({ ok: true, tema: r.tema, html: path.resolve(izh) }));
}
