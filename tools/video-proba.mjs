/* Видеото към песента (10.12.2026) — проверка без мрежа, без KIE, без рендер и без живата база.
   1) подредбата на кадрите: 0 до 30 снимки, къса и дълга песен, със и без времена от Whisper;
   2) клипът в страницата и писмото; 3) бутоните в Worker-а; 4) командите на помощника, с
   подменен wrangler (SQLite файл) и подменен Telegram. Имената са измислени. Код 1 при FAIL.
   node tools/video-proba.mjs */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { DatabaseSync } from "node:sqlite";
import { podredi, strofi, vidove } from "./video-podredba.mjs";
import { sKlip } from "./video-stranica.mjs";
import { videoPismo, videoTema } from "./video-pismo.mjs";
import { handleTelegram } from "../worker/src/telegram.js";

let gr = 0, ok = 0;
const proveri = (u, o, p) => { if (u) ok++; else { gr++; console.log("    ✗ " + o + (p === undefined ? "" : " → " + JSON.stringify(p))); } };
const glava = (t) => console.log("  · " + t);
const SCHEMA = fs.readFileSync(new URL("../worker/schema.sql", import.meta.url), "utf8");

/* ---------------- 1. подредбата ---------------- */
glava("подредбата");
const PRIPEV = "Мила, ти си моето небе,\nнай-светлият ден на света.\nС теб вървя напред по пътя,\nа до теб е тишина.";
const TEKST = ["Проба песен", "Мила… знаеш ли?",
  "Сутрин рано пием кафе,\nсмееш се на моя виц.\nПосле тръгваме към парка,\nброим ятата от птици.", PRIPEV,
  "Вечер готвим нещо криво,\nпушекът изпълва дом.\nТи се киска, аз се правя,\nче така било по план.", PRIPEV,
  "Днес е празник, пожелай си,\nмоето желание си ти.", PRIPEV, "Само това исках да кажа."].join("\n\n");
const s = strofi(TEKST, "Проба песен");
proveri(vidove(s).join() === "uvod,kuplet,pripev,kuplet,pripev,most,pripev,final", "видовете строфи", vidove(s));

const ritamZa = (dur) => ({ duration: dur, beats: Array.from({ length: Math.floor(dur / 0.8) }, (_, i) => +(i * 0.8 + 0.2).toFixed(3)) });
const snimkiZa = (k, lezhashti) => Array.from({ length: k }, (_, i) => ({ n: i + 1, w: lezhashti && i % 2 ? 1600 : 900, h: lezhashti && i % 2 ? 900 : 1600 }));
const chutiZa = (dur) => {
  const d = s.flatMap((x) => x.dumi);
  return d.map((t, i) => { const ot = 14 + (dur - 34) * i / d.length; return { t, ot, do: ot + 0.4 }; }).filter((_, i) => i % 3 !== 1);
};
const SPEC = { tekst: TEKST, zaglavie: "Проба песен", uvod: "Мила…", pozhelanie: "Честит празник!", podpis: "от Иво", finalenRed: "Само това.", nadpisi: ["Сутрин рано пием кафе", "моето желание си ти", "този ред го няма"] };
const SCENI = [101, 102, 103, 104, 105, 106, 107, 108];

for (const dur of [75, 140, 203, 360]) {
  for (const [k, lezhashti, sceni, kolazh] of [[0, false, SCENI, null], [1, false, SCENI, 90], [2, true, SCENI, null], [3, false, SCENI, 90], [7, true, SCENI.slice(0, 5), null], [30, false, SCENI, 90], [30, true, SCENI, 90], [4, false, [], null], [1, false, [], null]]) {
    for (const chuti of [chutiZa(dur), []]) {
      const kak = dur + " s, " + k + " снимки, " + sceni.length + " сцени" + (chuti.length ? "" : ", без Whisper");
      let p;
      try { p = podredi({ spec: SPEC, chuti, ritam: ritamZa(dur), snimki: snimkiZa(k, lezhashti), sceni, kolazh }); }
      catch (e) { proveri(false, kak + ": гръмна", e.message); continue; }
      const g = p.timeline.seg;
      proveri(Math.abs(g[0].t0) < 1e-6 && Math.abs(g[g.length - 1].t1 - dur) < 1e-6, kak + ": от 0 до края", [g[0].t0, g[g.length - 1].t1]);
      proveri(g.every((x, i) => !i || Math.abs(x.t0 - g[i - 1].t1) < 1e-6), kak + ": без дупки");
      proveri(g.every((x) => x.t1 - x.t0 >= 2.4), kak + ": няма мигащ кадър", g.map((x) => +(x.t1 - x.t0).toFixed(1)).filter((x) => x < 2.4));
      const imame = new Set([...snimkiZa(k, lezhashti).map((x) => x.n), ...sceni, ...(kolazh ? [kolazh] : [])]);
      proveri(g.every((x) => (x.ns || [x.n]).every((n) => imame.has(n))), kak + ": само съществуващи картини");
      proveri(g.filter((x) => x.kind === "multi").every((x) => x.ns.length >= 2 && x.ns.length <= 3 && new Set(x.ns).size === x.ns.length), kak + ": 2–3 различни една до друга");
      proveri(p.timeline.txt.every((o) => o.t0 >= 0 && o.t1 <= dur && o.t1 - o.t0 > 1), kak + ": надписите са в песента", p.timeline.txt.map((o) => [o.t0, o.t1]));
      proveri(p.bezMyasto.includes("този ред го няма"), kak + ": ред, който го няма в текста, се докладва");
      if (k && k <= 7 && dur >= 140) proveri(!p.neizpolzvani.length, kak + ": всяка снимка влиза", p.neizpolzvani);
      if (k === 30 && dur >= 203) proveri(p.neizpolzvani.length <= (dur >= 360 ? 6 : 15), kak + ": повечето от 30-те влизат", p.neizpolzvani.length);
    }
  }
}
const p0 = podredi({ spec: SPEC, chuti: chutiZa(203), ritam: ritamZa(203), snimki: snimkiZa(3), sceni: SCENI, kolazh: 90 });
proveri(p0.chasti.filter((x) => x.vid === "pripev").length === 3, "три припева", p0.chasti);
proveri(p0.timeline.seg.some((x) => x.kind === "multi" && x.ns.length === 3), "тройка на припева");
proveri(p0.timeline.seg.some((x) => x.n === 108), "последната сцена е във финала");
proveri(SCENI.every((n) => p0.timeline.seg.some((x) => x.n === n || (x.ns || []).includes(n))), "всичките 8 сцени влизат");
proveri(p0.timeline.txt.some((o) => o.lines[0][0] === "Сутрин рано пием кафе"), "надписът от куплета е сложен");
let grymna = false; try { podredi({ spec: SPEC, chuti: [], ritam: ritamZa(100), snimki: [], sceni: [] }); } catch { grymna = true; }
proveri(grymna, "без нито една картина отказва");

/* ---------------- 2. страницата и писмото ---------------- */
glava("страницата и писмото");
const STR = fs.readFileSync(new URL("../pesni/vseki-mig-do-teb.html", import.meta.url), "utf8");
const nova = sKlip(STR, { slug: "vseki-mig-do-teb", v: { mp4: "aaaa1111", poster: "bbbb2222" } });
proveri(nova.includes('<figure class="podarak-klip">') && !nova.includes('class="podarak-kadar"'), "видеото замества картинката");
proveri(nova.includes("assets/video/vseki-mig-do-teb.mp4?v=aaaa1111") && nova.includes("klip-poster.jpg?v=bbbb2222"), "адресите с отпечатък");
proveri(nova.includes(">Свали песента</a>") && nova.includes(">Свали клипа</a>"), "двете сваляния");
proveri(nova.includes('content="noindex, nofollow"'), "остава noindex");
proveri(nova.includes("\r\n") === STR.includes("\r\n"), "краищата на редовете са запазени");
let vtori = false; try { sKlip(nova, { slug: "vseki-mig-do-teb", v: { mp4: "a", poster: "b" } }); } catch { vtori = true; }
proveri(vtori, "втори път отказва");
const h = videoPismo({ ime: "Иво", zaKogo: "Мила", zaglavie: "Проба <песен>", slug: "proba-pesen", licheno: "Накрая ѝ го казва.", pozhelanie: "Честит празник!" });
proveri(h.includes("Гледай видеото") && h.includes("mail-proba-pesen.jpg") && h.includes("докосни го и тръгва"), "картинка, бутон и обяснение");
proveri(h.includes("отговори на това писмо и ще го поправим"), "редът за поправки");
proveri(!h.includes("Просто слушай"), "без „Просто слушай“");
proveri(h.includes("Проба &lt;песен&gt;"), "текстът е ескейпнат");
proveri(videoTema("Мила") === "Песента и видеото за Мила са готови", "темата");

/* ---------------- 3. бутоните в Worker-а ---------------- */
glava("бутоните");
const db = new DatabaseSync(":memory:");
db.exec(SCHEMA);
const DB = { prepare(sql) { const st = db.prepare(sql); let a = []; const o = { bind(...x) { a = x; return o; }, all: async () => ({ results: st.all(...a) }), first: async () => st.get(...a) || null, run: async () => ({ meta: { changes: Number(st.run(...a).changes) } }) }; return o; } };
const tgz = [];
const istinskiFetch = globalThis.fetch;
globalThis.fetch = async (url, opc) => { tgz.push({ metod: String(url).split("/").pop(), telo: JSON.parse(opc.body) }); return new Response(JSON.stringify({ ok: true, result: { message_id: 5 } })); };
const env = { DB, TELEGRAM_TOKEN: "t", TELEGRAM_WEBHOOK_SECRET: "tayna", TELEGRAM_CHAT_ID: "42" };
const pom = { timingSafeEqual: (a, b) => a === b };
const natisni = async (data, ot = 42) => {
  tgz.length = 0;
  await handleTelegram(new Request("https://x/telegram", { method: "POST", headers: { "X-Telegram-Bot-Api-Secret-Token": "tayna" }, body: JSON.stringify({ callback_query: { id: "c", from: { id: ot }, data, message: { message_id: 9, chat: { id: 42 }, reply_markup: { inline_keyboard: [[{ text: "а", callback_data: data }]] } } } }) }), env, pom);
};
const N = "PSN-991231-0950";
const sast = () => db.prepare("SELECT status FROM odobrenia WHERE order_no=?").get(N).status;
db.prepare("INSERT INTO odobrenia (order_no, status, video_versia, created_at, updated_at) VALUES (?,'chaka_video',2,'2026-01-01','2026-01-01')").run(N);
await natisni("vok:" + N + ":1");
proveri(sast() === "chaka_video" && /старо видео/.test(tgz[0].telo.text), "бутон под старо видео не одобрява", tgz);
await natisni("vok:" + N + ":2", 7);
proveri(sast() === "chaka_video", "чужд човек не може");
await natisni("vdr:" + N + ":2");
const pitane = tgz.find((x) => x.metod === "sendMessage");
proveri(sast() === "chaka_video" && pitane && pitane.telo.reply_markup.force_reply && pitane.telo.text.includes(N), "„Доработка“ пита какво, с номера", tgz);
proveri(!tgz.some((x) => x.metod === "editMessageReplyMarkup"), "бутоните остават след „Доработка“");
/* отговорът на въпроса е обикновена бележка */
await handleTelegram(new Request("https://x/telegram", { method: "POST", headers: { "X-Telegram-Bot-Api-Secret-Token": "tayna" }, body: JSON.stringify({ message: { message_id: 11, chat: { id: 42 }, text: "смени сцена 3", reply_to_message: { text: pitane.telo.text } } }) }), env, pom);
proveri(/\|chaka_video\] смени сцена 3$/.test(db.prepare("SELECT belezhka FROM odobrenia WHERE order_no=?").get(N).belezhka || ""), "бележката е записана");
await natisni("vok:" + N + ":2");
proveri(sast() === "chaka_video", "с неизпълнена бележка не се одобрява");
db.prepare("UPDATE odobrenia SET belezhka_vidyana_at=belezhka_at WHERE order_no=?").run(N);
await natisni("vok:" + N + ":2");
proveri(sast() === "video_ok", "„Одобри видеото“", sast());
proveri(tgz.some((x) => x.metod === "editMessageReplyMarkup"), "бутоните се махат след одобрение");
await natisni("vok:" + N + ":2");
proveri(/Вече е/.test(tgz[0].telo.text), "второ натискане не прави нищо");
globalThis.fetch = istinskiFetch;

/* ---------------- 4. помощникът ---------------- */
glava("помощникът");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "video-proba-"));
const baza = path.join(tmp, "d1.sqlite");
const d1 = new DatabaseSync(baza);
d1.exec(SCHEMA);
/* Колони, добавени на живо с ALTER TABLE, които ги няма в CREATE-а на schema.sql. */
for (const k of ["delivered_at", "page_url", "customer_name", "customer_email"]) {
  if (!d1.prepare("PRAGMA table_info(sales)").all().some((c) => c.name === k)) d1.exec("ALTER TABLE sales ADD COLUMN " + k + " TEXT");
}
const zapitvane = (q, ...a) => d1.prepare(q).get(...a);
fs.writeFileSync(path.join(tmp, "wrangler.mjs"), `import { DatabaseSync } from "node:sqlite";
const q = process.argv[process.argv.indexOf("--command") + 1];
const db = new DatabaseSync(${JSON.stringify(baza)});
console.log(JSON.stringify([{ results: db.prepare(q).all() }], null, 1));`);
const dnevnik = path.join(tmp, "telegram.log");
fs.writeFileSync(path.join(tmp, "fetch.mjs"), `import fs from "node:fs";
globalThis.fetch = async (url, opc) => {
  const polета = opc.body instanceof FormData ? Object.fromEntries([...opc.body.entries()].filter(([, v]) => typeof v === "string")) : JSON.parse(opc.body);
  fs.appendFileSync(${JSON.stringify(dnevnik)}, JSON.stringify({ metod: String(url).split("/").pop(), ...polета }) + "\\n");
  return new Response(JSON.stringify({ ok: true, result: { message_id: 33 } }));
};`);
for (const f of [".telegram-pesenta-bot", ".telegram-pesenta-chat", ".pesenta-odobrenie-key"]) fs.writeFileSync(path.join(tmp, f), "proba");
const flags = path.join(tmp, "flags");
const pom1 = (...a) => {
  try {
    const out = execFileSync(process.execPath, ["--import", pathToFileURL(path.join(tmp, "fetch.mjs")).href, path.join(import.meta.dirname, "odobrenie.mjs"), ...a], {
      encoding: "utf8", stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, WRANGLER_JS: path.join(tmp, "wrangler.mjs"), USERPROFILE: tmp, HOME: tmp, BRAIN_FLAGS: flags, VIDEO_DVIGATEL: path.join(tmp, "dvigatel"), VIDEO_PYTHON: path.join(tmp, "nyama-python.exe"), FFMPEG_DIR: path.join(tmp, "nyama") }
    });
    return { kod: 0, out, j: JSON.parse(out.slice(out.search(/^[[{]/m))) };
  } catch (e) {
    let j = null; try { j = JSON.parse(String(e.stdout).slice(String(e.stdout).search(/^[[{]/m))); } catch { /* без JSON */ }
    return { kod: e.status, out: String(e.stdout) + String(e.stderr), j };
  }
};
const T = "2026-01-01T00:00:00.000Z";
const M = "PSN-991231-0951";
const prodazhba = (n, art, doc) => {
  const kol = d1.prepare("PRAGMA table_info(sales)").all().filter((c) => c.notnull && c.dflt_value === null && !c.pk);
  const st = { order_no: n, created_at: T, art_name: art, doc_n: doc };
  for (const c of kol) if (!(c.name in st)) st[c.name] = /INT|REAL/i.test(c.type) ? doc : "x-" + n;
  const i = Object.keys(st);
  d1.prepare("INSERT INTO sales (" + i + ") VALUES (" + i.map(() => "?") + ")").run(...i.map((k) => st[k]));
};
prodazhba(M, "Песен по поръчка с персонализирано видео — авторски текст, музика и видео", 1);
prodazhba("PSN-991231-0952", "Персонализирано видео към песен по поръчка", 2);
const nov = pom1("novi");
const red1 = (nov.j || []).find((x) => x.order_no === M), red2 = (nov.j || []).find((x) => x.order_no === "PSN-991231-0952");
proveri(red1 && red1.video === true && !red1.prichini.includes("с видео добавка"), "„песен + видео“ минава през автомата", red1 || nov.out);
proveri(red2 && !red2.video && red2.prichini.includes("с видео добавка"), "само доплатеното видео остава ръчно", red2);

d1.prepare("INSERT INTO odobrenia (order_no, status, izbrana, created_at, updated_at) VALUES (?,'izbrana',1,?,?)").run(M, T, T);
const ch = pom1("chakashti");
proveri(ch.j && ch.j[0].deystvie === "podgotvi" && ch.j[0].video === true, "избрана версия → подготовка с видео", ch.out);

const vp = path.join(flags, M.toLowerCase(), "video");
fs.mkdirSync(vp, { recursive: true });
fs.writeFileSync(path.join(vp, "..", "p.mp3"), "x");
fs.writeFileSync(path.join(vp, "..", "t.txt"), TEKST);
fs.writeFileSync(path.join(vp, "list-a.txt"), "prompt");
fs.writeFileSync(path.join(vp, "list-b.txt"), "prompt");
const plan = (extra) => fs.writeFileSync(path.join(vp, "video.json"), JSON.stringify({ zaglavie: "Проба песен", pesen: "../p.mp3", tekst: "../t.txt", listove: [{ prompt: "list-a.txt" }, { prompt: "list-b.txt" }], ...extra }));
plan({ pesen: "../nyama.mp3" });
proveri(pom1("video-plan", M, path.join(vp, "video.json")).kod === 1 && zapitvane("SELECT status FROM odobrenia WHERE order_no=?", M).status === "izbrana", "план с липсващ файл отказва");
plan({});
const pl = pom1("video-plan", M, path.join(vp, "video.json"));
proveri(pl.j && pl.j.krediti === 48 && zapitvane("SELECT status FROM odobrenia WHERE order_no=?", M).status === "video_render", "планът → video_render, 48 кредита", pl.out);
proveri((pom1("video-spisak").j || []).join() === M, "стражът го вижда");
proveri((pom1("chakashti").j || []).length === 0, "video_render не буди Claude");
d1.prepare("UPDATE odobrenia SET belezhka=?, belezhka_at=? WHERE order_no=?").run("[2026-01-02T00:00:00.000Z|опит 1|video_render] без сцена 2", "2026-01-02T00:00:00.000Z", M);
proveri((pom1("video-spisak").j || []).length === 0 && (pom1("chakashti").j || [])[0].deystvie === "belezhka", "бележка преди рендера: първо Claude");
d1.prepare("UPDATE odobrenia SET belezhka_vidyana_at=belezhka_at WHERE order_no=?").run(M);

/* готово видео → Telegram (без рендер) */
fs.writeFileSync(path.join(vp, "video-720p.mp4"), "mp4");
fs.writeFileSync(path.join(vp, "pregled-kadri.jpg"), "jpg");
fs.writeFileSync(path.join(vp, "rezultat.json"), JSON.stringify({ film720: path.join(vp, "video-720p.mp4"), trae: 203, snimki: 3, sceni: 8, kreditiKie: 48, belezhka: "" }));
const pr = pom1("video-prati", M, path.join(vp, "video.json"));
const posl = () => fs.readFileSync(dnevnik, "utf8").trim().split("\n").map((l) => JSON.parse(l));
const sv = posl().find((x) => x.metod === "sendVideo");
proveri(pr.j && pr.j.versia === 1 && sv && sv.reply_markup.includes("vok:" + M + ":1") && sv.reply_markup.includes("vdr:" + M + ":1"), "видеото тръгва с двата бутона", pr.out);
proveri(sv && sv.caption.includes("версия 1 от 5") && sv.caption.includes(M), "надписът носи номера и версията");
proveri(zapitvane("SELECT status, video_versia FROM odobrenia WHERE order_no=?", M).status === "chaka_video", "състояние chaka_video");
proveri((pom1("chakashti").j || []).length === 0, "докато чака преглед, никой не се буди");

d1.prepare("UPDATE odobrenia SET status='video_ok' WHERE order_no=?").run(M);
proveri((pom1("chakashti").j || [])[0].deystvie === "dovarshi_video", "одобрено → довършване");
proveri(pom1("zapochni", M, "--video-ok").j.ok === true, "заключва се за страницата и писмото");
proveri(pom1("zapochni", M, "--video-ok").kod === 3, "втори път не");

/* тавани */
d1.prepare("UPDATE odobrenia SET status='generira', video_listove=3 WHERE order_no=?").run(M);
proveri(pom1("video-plan", M, path.join(vp, "video.json")).kod === 5, "над 4 платени листа отказва");
d1.prepare("UPDATE odobrenia SET video_listove=0, video_versia=5 WHERE order_no=?").run(M);
proveri(pom1("video-plan", M, path.join(vp, "video.json")).kod === 5, "над 5 версии отказва");

/* рендерът пада → поръчката спира и Мирослав научава */
d1.prepare("UPDATE odobrenia SET status='video_render', video_versia=1 WHERE order_no=?").run(M);
plan({ listove: [], snimki: [] });
fs.writeFileSync(path.join(vp, "s.jpg"), Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0, 0]));
plan({ listove: [], snimki: ["s.jpg"] });
fs.rmSync(dnevnik, { force: true });
const pad = pom1("video-napravi", M);
proveri(pad.kod === 1 && zapitvane("SELECT status FROM odobrenia WHERE order_no=?", M).status === "zaseknata", "паднал рендер → zaseknata", pad.out.slice(-300));
proveri(posl().some((x) => /видеото спря/.test(x.text || "")), "и съобщение в Telegram");
d1.close();
try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* Windows държи файла за миг */ }

console.log(gr ? "FAIL: " + gr + " от " + (gr + ok) : "OK: " + ok + " проверки");
process.exit(gr ? 1 : 0);
