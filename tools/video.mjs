#!/usr/bin/env node
// Видеото към песента от един JSON (10.12.2026) — по образеца, одобрен на 09.12.
//
//   node tools/video.mjs napravi <…/video/video.json>      листове (ако липсват) → монтаж → файлове
//   node tools/video.mjs napravi <…json> --bez-kie         не генерира нищо; всички листове трябва да ги има
//   node tools/video.mjs plan <…json>                      само проверява JSON-а и казва колко листа и кредита
//   node tools/video.mjs listove <…json>                   само генерира липсващите листове
//
// Тук няма база и Telegram — това е в odobrenie.mjs (video-plan, video-napravi).
// Монтажът е Python в D:\Tools\OpenMontage\projects\pesenta-video (работи само на лаптопа).
//
// video.json (пътищата са спрямо папката на самия файл):
// {
//   "zaglavie": "Нашето лято",             задължително
//   "podzaglavie": "за Мила   ·   от Иво",
//   "uvod": "Мила… знаеш ли?",                  кратък ред преди заглавието (по желание)
//   "finalenRed": "…но не и тези думи",        ред в началото на финала (по желание)
//   "pozhelanie": "Честит рожден ден, Мила!",
//   "podpis": "с любов   ·   твоят Иво",
//   "pesen": "../pesen.mp3",                   задължително
//   "tekst": "../tekst-hora.txt",              задължително, текстът „за хора“
//   "snimki": "../snimki",                     папка или списък с файлове (до 30)
//   "bez_snimki": ["snimka-…-4.jpg"],          чужди марки, чужд човек, лошо качество
//   "kolazh": "../kolazh-chist.png",           за стила и приликата (по желание)
//   "listove": [ { "prompt": "list-a.txt" }, { "prompt": "list-b.txt" } ],
//        генериран лист получава "task" и "fail"; за НОВ лист се махат и двете
//   "bez_sceni": [3],                          рисувани сцени, които да не влизат (1–4 лист А, 5–8 лист Б)
//   "nadpisi": ["това лято е само наше"],   редове ТОЧНО от текста
//   "fokus": { "3": [0.5, 0.47] },             къде е лицето на снимка № (дял от ширината и височината)
//   "belezhka": "Снимка 4 не влиза: чужди марки."   отива при Мирослав под видеото
// }

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { podredi } from "./video-podredba.mjs";

export const KREDITI_LIST = 24;                    // nano-banana-pro 4K (KIE, 09.12.2026)
const DVIGATEL = process.env.VIDEO_DVIGATEL || "D:/Tools/OpenMontage/projects/pesenta-video";
const PYTHON = process.env.VIDEO_PYTHON || "D:/Tools/OpenMontage/.venv/Scripts/python.exe";
const FFDIR = process.env.FFMPEG_DIR || "D:/Tools/ffmpeg/bin";
const WHISPER = process.env.WHISPER_EXE || "D:/Tools/whisper/Release/whisper-cli.exe";
const WHISPER_MODEL = process.env.WHISPER_MODEL || "D:/Tools/whisper/models/ggml-large-v3-turbo-q5_0.bin";
const KIE_GEN = "D:/KIE/_tools/kie-gen.mjs";
const KIE_API = "https://api.kie.ai/api/v1";
const MAX_720 = 40e6;                              // за страницата; Telegram приема до 50 MB

const pusni = (exe, args, opc = {}) => execFileSync(exe, args, {
  encoding: "utf8", maxBuffer: 64 << 20, stdio: ["ignore", "pipe", "pipe"], ...opc
});
const ff = (ime, args) => pusni(path.join(FFDIR, ime + ".exe"), args);
const trae = (f) => Number(ff("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).trim());

/* `odobrenie.mjs snimki` оставя празен файл след последната снимка; такъв не е картинка. */
function eKartinka(f) {
  const b = Buffer.alloc(12);
  const fd = fs.openSync(f, "r");
  try { if (fs.readSync(fd, b, 0, 12, 0) < 12) return false; } finally { fs.closeSync(fd); }
  return (b[0] === 0xff && b[1] === 0xd8) || b.toString("latin1", 1, 4) === "PNG" || b.toString("latin1", 8, 12) === "WEBP";
}

export function prochetiSpec(fail) {
  const spec = JSON.parse(fs.readFileSync(fail, "utf8"));
  const baza = path.dirname(path.resolve(fail));
  const put = (p) => path.resolve(baza, p);
  const greshki = [];
  if (!spec.zaglavie) greshki.push("няма zaglavie");
  for (const k of ["pesen", "tekst"]) {
    if (!spec[k]) greshki.push("няма " + k);
    else if (!fs.existsSync(put(spec[k]))) greshki.push("няма файл " + k + ": " + put(spec[k]));
  }
  let snimki = [];
  if (Array.isArray(spec.snimki)) snimki = spec.snimki.map(put);
  else if (spec.snimki && fs.existsSync(put(spec.snimki))) {
    const nomer = (f) => Number((/(\d+)\.\w+$/.exec(f) || [])[1] || 0);
    snimki = fs.readdirSync(put(spec.snimki)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort((a, b) => nomer(a) - nomer(b) || a.localeCompare(b)).map((f) => path.join(put(spec.snimki), f));
  } else if (spec.snimki) greshki.push("няма папка със снимки: " + put(spec.snimki));
  const bez = new Set(spec.bez_snimki || []);
  for (const b of bez) if (!snimki.some((s) => path.basename(s) === b)) greshki.push("bez_snimki: няма такава снимка " + b);
  snimki = snimki.filter((s) => !bez.has(path.basename(s)));
  for (const s of snimki) if (!fs.existsSync(s)) greshki.push("няма снимка " + s);
  snimki = snimki.filter((s) => fs.existsSync(s) && eKartinka(s)).slice(0, 30);
  const listove = Array.isArray(spec.listove) ? spec.listove : [];
  listove.forEach((l, i) => {
    if (l.fail && fs.existsSync(put(l.fail))) return;
    if (!l.prompt || !fs.existsSync(put(l.prompt))) greshki.push("лист " + (i + 1) + ": няма нито готов файл, нито промпт");
  });
  if (listove.length > 3) greshki.push("най-много 3 листа в едно видео");
  if (!listove.length && !snimki.length) greshki.push("няма нито снимки, нито листове");
  if (spec.kolazh && !fs.existsSync(put(spec.kolazh))) greshki.push("няма колаж " + put(spec.kolazh));
  if (greshki.length) throw new Error("video.json: " + greshki.join("; "));
  const zaGenerirane = listove.filter((l) => !(l.fail && fs.existsSync(put(l.fail))));
  return {
    spec, baza, put, snimki, listove,
    novi: zaGenerirane.filter((l) => !l.task).length,   // платени вече, но несвалени, не се броят
    zaGenerirane: zaGenerirane.length
  };
}

/* ---------------- KIE ---------------- */

const kliuch = () => fs.readFileSync(path.join(os.homedir(), ".kie-api-key"), "utf8").trim();
async function kie(url, opc = {}) {
  const r = await fetch(url, {
    ...opc, headers: { Authorization: "Bearer " + kliuch(), ...(opc.headers || {}) }, signal: AbortSignal.timeout(120000)
  });
  return r.json();
}

async function kachiVKie(fail) {
  const fd = new FormData();
  fd.append("file", new Blob([fs.readFileSync(fail)]), path.basename(fail));
  fd.append("uploadPath", "pesenta-video");
  const r = await kie("https://kieai.redpandaai.co/api/file-stream-upload", { method: "POST", body: fd });
  const url = r && r.data && r.data.downloadUrl;
  if (!url) throw new Error("KIE качване: " + (r && (r.msg || r.code)));
  return url;
}

/* Генерира липсващите листове. taskId се записва в JSON-а веднага след поръчката —
   падне ли нещо после, следващото пускане сваля същата задача, без да плаща втори път. */
export async function generirayListove(failSpec, log = () => {}) {
  const v = prochetiSpec(failSpec);
  const zapishi = () => fs.writeFileSync(failSpec, JSON.stringify(v.spec, null, 2) + "\n");
  let krediti = 0, vhodni = null;
  if (v.novi) {
    const balans = (await kie(KIE_API + "/chat/credit")).data;
    if (!(balans >= v.novi * KREDITI_LIST)) throw new Error("KIE: " + balans + " кредита, трябват " + v.novi * KREDITI_LIST);
  }
  for (const [i, l] of v.listove.entries()) {
    if (l.fail && fs.existsSync(v.put(l.fail))) continue;
    if (!l.task) {
      if (!vhodni) {
        const kartini = v.snimki.slice(0, v.spec.kolazh ? 7 : 8);
        if (v.spec.kolazh) kartini.push(v.put(v.spec.kolazh));   // промптът го сочи като „the last attached image“
        vhodni = [];
        for (const k of kartini) vhodni.push(await kachiVKie(k));
      }
      const input = {
        prompt: fs.readFileSync(v.put(l.prompt), "utf8").trim(),
        image_input: vhodni, aspect_ratio: "16:9", resolution: "4K", output_format: "png"
      };
      const r = await kie(KIE_API + "/jobs/createTask", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: "nano-banana-pro", input })
      });
      if (r.code !== 200) throw new Error("KIE createTask отказ: " + r.code + " " + r.msg);
      l.task = r.data.taskId;
      krediti += KREDITI_LIST;
      zapishi();
      log("лист " + (i + 1) + ": поръчан, task " + l.task);
    }
    // Свалянето се повтаря: мрежата тук изпуска връзки, а задачата вече е платена.
    let out;
    for (let opit = 1; ; opit++) {
      try {
        out = pusni(process.execPath, [KIE_GEN, "--task", l.task, "--note", "pesenta видео, лист " + (i + 1) + " — „" + v.spec.zaglavie + "“"], { timeout: 660000 });
        break;
      } catch (e) {
        const otkaz = /^fail /m.test(String(e.stdout || ""));   // отказ от модела: не се повтаря
        if (otkaz || opit >= 3) throw new Error("KIE лист " + (i + 1) + " (task " + l.task + "): " + String(e.stdout || e.stderr || e.message).trim().slice(-300));
        log("лист " + (i + 1) + ": свалянето падна, опит " + (opit + 1) + " от 3");
      }
    }
    const m = /^OK (\S+?\.(?:png|jpe?g|webp))/m.exec(out);
    if (!m) throw new Error("KIE лист " + (i + 1) + ": " + out.trim().slice(-300));
    l.fail = "D:/KIE/" + m[1];
    zapishi();
    log("лист " + (i + 1) + ": " + l.fail);
  }
  return { krediti };
}

/* ---------------- монтажът ---------------- */

function dumiOtWhisper(csv) {
  return fs.readFileSync(csv, "utf8").split(/\r?\n/).slice(1).map((red) => {
    const m = /^(\d+),(\d+),"(.*)"$/.exec(red);
    return m ? { ot: Number(m[1]) / 1000, do: Number(m[2]) / 1000, t: m[3].replace(/""/g, '"').trim() } : null;
  }).filter((x) => x && x.t);
}

export async function napraviVideo(failSpec, { bezKie = false, rabotna, log = () => {} } = {}) {
  let v = prochetiSpec(failSpec);
  if (bezKie && v.zaGenerirane) throw new Error("--bez-kie, а " + v.zaGenerirane + " листа липсват");
  const { krediti } = v.zaGenerirane ? await generirayListove(failSpec, log) : { krediti: 0 };
  v = prochetiSpec(failSpec);

  const ime = path.basename(path.dirname(v.baza)).replace(/[^a-z0-9-]/gi, "") || "video";
  const job = path.resolve(rabotna || path.join(DVIGATEL, "raboti", ime));
  fs.mkdirSync(job, { recursive: true });
  const env = { ...process.env, JOB: job, PYTHONUTF8: "1", FFMPEG: path.join(FFDIR, "ffmpeg.exe") };
  const py = (script, args, timeout = 600000) => pusni(PYTHON, [path.join(DVIGATEL, script), ...args], { env, timeout });

  const mp3 = path.join(job, "pesen.mp3");
  fs.copyFileSync(v.put(v.spec.pesen), mp3);
  const wav = path.join(job, "pesen16.wav");
  ff("ffmpeg", ["-y", "-v", "error", "-i", mp3, "-ac", "1", "-ar", "16000", wav]);
  log("ритъм");
  py("ritam.py", [mp3, path.join(job, "ritam.json")]);
  log("думите (Whisper)");
  // -mc 0: без него Whisper зацикля върху песни. Паднe ли, подредбата минава и без времена.
  let chuti = [];
  try {
    pusni(WHISPER, ["-m", WHISPER_MODEL, "-l", "bg", "-ml", "1", "-sow", "-mc", "0", "-ocsv", "-of", path.join(job, "dumi"), "-f", wav], { timeout: 900000 });
    chuti = dumiOtWhisper(path.join(job, "dumi.csv"));
  } catch (e) { log("Whisper падна: " + String(e.message).slice(0, 150)); }

  fs.writeFileSync(path.join(job, "vhod.json"), JSON.stringify({
    snimki: v.snimki, listove: v.listove.map((l) => v.put(l.fail)), bez_sceni: v.spec.bez_sceni || [],
    kolazh: v.spec.kolazh ? v.put(v.spec.kolazh) : null
  }));
  log("кадрите");
  py("kadri.py", [path.join(job, "vhod.json")]);
  const info = JSON.parse(fs.readFileSync(path.join(job, "info.json"), "utf8"));
  const ritam = JSON.parse(fs.readFileSync(path.join(job, "ritam.json"), "utf8"));

  const p = podredi({
    spec: { ...v.spec, tekst: fs.readFileSync(v.put(v.spec.tekst), "utf8") },
    chuti, ritam, snimki: info.snimki, sceni: info.sceni, kolazh: info.kolazh
  });
  fs.writeFileSync(path.join(job, "timeline.json"), JSON.stringify({ ...p.timeline, focus: v.spec.fokus || {} }));
  fs.rmSync(path.join(job, "kadri"), { recursive: true, force: true });
  log("платна");
  py("montazh.py", ["prep"]);
  log("рендер (около 10 минути)");
  py("montazh.py", [], 45 * 60000);

  const film = path.join(job, "film.mp4");
  const dalzhina = trae(film), pesen = trae(mp3);
  if (Math.abs(dalzhina - pesen) > 1.5) throw new Error("видеото е " + dalzhina.toFixed(1) + " s, а песента " + pesen.toFixed(1) + " s");

  const izhod = v.baza;
  const f1080 = path.join(izhod, "video-1080p.mp4"), f720 = path.join(izhod, "video-720p.mp4");
  fs.copyFileSync(film, f1080);
  log("копието 720p");
  const kod = (extra) => ff("ffmpeg", ["-y", "-v", "error", "-i", film, "-vf", "scale=1280:720", "-c:v", "libx264", "-preset", "slow", ...extra,
    "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", f720]);
  kod(["-crf", "23"]);
  if (fs.statSync(f720).size > MAX_720) {
    // Зърното прави CRF 23 тежко: смятаме битрейта от дължината.
    const kbit = Math.floor(MAX_720 * 0.93 * 8 / dalzhina / 1000) - 160;
    kod(["-b:v", kbit + "k", "-maxrate", Math.round(kbit * 1.4) + "k", "-bufsize", kbit * 2 + "k"]);
  }
  const kadar = path.join(job, "kadar.png"), kadarMail = path.join(job, "kadar-mail.png");
  const poster = path.join(izhod, "poster.jpg"), mail = path.join(izhod, "mail-video.jpg");
  ff("ffmpeg", ["-y", "-v", "error", "-ss", String(p.posterT), "-i", f720, "-frames:v", "1", kadar]);
  ff("ffmpeg", ["-y", "-v", "error", "-i", kadar, "-q:v", "3", poster]);
  // За писмото: кадър без надпис — първата рисувана сцена, ако я има.
  const bezNadpis = info.sceni.length ? path.join(job, "vhod/k", info.sceni[0] + ".png") : kadar;
  fs.copyFileSync(bezNadpis, kadarMail);
  py("mail_kartinka.py", [kadarMail, mail, v.spec.zaglavie, v.spec.podzaglavie ? "песен и видео  ·  " + v.spec.podzaglavie.replace(/\s+/g, " ") : "песен и видео"]);
  const pregled = path.join(izhod, "pregled-film.jpg");
  ff("ffmpeg", ["-y", "-v", "error", "-i", f720, "-vf", "fps=1/10,scale=320:-1,tile=5x" + Math.ceil(dalzhina / 50), "-frames:v", "1", pregled]);
  fs.copyFileSync(path.join(job, "pregled-kadri.jpg"), path.join(izhod, "pregled-kadri.jpg"));

  const rez = {
    film1080: f1080, film720: f720, bajta720: fs.statSync(f720).size, poster, mail, pregled,
    trae: Math.round(dalzhina), snimki: info.snimki.length, sceni: info.sceni.length,
    chasti: p.chasti, poznatiDumi: p.poznati + "/" + p.obshtoDumi, nadpisiBezMyasto: p.bezMyasto,
    snimkiIzvanVideoto: p.neizpolzvani, kreditiKie: krediti, belezhka: v.spec.belezhka || ""
  };
  fs.writeFileSync(path.join(izhod, "rezultat.json"), JSON.stringify(rez, null, 2) + "\n");
  return rez;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const [cmd, fail, flag] = process.argv.slice(2);
  const log = (t) => console.error(new Date().toLocaleTimeString("bg-BG") + " " + t);
  const komandi = {
    plan: async () => { const v = prochetiSpec(fail); return { ok: true, snimki: v.snimki.length, listove: v.listove.length, noviListove: v.novi, krediti: v.novi * KREDITI_LIST }; },
    listove: () => generirayListove(fail, log),
    napravi: () => napraviVideo(fail, { bezKie: flag === "--bez-kie", log })
  };
  if (!komandi[cmd] || !fail) { console.error("node tools/video.mjs plan|listove|napravi <video.json> [--bez-kie]"); process.exit(2); }
  komandi[cmd]().then((r) => console.log(JSON.stringify(r, null, 2)))
    .catch((e) => { console.error("ГРЕШКА: " + e.message + (e.stderr ? "\n" + String(e.stderr).slice(-1500) : "")); process.exit(1); });
}
