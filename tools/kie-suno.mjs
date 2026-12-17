// Песен в Suno V6 през KIE (api.kie.ai) — за демата на неплатени поръчки (решение на Мирослав,
// 11.12.2026: „Демо песните да ги правим с KIE, ако нямам кредити там, по стандартния път със суно“).
//
//   node tools/kie-suno.mjs balans
//       → {"krediti": 583, "stiga": true}   stiga = има поне KIE_DEMO_MIN кредита
//   node tools/kie-suno.mjs pesen <работна папка> --tekst tekst-suno.txt --stil stil.txt --zaglavie "…"
//         [--negative "…"] [--glas m|f] [--note "PSN-…"]
//       → createTask ai-music-api/generate (V6, custom_mode), чака до 12 мин, сваля двете версии
//         в D:\KIE (с .md до тях, правилото kie-generirane) и копира в работната папка като
//         suno-v1.mp3 / suno-v2.mp3. Пише kie-suno.json и печата {suno:[{id,url,trae,fail}], krediti}.
//         id-тата са "kie:<audio_id>", url-ът е audio_url от KIE (живее 14 дни).
//   node tools/kie-suno.mjs stihove <работна папка> <1|2>
//       → думите с времената за версия N (ai-music-api/timeStamped-lyrics, 0,5 кредита),
//         за да се намери припевът. Пише stihove-v<N>.json.
//
// Ключът се чете от %USERPROFILE%\.kie-api-key и никъде не се печата. Без шел и без зависимости.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

export const KIE_DEMO_MIN = 40;   // 12 за песента + 0,5 за стиховете + 18 да остане за колаж на платена поръчка
const API = "https://api.kie.ai/api/v1";
const OUT = "D:/KIE";
const MODEL = "ai-music-api/generate";

const kliuch = () => fs.readFileSync(path.join(process.env.USERPROFILE || os.homedir(), ".kie-api-key"), "utf8").trim();
const H = () => ({ Authorization: "Bearer " + kliuch(), "Content-Type": "application/json" });
const spi = (ms) => new Promise((r) => setTimeout(r, ms));

// Мрежата на този компютър понякога губи нови връзки (памет mrezha-gubi-novi-vrazki) → до 4 опита.
async function zaqvka(url, opt = {}, opiti = 4) {
  let posledna;
  for (let i = 1; i <= opiti; i++) {
    try {
      const r = await fetch(url, { headers: H(), signal: AbortSignal.timeout(30000), ...opt });
      const j = await r.json();
      if (j.code === 429) { await spi(2000 * i); continue; }
      return j;
    } catch (e) { posledna = e; await spi(1500 * i); }
  }
  throw new Error("KIE не отговаря: " + (posledna && posledna.message));
}
const balans = async () => {
  const j = await zaqvka(API + "/chat/credit");
  if (j.code !== 200) throw new Error("баланс: " + j.code + " " + j.msg);
  return Number(j.data);
};

async function izchakai(taskId, maxMin) {
  const kray = Date.now() + maxMin * 60e3;
  while (Date.now() < kray) {
    await spi(5000);
    const j = await zaqvka(API + "/jobs/recordInfo?taskId=" + encodeURIComponent(taskId));
    if (j.code !== 200) throw new Error("recordInfo: " + j.code + " " + j.msg);
    const d = j.data || {};
    if (d.state === "success") return d;
    if (d.state === "fail") throw new Error("KIE отказа: failCode=" + d.failCode + " failMsg=" + d.failMsg);
  }
  throw new Error("KIE не свърши за " + maxMin + " мин (taskId " + taskId + ")");
}
const otgovor = (d) => (d.response && typeof d.response === "object") ? d.response
  : (d.resultJson ? JSON.parse(d.resultJson) : {});

async function svali(url, cel) {
  for (let i = 1; i <= 4; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(120000) });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const b = Buffer.from(await r.arrayBuffer());
      if (b.length < 100000) throw new Error("файлът е само " + b.length + " байта");
      fs.writeFileSync(cel, b);
      return b.length;
    } catch (e) { if (i === 4) throw new Error("сваляне " + url + ": " + e.message); await spi(2000 * i); }
  }
}

const pad = (n) => String(n).padStart(2, "0");
const pechat = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}-${pad(d.getMinutes())}-${pad(d.getSeconds())}`; };
const chovek = (ms) => { const d = new Date(ms); return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
// 17.12.2026: KIE вече връща песните в resultObject.lyricsData (преди: data). Четат се и двата вида.
const versii = (o) => [o.data, o.resultObject && o.resultObject.lyricsData].map((x) => (Array.isArray(x) ? x : []).filter((p) => p && p.audio_url)).find((x) => x.length) || [];
const mss = (s) => Math.floor(s / 60) + ":" + pad(Math.floor(s % 60));

function argumenti(sp) {
  const a = {}, poz = [];
  for (let i = 0; i < sp.length; i++) {
    if (sp[i].startsWith("--")) { a[sp[i].slice(2)] = sp[i + 1]; i++; } else poz.push(sp[i]);
  }
  return { a, poz };
}

async function pesen(papka, a) {
  if (!papka || !fs.existsSync(papka)) throw new Error("няма работна папка: " + papka);
  const tekst = fs.readFileSync(path.resolve(papka, a.tekst || "tekst-suno.txt"), "utf8").trim();
  const stil = fs.readFileSync(path.resolve(papka, a.stil || "stil.txt"), "utf8").trim();
  const zaglavie = String(a.zaglavie || "").trim();
  if (!tekst || tekst.length > 5000) throw new Error("текстът е празен или над 5000 знака (" + tekst.length + ")");
  if (!stil || stil.length > 1000) throw new Error("стилът е празен или над 1000 знака (" + stil.length + ")");
  if (!zaglavie || zaglavie.length > 80) throw new Error("заглавието е празно или над 80 знака");

  const predi = await balans();
  if (predi < KIE_DEMO_MIN) throw new Error("KIE е на " + predi + " кредита (трябват поне " + KIE_DEMO_MIN + ") — по стария път през Suno");

  // Същите контроли като в Suno по подразбиране (памет suno-kontroli-po-podrazbirane).
  const input = {
    custom_mode: true, instrumental: false, model: "V6",
    lyrics: tekst, style: stil, title: zaglavie,
    style_weight: 0.75, weirdness_constraint: 0.3, variety: 1
  };
  if (a.negative) input.negative_tags = String(a.negative).slice(0, 1000);
  if (a.glas === "m" || a.glas === "f") input.vocal_gender = a.glas;

  const t0 = Date.now();
  const c = await zaqvka(API + "/jobs/createTask", { method: "POST", body: JSON.stringify({ model: MODEL, input }) }, 1);
  if (c.code !== 200 || !c.data || !c.data.taskId) throw new Error("createTask: " + c.code + " " + c.msg);
  const taskId = c.data.taskId;
  fs.writeFileSync(path.join(papka, "kie-suno.json"), JSON.stringify({ taskId, sazdadena: new Date(t0).toISOString(), status: "chaka" }, null, 1));

  const d = await izchakai(taskId, 12);
  const pesni = versii(otgovor(d));
  if (pesni.length < 2) throw new Error("KIE върна " + pesni.length + " версии вместо 2 (taskId " + taskId + ")");
  const sled = await balans().catch(() => null);
  const krediti = sled == null ? null : Math.round((predi - sled) * 10) / 10;

  fs.mkdirSync(OUT, { recursive: true });
  const st = pechat(t0);
  const izhod = [];
  for (let i = 0; i < 2; i++) {
    const p = pesni[i];
    const imeKie = `${st}_suno-v6-${i + 1}.mp3`;
    const vKie = path.join(OUT, imeKie);
    const bajta = await svali(p.audio_url, vKie);
    fs.copyFileSync(vKie, path.join(papka, `suno-v${i + 1}.mp3`));
    fs.writeFileSync(vKie.replace(/\.mp3$/, ".md"), [
      `# ${imeKie}`, "",
      `- **Модел:** ${MODEL} (Suno V6, custom mode), версия ${i + 1} от 2`,
      `- **За какво:** ${a.note || "демо pesenta.bg"} — „${zaglavie}“`,
      `- **Task ID:** ${taskId} · **audio_id:** ${p.id}`,
      `- **Дължина:** ${mss(p.duration || 0)} · ${bajta} байта`,
      `- **Кредити:** ${krediti == null ? "не измерено" : krediti} за двете версии · **баланс след това:** ${sled == null ? "не измерено" : sled}`,
      `- **Генерирано:** ${chovek(t0)}`, "",
      "## Стил", "", stil, "", "## Текст", "", tekst, ""
    ].join("\n"));
    izhod.push({ id: "kie:" + p.id, url: p.audio_url, stream: p.stream_audio_url || "", trae: mss(p.duration || 0),
      sek: p.duration || 0, fail: path.join(papka, `suno-v${i + 1}.mp3`), kie_fail: vKie });
  }
  const zapis = { taskId, model: MODEL, zaglavie, sazdadena: new Date(t0).toISOString(), krediti, balans_sled: sled, suno: izhod };
  fs.writeFileSync(path.join(papka, "kie-suno.json"), JSON.stringify(zapis, null, 1));
  console.log(JSON.stringify(zapis, null, 1));
}

async function stihove(papka, versia) {
  const z = JSON.parse(fs.readFileSync(path.join(papka, "kie-suno.json"), "utf8"));
  const v = Number(versia);
  const p = z.suno && z.suno[v - 1];
  if (!p) throw new Error("няма версия " + versia + " в kie-suno.json");
  const c = await zaqvka(API + "/jobs/createTask", { method: "POST", body: JSON.stringify({
    model: "ai-music-api/timeStamped-lyrics", input: { task_id: z.taskId, audio_id: p.id.replace(/^kie:/, "") } }) }, 1);
  fs.writeFileSync(path.join(papka, "stihove-v" + v + ".surovo.json"), JSON.stringify(c, null, 1));
  if (c.code !== 200 || !c.data) throw new Error("createTask: " + c.code + " " + c.msg);
  // Проба 11.12.2026: тази задача може да върне резултата веднага в data, без taskId.
  let o = c.data;
  if (c.data.taskId && !c.data.alignedWords) o = otgovor(await izchakai(c.data.taskId, 4));
  const sbor = o.resultObject || (o.data && o.data.alignedWords ? o.data : null) || o;
  const dumi = (sbor.alignedWords || []).map((w) => ({ duma: w.word, ot: w.startS, do: w.endS }));
  fs.writeFileSync(path.join(papka, "stihove-v" + v + ".json"), JSON.stringify({ taskId: c.data.taskId, dumi, surovo: dumi.length ? undefined : o }, null, 1));
  console.log(JSON.stringify({ broy: dumi.length, dumi }, null, 1));
}

const [kom, ...ost] = process.argv.slice(2);
const { a, poz } = argumenti(ost);
try {
  if (kom === "balans") { const k = await balans(); console.log(JSON.stringify({ krediti: k, stiga: k >= KIE_DEMO_MIN, min: KIE_DEMO_MIN })); }
  else if (kom === "pesen") await pesen(poz[0], a);
  else if (kom === "stihove") await stihove(poz[0], poz[1]);
  else { console.error("команди: balans | pesen <папка> --tekst --stil --zaglavie | stihove <папка> <1|2>"); process.exit(2); }
} catch (e) { console.error("ГРЕШКА: " + e.message); process.exit(1); }
