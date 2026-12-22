// Плочките на формата за поръчка → worker/src/ikoni.js, за да е страницата с настройките със същите
// стойности, надписи, икони и знамена. Пуска се след промяна в poruchay.html или assets/js/forma.js:
//   node tools/ikoni-izvadi.mjs            записва
//   node tools/ikoni-izvadi.mjs --proveri  само сравнява (код 1, ако са се разминали)
import fs from "node:fs";
const cheti = (p) => fs.readFileSync(new URL("../" + p, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const html = cheti("poruchay.html"), js = cheti("assets/js/forma.js");
const chisto = (s) => s.replace(/&amp;/g, "&").replace(/<[^>]+>/g, "").trim();
const grupi = { relation: "relation-chips", povod: "occasion-chips", nastroenie: "mood-chips", glas: "voice-chips", ezik: "language-chips", stilove: "style-chips" };
const izbori = {}, nuzhni = new Set(["check"]);
for (const [k, id] of Object.entries(grupi)) {
  const a = html.indexOf('id="' + id + '"'), sl = html.indexOf('class="chips', a), sek = html.indexOf("</section>", a),
    blok = html.slice(a, sl > 0 && sl < sek ? sl : sek);
  izbori[k] = [...blok.matchAll(/<button type="button" class="chip ([^"]*)"([^>]*)>([\s\S]*?)<\/button>/g)].map((m) => {
    const at = (ime) => chisto((new RegExp(ime + '="([^"]*)"').exec(m[2]) || [])[1] || "");
    const z = /<svg class="zname"[\s\S]*?<\/svg>/.exec(m[3]), i = at("data-i");
    if (i) nuzhni.add(i);
    return { v: at("data-value"), n: k === "ezik" ? at("data-value") : chisto(m[3]), ...(i ? { i } : {}), ...(z ? { z: z[0] } : {}), ...(/ryadak/.test(m[1]) ? { r: 1 } : {}) };
  }).filter((x) => x.v !== "Друг");
  if (izbori[k].length < 4) throw new Error("не намирам плочките " + id);
}
const ikoni = {};
for (const i of nuzhni) {
  const m = new RegExp("\\n    " + '"?' + i + '"?' + ": '([^\\n]*)',?(?=\\n)").exec(js);
  if (!m) throw new Error("няма икона " + i);
  ikoni[i] = m[1];
}
const izhod = "/* Прави го tools/ikoni-izvadi.mjs от poruchay.html и assets/js/forma.js — не се пише на ръка.\n   v = стойността в брифа, n = надписът, i = икона, z = знаме, r = рядък избор (зад „Още“). */\n" +
  "export const IKONI = " + JSON.stringify(ikoni, null, 1) + ";\nexport const PLOCHKI = " + JSON.stringify(izbori, null, 1) + ";\n";
const kade = new URL("../worker/src/ikoni.js", import.meta.url);
if (process.argv[2] === "--proveri") {
  const ed = fs.existsSync(kade) && fs.readFileSync(kade, "utf8").replace(/\r\n/g, "\n") === izhod;
  console.log(ed ? "ikoni.js е като формата" : "РАЗМИНАВАНЕ: пусни node tools/ikoni-izvadi.mjs"); process.exit(ed ? 0 : 1);
}
fs.writeFileSync(kade, izhod);
console.log(Object.entries(izbori).map(([k, v]) => k + " " + v.length).join(", ") + "; икони " + Object.keys(ikoni).length);
