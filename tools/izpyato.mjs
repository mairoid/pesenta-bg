#!/usr/bin/env node
// Какво се чува в песен на руски или гръцки (17.12.2026). Без мрежа и без кредити.
//   node tools/izpyato.mjs <песен.mp3> <текст.txt> ru|el <изход.json>
//
// Whisper върху цяла песен прескача куплети, затова записът се реже на части, които се
// застъпват. Всеки ред от текста се търси в чутото. Мерят се две неща:
//   · кои редове не се разпознават (сбъркана, изпусната или неясно изпята дума);
//   · само за гръцки — думи, чути с ударение на друга сричка. Руският текст на Whisper няма
//     ударения: там грешно ударение НЕ се хваща и съобщението го казва.
// Това е подсказка, не присъда: музиката заглушава думи и Whisper сам греши.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { IME_NA_EZIK, imaPrevod } from "../worker/src/ezici.js";

// Дълъг и къс прозорец пропускат различни места (17.12.2026, руската проба: 28 s → 18 от 24 реда,
// 15 s → 9 от 24). Без -nt: с него Whisper спираше след първата дума. Вторият минава само ако след първия има неясни редове.
const CHASTI = [28, 15], STAPKA = 10;
export const PRAG_RED = 0.6;   // под толкова от думите редът е „неясен“
const WHISPER = process.env.WHISPER_CLI || "D:/Tools/whisper/Release/whisper-cli.exe";
const MODEL = process.env.WHISPER_MODEL || "D:/Tools/whisper/models/ggml-large-v3-turbo-q5_0.bin";
const FF = (process.env.FFMPEG_DIR || "D:/Tools/ffmpeg/bin") + "/";

export const dumi = (t) => String(t).normalize("NFC").toLowerCase().replace(/ё/g, "е").replace(/[’'`]/g, "").match(/\p{L}+/gu) || [];
const bezUd = (d) => d.normalize("NFD").replace(/[\u0301\u0300\u0342]/g, "").normalize("NFC").replace(/ς/g, "σ");

function razlika(a, b) {
  let pr = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const n = [i];
    for (let j = 1; j <= b.length; j++) n[j] = Math.min(pr[j] + 1, n[j - 1] + 1, pr[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    pr = n;
  }
  return pr[b.length];
}
// Еднакви по звук: до една сбъркана буква на четири.
export const blizki = (a, b) => { const x = bezUd(a), y = bezUd(b); return x === y || razlika(x, y) <= Math.floor(Math.max(x.length, y.length) / 4); };

// Редовете за пеене: без [тагове] и без (указания) и без повторени редове.
export function redove(tekst) {
  const r = String(tekst).replace(/\[[^\]]*\]/g, "").replace(/\([^)]*\)/g, "").split("\n").map((x) => x.trim()).filter((x) => dumi(x).length);
  return [...new Set(r)];
}

// Най-дългата обща поредица от думи между реда и чутото; връща и двойките.
function podredi(a, b) {
  const t = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) {
    t[i][j] = Math.max(t[i + 1][j], t[i][j + 1], blizki(a[i], b[j]) ? 1 + t[i + 1][j + 1] : 0);
  }
  const dv = []; let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (blizki(a[i], b[j]) && t[i][j] === 1 + t[i + 1][j + 1]) { dv.push([a[i], b[j]]); i++; j++; }
    else if (t[i + 1][j] >= t[i][j + 1]) i++; else j++;
  }
  return dv;
}

/* Чиста функция: текст + чутите части → резултат. */
export function sravni(tekst, chasti, ezik) {
  const chuto = chasti.map(dumi);
  // Ред на границата между две части се търси и в слепените съседни.
  const mesta = chuto.concat(chuto.slice(1).map((c, i) => chuto[i].concat(c)));
  const ud = new Map();
  const rez = redove(tekst).map((red) => {
    const d = dumi(red);
    let nay = 0, kak = "";
    for (const m of mesta) {
      const prozorec = d.length * 2 + 2;
      for (let s = 0; s < Math.max(1, m.length); s += Math.max(1, Math.floor(d.length / 2))) {
        const par = m.slice(s, s + prozorec), dv = podredi(d, par);
        if (dv.length / d.length > nay) { nay = dv.length / d.length; kak = par.join(" "); }
        // Ударенията се гледат само където редът е разпознат сигурно.
        if (ezik === "el" && dv.length / d.length >= 0.75) for (const [a, b] of dv) {
          if (bezUd(a) !== bezUd(b) || a === bezUd(a) || (a.match(/[αεηιουωάέήίόύώϊϋΐΰ]/g) || []).length < 2 || b === bezUd(b)) continue;
          const u = ud.get(a) || { dobre: 0, drugo: {} };
          if (a === b) u.dobre++; else u.drugo[b] = (u.drugo[b] || 0) + 1;
          ud.set(a, u);
        }
      }
    }
    return { red, dyal: Number(nay.toFixed(2)), ...(nay < PRAG_RED ? { chuto: kak } : {}) };
  });
  const udareniya = [...ud].filter(([, u]) => Object.keys(u.drugo).length)
    .map(([duma, u]) => ({ duma, chuto: Object.keys(u.drugo), i_vyarno: u.dobre > 0 }));
  return { ezik, redove: rez.length, razpoznati: rez.filter((x) => x.dyal >= PRAG_RED).length, neyasni: rez.filter((x) => x.dyal < PRAG_RED), udareniya };
}

export function chetiProverka(fail, ezik) {
  const p = typeof fail === "string" ? JSON.parse(fs.readFileSync(fail, "utf8")) : fail;
  // За руски и гръцки езикът трябва да съвпада; за друг език стига проверката да не е българска.
  if ((imaPrevod(ezik) ? p.ezik !== ezik : !/^[a-z]{2}(?:-[a-z]{2})?$/.test(p.ezik || "") || p.ezik === "bg") || !(p.redove > 0)) throw new Error("проверката на изпятото не е за този език");
  return "разпознати " + p.razpoznati + " от " + p.redove + " реда" +
    (p.neyasni.length ? "; неясни: " + p.neyasni.slice(0, 4).map((x) => "„" + x.red + "“").join(", ") + (p.neyasni.length > 4 ? " и още " + (p.neyasni.length - 4) : "") : "") +
    (p.udareniya.length ? "; съмнително ударение: " + p.udareniya.slice(0, 6).map((u) => u.duma + " (чува се " + (u.i_vyarno ? "и " : "") + u.chuto[0] + ")").join(", ") : "") +
    (ezik === "ru" ? ". Ударенията на руски не се проверяват автоматично." : ezik === "el" ? "." : ". Ударенията на този език не се проверяват автоматично.");
}

// Връща добавката към съобщението с текста („“ за българска песен) или хвърля грешка.
// versii: номерата, за които трябва проверка — [1, 2] при платена, само избраната при демо (решение от 12.12.2026).
export function chuzhdaPesen(pesen, d, versii = [1, 2]) {
  if (pesen === "bg") return "";
  if (!String(d.prevod || "").trim()) throw new Error("песента е на " + (IME_NA_EZIK[pesen] || "чужд език") + " — липсва български превод (prevod)");
  if (!/[а-я]/i.test(d.prevod)) throw new Error("prevod не е на български");
  const pr = d.proverka_izpyato || [];
  if (!Array.isArray(pr) || pr.length !== versii.length) throw new Error("липсва проверката на изпятото: трябва по един файл за версия " + versii.join(" и ") + " (proverka_izpyato)");
  return "\n\n— — —\n🇧🇬 Превод\n\n" + d.prevod.trim() + "\n\n— — —\n🎧 Какво се чува\n" +
    pr.map((f, i) => "Версия " + versii[i] + ": " + chetiProverka(f, pesen)).join("\n");
}

function sluhay(mp3, ezik, chast) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "izpyato-"));
  try {
    const ff = (args) => execFileSync(FF + "ffmpeg.exe", ["-v", "error", "-y", ...args], { stdio: ["ignore", "pipe", "pipe"] });
    const sek = Number(execFileSync(FF + "ffprobe.exe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp3], { encoding: "utf8" }).trim());
    const failove = [];
    for (let s = 0; s < sek - 2; s += STAPKA) {
      const f = path.join(tmp, "c" + String(s).padStart(4, "0") + ".wav");
      ff(["-ss", String(s), "-t", String(chast), "-i", mp3, "-ac", "1", "-ar", "16000", f]);
      failove.push(f);
    }
    execFileSync(WHISPER, ["-m", MODEL, "-l", ezik.slice(0, 2), "-mc", "0", "-otxt", ...failove], { stdio: ["ignore", "ignore", "ignore"], maxBuffer: 64 << 20 });
    return failove.map((f) => (fs.existsSync(f + ".txt") ? fs.readFileSync(f + ".txt", "utf8").trim() : ""));
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const [mp3, txt, ezik, izhod] = process.argv.slice(2);
  // Езикът е кодът на Whisper с две букви (ru, el, en, de, sr, tr…). Ударения се гледат само за гръцки.
  if (!izhod || !/^[a-z]{2}(?:-[a-z]{2})?$/.test(ezik || "") || ezik === "bg") { console.error("node tools/izpyato.mjs <песен.mp3> <текст.txt> <ru|el|en|de|…> <изход.json>"); process.exit(2); }
  // Whisper товари всички ядра; с нисък приоритет стражът и другите поръчки не чакат (наследява се).
  try { os.setPriority(os.constants.priority.PRIORITY_LOW); } catch { /* по желание */ }
  const tekst = fs.readFileSync(txt, "utf8");
  const chasti = sluhay(mp3, ezik, CHASTI[0]);
  if (sravni(tekst, chasti, ezik).neyasni.length) chasti.push(...sluhay(mp3, ezik, CHASTI[1]));
  if (!chasti.some(Boolean)) { console.error("ГРЕШКА: Whisper не върна нищо"); process.exit(1); }
  const r = { ...sravni(tekst, chasti, ezik), mp3: path.basename(mp3), chasti };
  fs.writeFileSync(izhod, JSON.stringify(r, null, 1));
  console.log(chetiProverka(r, ezik));
}
