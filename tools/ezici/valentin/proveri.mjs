// node tools/ezici/valentin/proveri.mjs <код…> — форма, дължини и чужди букви на един файл.
import path from "node:path"; import { fileURLToPath } from "node:url";
const D = path.dirname(fileURLToPath(import.meta.url)); let gr = 0;
for (const k of process.argv.slice(2)) {
  const p = (await import("./" + k + ".mjs")).default, st = (await import("../povodi/" + k + ".mjs")).default[0];
  const g = (t) => { gr++; console.log(`✗ ${k}: ${t}`); };
  const obrazec = Object.keys(st).filter((x) => x !== "zagPovodi");
  for (const x of [...obrazec, "povodIme"]) if (!(x in p)) g("липсва " + x);
  if (p.key !== "valentin" || p.povod !== "Свети Валентин") g("key/povod");
  if (!/^[a-z0-9-]+\.html$/.test(p.fail) || p.fail === st.fail) g("fail " + p.fail);
  if ([...p.title].length > 60) g("title " + p.title.length); if ([...p.opis].length > 155) g("opis " + p.opis.length);
  if (!/19[.,]90/.test(p.title + p.opis)) g("няма цена в title/opis");
  if (!p.h1.includes('<span class="grad-text">')) g("h1 без grad-text"); if (!p.lead.includes('<strong class="garancia">')) g("lead без garancia");
  if (p.kakvo.tochki.length < 4 || p.stil.tochki.length < 3 || p.vaprosi.length < 4) g("малко точки");
  if (p.stihove.red.length < 4 || p.stihove.red.length > 8) g("стих " + p.stihove.red.length);
  const t = JSON.stringify({ ...p, povod: "" });
  if (!["ru", "uk"].includes(k) && /[Ѐ-ӿ]/.test(t)) g("кирилица"); if (k !== "el" && /[Ͱ-Ͽ]/.test(t)) g("гръцко");
  if (k !== "zh" && /[一-鿿]/.test(t)) g("китайско"); if (/\bAI\b|\bKI\b|\bИИ\b/.test(t)) g("AI");
  const d = t.replace(/<[^>]+>/g, "").length, ds = JSON.stringify(st).replace(/<[^>]+>/g, "").length;
  if (d < ds * 0.75) g(`кратко ${d} срещу ${ds}`);
  console.log(`${k}: ${p.fail} · title ${[...p.title].length} · opis ${[...p.opis].length} · ${d} знака`);
}
process.exit(gr ? 1 : 0);
