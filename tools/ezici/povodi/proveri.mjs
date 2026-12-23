// node tools/ezici/povodi/proveri.mjs <код…> — форма, дължини, чужди букви и повторения във всички поводи на езика (24.12.2026).
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { MARKA } from "../../../worker/src/marka.js";
const D = path.dirname(fileURLToPath(import.meta.url)); let gr = 0;
const KLYUCHOVE = { rozhden: "Рожден ден", svatba: "Сватба", godishnina: "Годишнина", mama: "За мама", tatko: "За татко" };
const obrazec = Object.keys((await import("./de.mjs")).default[1]);
for (const k of process.argv.slice(2)) {
  const g = (t) => { gr++; console.log(`✗ ${k}: ${t}`); };
  const sp = (await import("./" + k + ".mjs")).default, vF = path.join(D, "../valentin", k + ".mjs");
  const vsichki = [...sp, ...(fs.existsSync(vF) ? [(await import("../valentin/" + k + ".mjs")).default] : [])];
  const vidyano = new Map();
  for (const p of vsichki) for (const t of [...p.uvod.p, ...p.koga.p, ...p.kakvo.tochki, ...p.vaprosi.flat(), p.krajP, p.stihove.belezhka, p.lead]) {
    if (vidyano.has(t) && vidyano.get(t) !== p.key) g(`${p.key} повтаря от ${vidyano.get(t)}: ${t.slice(0, 70)}`); else vidyano.set(t, p.key);
  }
  if (new Set(vsichki.map((p) => p.fail)).size !== vsichki.length) g("два еднакви адреса");
  for (const p of sp) {
    for (const x of obrazec) if (!(x in p)) g(p.key + ": липсва " + x);
    if (KLYUCHOVE[p.key] !== p.povod) g(p.key + ": povod " + p.povod);
    if (!/^[a-z0-9-]+\.html$/.test(p.fail)) g("fail " + p.fail);
    const title = p.title.replace("{MARKA}", MARKA[k]);
    if (!p.title.endsWith(" | {MARKA}") || title.length > 64) g(`${p.key}: title ${title.length}/64`);
    if (p.opis.length > 155 || p.opis.length < 100) g(`${p.key}: opis ${p.opis.length}/155`);
    if (!/19[.,]90/.test(p.title + p.opis)) g(p.key + ": няма цена в title/opis");
    if (!p.h1.includes('<span class="grad-text">')) g(p.key + ": h1 без grad-text"); if (!p.lead.includes('<strong class="garancia">')) g(p.key + ": lead без garancia");
    if (p.uvod.p.length < 2 || p.koga.p.length < 2 || p.kakvo.tochki.length < 4 || p.stil.tochki.length < 3 || p.vaprosi.length < 4) g(p.key + ": малко точки");
    if (p.stihove.red.length < 4 || p.stihove.red.length > 8) g(p.key + ": стих " + p.stihove.red.length);
    const t = JSON.stringify({ ...p, povod: "" });
    if (!["ru", "uk"].includes(k) && /[Ѐ-ӿ]/.test(t)) g(p.key + ": кирилица"); if (k !== "el" && /[Ͱ-Ͽ]/.test(t)) g(p.key + ": гръцко");
    if (["ru", "el"].includes(k) && /[a-z][Ѐ-ӿͰ-Ͽ]|[Ѐ-ӿͰ-Ͽ][a-z]/i.test(t.replace(/<[^>]+>/g, " "))) g(p.key + ": смесени азбуки в дума");
    if (/\bAI\b|\bKI\b|\bИИ\b|\bIA\b|\bMI\b|\bTI\b|\bDI\b(?=[^\p{L}])/u.test(t.replace(/<[^>]+>/g, "")) && !["it", "hr", "sl", "cs", "sk"].includes(k)) g(p.key + ": прилича на AI — провери");
    const d = t.replace(/<[^>]+>/g, "").length;
    if (d < 3600) g(`${p.key}: кратко, ${d} знака`);
    console.log(`${k}/${p.fail} · title ${title.length} · opis ${p.opis.length} · ${d} знака`);
  }
}
process.exit(gr ? 1 : 0);
