#!/usr/bin/env node
// Помощникът на задачата „поръчка → Telegram → клиент“ (етап 4, 28.11.2026).
//
// Творческата част (текст, Suno, илюстрация, страница, писмо) я прави задачата
// на компютъра по инструкцията си. Тук е само механиката, която трябва да е
// еднаква всеки път: какво е ново в D1, ключалката, съобщенията в Telegram,
// качването в R2 и сигналът „готово за пращане“ към Worker-а.
//
//   node tools/odobrenie.mjs novi                 нови платени поръчки (JSON)
//   node tools/odobrenie.mjs chakashti            избрани / „наново“ / заседнали (JSON)
//   node tools/odobrenie.mjs zapochni PSN-…       ключалка: ред в odobrenia, status generira
//   node tools/odobrenie.mjs zapochni PSN-… --nanovo   същото за бутона „Наново“
//   node tools/odobrenie.mjs zapochni PSN-… --belezhka има нови бележки от Telegram: заключва и ги печата
//   node tools/odobrenie.mjs opit PSN-…           преди всяко ново генериране в Suno (брояч и таван)
//   node tools/odobrenie.mjs zapazi PSN-… 1|2 "<заглавие>"   тази версия остава, ще има още песен
//   node tools/odobrenie.mjs izberi PSN-… 0|1|2   изборът е дошъл с бележка (0 = само запазените)
//   node tools/odobrenie.mjs varni PSN-…          отключва без промяна
//   node tools/odobrenie.mjs snimki PSN-… <папка> снимките на клиента от R2 (до 30)
//   node tools/odobrenie.mjs tg1 PSN-… <данни.json>   съобщение №1: текст, илюстрация, бутони
//   node tools/odobrenie.mjs kachi PSN-… <данни.json> MP3 + писмо в R2, после /odobrenie/gotova
//   node tools/odobrenie.mjs rachna PSN-… "<причина>"   за ръчна обработка + бележка в Telegram
//   node tools/odobrenie.mjs zaseknata PSN-… "<грешка>" спира автомата за поръчката + бележка
//   node tools/odobrenie.mjs belezhka "<текст>"    свободно съобщение до Мирослав (nota)
//   node tools/odobrenie.mjs napomni [файл.json]   напомня за платени, но непратени поръчки (стражът; 10.12.2026)
//   node tools/odobrenie.mjs vrati-avtomat PSN-… [от ISO]  връща поръчка след прекъснато пускане на Claude (стражът)
//
// Видео към песента, план „песен + видео“ (10.12.2026; монтажът е в tools/video.mjs):
//   node tools/odobrenie.mjs video-plan PSN-… <video.json>   проверява плана и таваните → video_render
//   node tools/odobrenie.mjs video-spisak                    чакащите рендер (за стража)
//   node tools/odobrenie.mjs video-napravi PSN-… [video.json]  листове + рендер + в Telegram (стражът, без Claude)
//   node tools/odobrenie.mjs video-prati PSN-… <video.json>  праща вече готовото видео (ако Telegram е паднал)
//   node tools/odobrenie.mjs zapochni PSN-… --video-ok       видеото е одобрено: заключва за страницата и писмото
//
// Демо за НЕПЛАТЕНА поръчка (07.12.2026; правилата са в tools/demo.mjs, таблица demota):
//   node tools/odobrenie.mjs neplateni            попълнени, но неплатени поръчки (JSON)
//   node tools/odobrenie.mjs demo-zapochni PSN-…  ключалка + проверка, че още не е платена
//   node tools/odobrenie.mjs demo-rezh <вход.mp3> <от s> <до s> <изход.mp3>   реже припева (12–30 s)
//   node tools/odobrenie.mjs demo-tg PSN-… <данни.json>   качва демото и писмото, праща „НЕПЛАТЕНА ПОРЪЧКА“ в Telegram
//   node tools/odobrenie.mjs demo-otkaz PSN-… "<причина>" без демо за тази поръчка (напомнянето си върви)
// От Telegram (09.12.2026): neplateni връща и поръчките, за които Мирослав е писал (iskano / belezhka);
// demo-zapochni ги заключва и печата бележките.
//   node tools/odobrenie.mjs demo-zapochni PSN-… --nanovo   чакащо демо наново без бележка (Мирослав го е поискал
//                                                 в чата; 16.12.2026). Само от „чака Прати“; старите бутони спират.
//   node tools/odobrenie.mjs demo-varni PSN-…     отключва без промяна
//   node tools/odobrenie.mjs demo-padna PSN-… "<грешка>"  демото е готово, но demo-tg падна → бутон „Пробвай пак“
//   node tools/odobrenie.mjs demo-povtori-spisak  натиснатите „Пробвай пак“ (за стража)
//   node tools/odobrenie.mjs demo-povtori PSN-… <данни.json>   праща готовото демо наново (стражът, без Claude)
//
// Тайните се четат от файлове в профила и НЕ се печатат:
//   ~/.telegram-pesenta-bot   токенът на бота
//   ~/.telegram-pesenta-chat  chat id на Мирослав (само той получава)
//   ~/.pesenta-odobrenie-key  ключът за POST /odobrenie/gotova
// Репото е публично — нищо от тях не стои тук.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { prochetiSpec, napraviVideo, KREDITI_LIST } from "./video.mjs";
import { demoReshenie, vtoriOtkas, demoPismo, demoCena, demoNadpis, brifEmail, DEMO_MAX_CH, DEMO_DNI_NA_IMEIL, DEMO_MIN_SEK, DEMO_MAX_SEK, SLUG_RE } from "./demo.mjs";
import { IME_NA_EZIK, ezikNaPesenta, ezikOtVid, imaPrevod } from "../worker/src/ezici.js";
import { chuzhdaPesen } from "./izpyato.mjs";
import { langKod } from "../worker/src/ezik-html.js";

const WORKER_DIR = path.resolve(import.meta.dirname, "../worker");
const BASE = "https://pesenta-nap.pesenta-nap.workers.dev";
const ORDER_RE = /^PSN-[0-9]{6}-[0-9]{4}$/;
const FAIL_RE = /^[a-z0-9-]{1,80}\.mp3$/;
// Колко минути след плащането да не се пипа поръчката — снимките идват
// на групи по 5 и последната може да е на път.
const MIN_VAZRAST = 15;
// Колко минути след гласова/текстова бележка в Telegram да не тръгва новото генериране —
// време Мирослав да поправи грешно чуто (ботът му връща какво е разбрал).
const BELEZHKA_CHAKANE_MIN = 2;
// Таван на генериранията в Suno за една поръчка (всяко е по 20 кредита). Беше 3 до 07.12.2026.
const MAX_OPITI = 5;
// Тавани за видеото: версии, пратени за преглед (рендерът е безплатен, но е ~10 мин),
// и платени листове в KIE за една поръчка (по 24 кредита; първите две са обичайните).
const MAX_VIDEO_VERSII = 5;
const MAX_VIDEO_LISTOVE = 4;
// Артикулът на плана „песен + видео“ (VIDEO_ART_NAME в wrangler.toml). Добавката след
// песента („Персонализирано видео към песен…“) остава ръчна.
const PLAN_S_VIDEO = /с персонализирано видео/i;

function tayna(ime) {
  const f = path.join(os.homedir(), ime);
  if (!fs.existsSync(f)) throw new Error("липсва файлът ~/" + ime);
  return fs.readFileSync(f, "utf8").trim();
}

function nameriWrangler() {
  const kand = [
    process.env.WRANGLER_JS,
    path.join(WORKER_DIR, "node_modules/wrangler/bin/wrangler.js"),
    path.resolve(WORKER_DIR, "../../tablo-pesenta/node_modules/wrangler/bin/wrangler.js")
  ].filter(Boolean);
  for (const k of kand) if (fs.existsSync(k)) return k;
  throw new Error("не намирам wrangler.js (задай WRANGLER_JS)");
}
const WRANGLER = nameriWrangler();

// Без шел: SQL с кавички и кирилица минава като един аргумент, непокътнат.
function wr(args) {
  return execFileSync(process.execPath, [WRANGLER, ...args], {
    cwd: WORKER_DIR, encoding: "utf8", maxBuffer: 64 << 20,
    stdio: ["ignore", "pipe", "pipe"]
  });
}

function sql(q) {
  const out = wr(["d1", "execute", "pesenta-nap", "--remote", "--json", "--command", q]);
  const i = out.search(/^\[/m);
  if (i < 0) throw new Error("D1 не върна JSON: " + out.slice(0, 300));
  const j = JSON.parse(out.slice(i));
  return j[j.length - 1].results || [];
}

const lit = (v) => v === null || v === undefined ? "NULL"
  : typeof v === "number" ? String(v)
  : "'" + String(v).replace(/'/g, "''") + "'";
const sega = () => new Date().toISOString();

function proveriNomer(n) {
  if (!ORDER_RE.test(n || "")) throw new Error("невалиден номер: " + n);
  return n;
}

/* ---------------- Telegram ---------------- */

/* Повторни опити при изпусната връзка (09.12.2026): Wi-Fi-то понякога не се свързва за 10 s
   и едно такова прекъсване хвърляше цялото демо. „fetch failed“ (TypeError) значи, че връзката
   не е станала — заявката не е стигнала, повторението е безопасно. Изтекло време (TimeoutError)
   се повтаря само при iTimeout=true, тоест при четене: изпратено съобщение може вече да е прието. */
async function sOpiti(fn, { opiti = 3, iTimeout = false } = {}) {
  for (let i = 1; ; i++) {
    try { return await fn(); }
    catch (e) {
      const mrezhova = (e instanceof TypeError && /fetch failed/i.test(e.message)) || (iTimeout && e && e.name === "TimeoutError");
      if (!mrezhova || i >= opiti) throw e;
      console.error("мрежата засече (" + ((e.cause && e.cause.code) || e.name) + "), опит " + (i + 1) + " от " + opiti);
      await new Promise((r) => setTimeout(r, 3000 * i));
    }
  }
}

async function tg(metod, telo) {
  const url = "https://api.telegram.org/bot" + tayna(".telegram-pesenta-bot") + "/" + metod;
  const opc = telo instanceof FormData
    ? { method: "POST", body: telo }
    : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(telo) };
  const r = await sOpiti(() => fetch(url, { ...opc, signal: AbortSignal.timeout(60000) }));
  const j = await r.json().catch(() => ({}));
  if (!j.ok) throw new Error("Telegram " + metod + ": " + (j.description || r.status));
  return j.result;
}

const chat = () => tayna(".telegram-pesenta-chat");

// Telegram реже на 4096 знака; режем по празен ред, после по ред.
function nareji(t, max = 3900) {
  const parcheta = [];
  let ost = t;
  while (ost.length > max) {
    let i = ost.lastIndexOf("\n\n", max);
    if (i < max / 2) i = ost.lastIndexOf("\n", max);
    if (i < max / 2) i = max;
    parcheta.push(ost.slice(0, i));
    ost = ost.slice(i).replace(/^\n+/, "");
  }
  if (ost) parcheta.push(ost);
  return parcheta;
}

async function pratiTekst(text, reply) {
  let posledno = null;
  for (const p of nareji(text)) {
    posledno = await tg("sendMessage", {
      chat_id: chat(), text: p, link_preview_options: { is_disabled: true },
      ...(reply ? { reply_parameters: { message_id: reply, allow_sending_without_reply: true } } : {})
    });
  }
  return posledno;
}

/* ---------------- команди ---------------- */

async function novi() {
  // Една продажба на ред; добавката за видео е втори ред със същия номер —
  // затова GROUP BY и всички артикули в едно поле.
  const redove = sql(`
    SELECT s.order_no, MIN(s.created_at) AS created_at,
           MAX(s.customer_name) AS customer_name, MAX(s.customer_email) AS customer_email,
           GROUP_CONCAT(s.art_name, ' + ') AS artikuli, SUM(s.total_eur_c) AS total_eur_c,
           b.vid, b.povod, b.stilove, b.ezik, b.razkaz, b.poleta
    FROM sales s LEFT JOIN briefs b ON b.order_no = s.order_no
    WHERE s.delivered_at IS NULL
      AND NOT EXISTS (SELECT 1 FROM refunds r WHERE r.order_no = s.order_no)
      AND NOT EXISTS (SELECT 1 FROM odobrenia o WHERE o.order_no = s.order_no)
    GROUP BY s.order_no
    ORDER BY MIN(s.created_at)`);
  // Платена поръчка, за която вече е правено демо: песента я има в Suno, не се генерира втори път.
  const demota = {};
  if (redove.length) {
    try {
      for (const d of sql(`SELECT order_no, status, zaglavie, tekst, suno_v1, suno_v2, izbrana FROM demota
          WHERE suno_v1 IS NOT NULL AND order_no IN (${redove.map((r) => lit(r.order_no)).join(",")})`)) demota[d.order_no] = d;
    } catch { /* база без demota */ }
  }
  const t = Date.now();
  const izhod = redove.map((r) => {
    const minuti = Math.round((t - Date.parse(r.created_at)) / 60000);
    let poleta = null;
    try { poleta = r.poleta ? JSON.parse(r.poleta) : null; } catch { poleta = null; }
    // Кое не е за автомата в първата версия (решение 28.11.2026).
    const prichini = [];
    if (!ORDER_RE.test(r.order_no)) prichini.push("не е поръчка за песен (" + r.order_no + ")");
    const sVideo = PLAN_S_VIDEO.test(r.artikuli || "");
    if (/видео/i.test(r.artikuli || "") && !sVideo) prichini.push("с видео добавка");
    if (/ваучер/i.test(r.artikuli || "")) prichini.push("ваучер");
    // Руски и гръцки минават през автомата (17.12.2026); друг или смесен език остава ръчен.
    const ep = ezikNaPesenta(r.ezik), ek = ezikOtVid(r.vid);
    if (ep === null) prichini.push("език: " + r.ezik);
    if (sVideo && ep !== null && ep !== "bg") prichini.push("видео към песен на " + IME_NA_EZIK[ep]);
    if (/\(EN\)/.test(r.vid || "")) prichini.push("поръчка от английския сайт");
    if (!r.razkaz && minuti >= 120) prichini.push("няма бриф 2 часа след плащането");
    const chakay = minuti < MIN_VAZRAST || (!r.razkaz && minuti < 120);
    return {
      order_no: r.order_no, minuti, customer_name: r.customer_name,
      artikuli: r.artikuli, total_eur: (r.total_eur_c || 0) / 100,
      vid: r.vid, povod: r.povod, stilove: r.stilove, ezik: r.ezik, razkaz: r.razkaz,
      ezik_pesen: ep, ezik_klient: ek, // на ezik_klient са писмото и страницата
      poleta, // целият бриф (получател, качества, шеги, задължително, да се избягва…)
      reshenie: chakay ? "chakay" : prichini.length ? "rachna" : "avtomat",
      prichini,
      ...(sVideo ? { video: true } : {}),
      ...(demota[r.order_no] ? { demo: demota[r.order_no] } : {})
    };
  });
  console.log(JSON.stringify(izhod, null, 1));
}

// Бележките на Мирослав от Telegram: „[<време ISO>|опит N|<състояние>] текст“ на ред.
// Нови са тези с време след belezhka_vidyana_at. Старите редове „[опит N] …“ (преди
// 07.12.2026) нямат време и не се броят за нови.
const RED_S_VREME = /^\[(\d{4}-\d\d-\d\dT[\d:.]+Z)\|опит (\d+)\|([a-z_]+)\] (.*)$/;
function noviBelezhki(belezhka, vidyana) {
  return String(belezhka || "").split("\n").map((l) => RED_S_VREME.exec(l)).filter(Boolean)
    .filter((m) => m[1] > (vidyana || ""))
    .map((m) => ({ koga: m[1], opit: Number(m[2]), pri_status: m[3], tekst: m[4] }));
}
const zapazeniOt = (r) => { try { return r && r.zapazeni ? JSON.parse(r.zapazeni) : []; } catch { return []; } };
// При тези състояния автоматът не пипа поръчката, дори да има нова бележка.
const NE_PIPAY = ["generira", "prashta", "izpratena", "rachna"];
const eSVideo = (n) => sql(`SELECT art_name FROM sales WHERE order_no=${lit(n)}`).some((x) => PLAN_S_VIDEO.test(x.art_name || ""));

async function chakashti() {
  const redove = sql(`SELECT order_no, status, predi_status, izbrana, zapazeni, suno_v1, suno_v2, tekst, kie_task,
      opiti, tg_msg1, tg_msg2, page_url, updated_at, greshka, belezhka, belezhka_at, belezhka_vidyana_at
    FROM odobrenia
    WHERE status IN ('izbrana','nanovo','generira','video_ok')
       OR (belezhka_at IS NOT NULL AND belezhka_at > COALESCE(belezhka_vidyana_at, ''))
    ORDER BY updated_at`);
  const t = Date.now();
  const izhod = [];
  for (const r of redove) {
    const novi = noviBelezhki(r.belezhka, r.belezhka_vidyana_at);
    // Бележка по-нова от 2 минути още може да бъде допълнена или поправена — изчакваме.
    const pryasna = r.belezhka_at && t - Date.parse(r.belezhka_at) < BELEZHKA_CHAKANE_MIN * 60e3;
    let deystvie = null;
    if (r.status === "generira") {
      if (t - Date.parse(r.updated_at) > 2 * 3600e3) deystvie = "zasednala";
    } else if (NE_PIPAY.includes(r.status)) {
      deystvie = null;
    } else if (novi.length) {
      deystvie = pryasna ? null : "belezhka";     // бележката е преди всичко друго
    } else if (r.status === "izbrana") deystvie = "podgotvi";
    else if (r.status === "nanovo") deystvie = pryasna ? null : "nanovo";
    // video_render не е тук нарочно: него го изпълнява стражът без Claude (video-spisak).
    else if (r.status === "video_ok") deystvie = "dovarshi_video";
    if (!deystvie) continue;
    izhod.push({ ...r, zapazeni: zapazeniOt(r), belezhki_novi: novi, deystvie, ...(eSVideo(r.order_no) ? { video: true } : {}) });
  }
  console.log(JSON.stringify(izhod, null, 1));
}

// zapochni PSN              нова поръчка (ред в odobrenia)
// zapochni PSN --nanovo     след бутона „Наново“
// zapochni PSN --belezhka   има нови бележки: заключва от каквото и да е състояние, помни
//                           предишното в predi_status и ПЕЧАТА бележките, които поема.
// Броячът opiti вече не се пипа тук, а в „opit“ — точно преди ново генериране в Suno.
async function zapochni(n, rezhim) {
  proveriNomer(n);
  const t = sega();
  let poeti = [], predi = null;
  if (rezhim === "--video-ok") {
    sql(`UPDATE odobrenia SET status='generira', predi_status='video_ok', greshka=NULL, updated_at=${lit(t)}
         WHERE order_no=${lit(n)} AND status='video_ok'`);
  } else if (rezhim === "--nanovo") {
    sql(`UPDATE odobrenia SET status='generira', predi_status='nanovo', greshka=NULL, updated_at=${lit(t)}
         WHERE order_no=${lit(n)} AND status='nanovo'`);
  } else if (rezhim === "--belezhka") {
    const o = sql(`SELECT status, belezhka, belezhka_at, belezhka_vidyana_at FROM odobrenia WHERE order_no=${lit(n)}`)[0];
    if (!o) throw new Error("няма ред в odobrenia");
    poeti = noviBelezhki(o.belezhka, o.belezhka_vidyana_at);
    if (!poeti.length) throw new Error("няма нови бележки");
    predi = o.status;
    // belezhka_at в условието: ако в този миг дойде още една бележка, тя остава нова за следващото пускане.
    sql(`UPDATE odobrenia SET status='generira', predi_status=status, belezhka_vidyana_at=${lit(o.belezhka_at)},
           greshka=NULL, updated_at=${lit(t)}
         WHERE order_no=${lit(n)} AND status NOT IN (${NE_PIPAY.map(lit).join(",")}) AND belezhka_at=${lit(o.belezhka_at)}`);
  } else {
    // PRIMARY KEY е ключалката: втори опит за същата поръчка гърми тук.
    sql(`INSERT OR IGNORE INTO odobrenia (order_no, status, created_at, updated_at)
         VALUES (${lit(n)}, 'generira', ${lit(t)}, ${lit(t)})`);
  }
  const r = sql(`SELECT status, updated_at, opiti, izbrana, zapazeni FROM odobrenia WHERE order_no=${lit(n)}`)[0];
  const moy = r && r.status === "generira" && r.updated_at === t;
  console.log(JSON.stringify({
    ok: moy, status: r && r.status,
    ...(rezhim === "--belezhka" && moy ? { predi_status: predi, opiti: r.opiti, izbrana: r.izbrana, zapazeni: zapazeniOt(r), belezhki: poeti } : {})
  }, null, 1));
  if (!moy) process.exit(3);
}

function zakliuchena(n) {
  const o = sql(`SELECT status, predi_status, opiti, izbrana, zapazeni, suno_v1, suno_v2 FROM odobrenia WHERE order_no=${lit(n)}`)[0];
  if (!o || o.status !== "generira") throw new Error("поръчката не е заключена (status " + (o && o.status) + ") — първо zapochni");
  return o;
}

// opit PSN — вика се точно преди ВСЯКО ново генериране в Suno след първото. Вдига брояча
// и пази тавана. Код 5 = таванът е стигнат, не генерирай.
async function opit(n) {
  proveriNomer(n);
  const o = zakliuchena(n);
  if (o.opiti >= MAX_OPITI) {
    console.log(JSON.stringify({ ok: false, opiti: o.opiti, tavan: MAX_OPITI }));
    process.exit(5);
  }
  sql(`UPDATE odobrenia SET opiti=opiti+1 WHERE order_no=${lit(n)} AND status='generira'`);
  console.log(JSON.stringify({ ok: true, opiti: o.opiti + 1, tavan: MAX_OPITI }));
}

// Песен от Suno (suno.com/song/<id>) или от KIE (id "kie:<audio_id>", файлът е в tempfile.aiquickdraw.com,
// живее 14 дни) — демата се правят в KIE от 11.12.2026, при липса на кредити там — в Suno.
const pesenUrlOk = (u) => /^https:\/\/suno\.com\/song\/[\w-]+/.test(u || "") ||
  /^https:\/\/(tempfile\.aiquickdraw\.com\/r|audiostream\.kie\.ai\/stream)\/[\w-]+\.mp3$/.test(u || "");
const pesenUrlOtId = (id) => /^kie:/.test(id) ? "https://tempfile.aiquickdraw.com/r/" + id.slice(4) + ".mp3" : "https://suno.com/song/" + id;

// zapazi PSN 1|2 "<заглавие>" — Мирослав иска тази версия ДА ОСТАНЕ и да има още песен към
// същата поръчка. Записва я в zapazeni; следващото tg1 сменя suno_v1/v2 с новите версии.
async function zapazi(n, versia, zaglavie) {
  proveriNomer(n);
  const v = Number(versia);
  if (v !== 1 && v !== 2) throw new Error("версията е 1 или 2");
  const o = zakliuchena(n);
  const id = v === 1 ? o.suno_v1 : o.suno_v2;
  if (!id) throw new Error("няма suno_v" + v);
  const sp = zapazeniOt(o);
  if (!sp.some((z) => z.id === id)) sp.push({ id, url: pesenUrlOtId(id), opit: o.opiti, versia: v, zaglavie: zaglavie || "" });
  sql(`UPDATE odobrenia SET zapazeni=${lit(JSON.stringify(sp))} WHERE order_no=${lit(n)} AND status='generira'`);
  console.log(JSON.stringify({ ok: true, zapazeni: sp }, null, 1));
}

// izberi PSN 0|1|2 — само когато Мирослав го е казал с бележка („взимам версия 2“,
// „прати само запазената“). 0 = нито една от текущите две, само запазените.
async function izberi(n, versia) {
  proveriNomer(n);
  const v = Number(versia);
  if (![0, 1, 2].includes(v)) throw new Error("версията е 0, 1 или 2");
  const o = zakliuchena(n);
  if (v === 0 && !zapazeniOt(o).length) throw new Error("няма запазени версии — 0 не може");
  const t = sega();
  sql(`UPDATE odobrenia SET status='izbrana', izbrana=${v}, izbrano_at=${lit(t)}, updated_at=${lit(t)}
       WHERE order_no=${lit(n)} AND status='generira'`);
  console.log(JSON.stringify({ ok: true, izbrana: v, zapazeni: zapazeniOt(o) }));
}

// varni PSN — отключва без промяна: връща състоянието отпреди zapochni --belezhka
// (напр. бележката е била само отговор на въпрос и вече е записана във файловете).
async function varni(n) {
  proveriNomer(n);
  const o = zakliuchena(n);
  const kam = o.predi_status && !NE_PIPAY.includes(o.predi_status) ? o.predi_status : "zaseknata";
  sql(`UPDATE odobrenia SET status=${lit(kam)}, updated_at=${lit(sega())} WHERE order_no=${lit(n)} AND status='generira'`);
  console.log(JSON.stringify({ ok: true, status: kam }));
}

async function snimki(n, papka) {
  proveriNomer(n);
  fs.mkdirSync(papka, { recursive: true });
  const svaleni = [];
  // R2 от командния ред няма „list“; имената са поредни (snimki.js), до 30.
  for (let i = 1; i <= 30; i++) {
    const ime = "snimka-" + n + "-" + i + ".jpg";
    const cel = path.join(papka, ime);
    try {
      wr(["r2", "object", "get", "pesenta-snimki/" + n + "/" + ime, "--remote", "--jurisdiction", "eu", "--file", cel]);
      if (fs.existsSync(cel) && fs.statSync(cel).size > 0) svaleni.push(cel);
      else break;
    } catch {
      break; // първият липсващ номер = край
    }
  }
  console.log(JSON.stringify({ broy: svaleni.length, failove: svaleni }, null, 1));
}

/* Езиците на поръчката — винаги от брифа, не от файла на автомата. Песен на руски или гръцки
   не стига до Мирослав без български превод и без проверка на изпятото (izpyato.mjs). */
function eziciNa(n) {
  const b = sql(`SELECT vid, ezik FROM briefs WHERE order_no=${lit(n)} LIMIT 1`)[0] || {};
  return { pesen: ezikNaPesenta(b.ezik), klient: ezikOtVid(b.vid) };
}
// данни.json за tg1 (за песен на руски/гръцки още "prevod" и "proverka_izpyato": [v1.json, v2.json]):
// { "zaglavie": "…", "opisanie": "1–2 изречения за песента", "ilyustracia": "D:/KIE/….png",
//   "suno": [{ "id": "…", "url": "https://suno.com/song/…", "trae": "3:41" }, {…}],
//   "tekst": "текстът за клиента", "kie_task": "…", "kie_prompt": "…",
//   "krediti_suno": 20, "krediti_kie": 18, "belezhki": "по желание: какво от брифа е пропуснато и защо" }
async function tg1(n, fail) {
  proveriNomer(n);
  const d = JSON.parse(fs.readFileSync(fail, "utf8"));
  if (!Array.isArray(d.suno) || d.suno.length < 2) throw new Error("трябват две версии в suno[]");
  for (const s of d.suno) if (!pesenUrlOk(s.url)) throw new Error("лош song_url: " + s.url);
  if (!fs.existsSync(d.ilyustracia || "")) throw new Error("няма файл с илюстрацията: " + d.ilyustracia);
  const o = sql(`SELECT status, opiti, zapazeni FROM odobrenia WHERE order_no=${lit(n)}`)[0];
  if (!o || o.status !== "generira") throw new Error("поръчката не е в generira (status " + (o && o.status) + ")");
  const s = sql(`SELECT MAX(customer_name) AS ime, GROUP_CONCAT(art_name, ' + ') AS art, SUM(total_eur_c) AS c
                 FROM sales WHERE order_no=${lit(n)}`)[0] || {};

  // 1) Текстът и промптът — отделно, защото надписът под снимка е до 1024 знака.
  const ez = eziciNa(n);
  const chast1 = "📝 " + n + " — „" + d.zaglavie + "“\n\n" + d.tekst.trim() + chuzhdaPesen(ez.pesen, d) +
    "\n\n— — —\n🎨 Илюстрация: nano-banana-pro, 2K (KIE, " + d.krediti_kie + " кр.)\nПромпт:\n" + d.kie_prompt.trim() +
    (d.belezhki ? "\n\n📌 " + d.belezhki.trim() : "");
  const m0 = await pratiTekst(chast1);

  // 2) Илюстрацията с бутоните — последна, за да са бутоните най-долу в чата.
  const nadpis = ("🎵 " + n + (o.opiti > 1 ? " · опит " + o.opiti : "") + "\n" +
    (s.ime || "") + " · " + ((s.c || 0) / 100).toFixed(2).replace(".", ",") + " €\n" +
    "„" + d.zaglavie + "“ — " + (d.opisanie || "") + "\n" +
    "Версия 1: " + (d.suno[0].trae || "?") + " · Версия 2: " + (d.suno[1].trae || "?") +
    (imaPrevod(ez.pesen) ? "\n🌍 Песента е на " + IME_NA_EZIK[ez.pesen] + ", писмото ще е на " + IME_NA_EZIK[ez.klient] : "") +
    "\nSuno: " + d.krediti_suno + " кр. · сваляне след избора: 1 кр." +
    (zapazeniOt(o).length ? "\nЗапазени от преди: " + zapazeniOt(o).map((z) => "„" + (z.zaglavie || "версия " + z.versia) + "“").join(", ") + " — тръгват заедно с избраната." : "") +
    "\nБележка: отговори с текст или гласово, колкото пъти трябва.").slice(0, 1020);
  const bytes = fs.readFileSync(d.ilyustracia);
  const fd = new FormData();
  fd.append("chat_id", chat());
  fd.append("caption", nadpis);
  fd.append("reply_parameters", JSON.stringify({ message_id: m0.message_id, allow_sending_without_reply: true }));
  fd.append("reply_markup", JSON.stringify({ inline_keyboard: [
    [{ text: "▶ Слушай 1", url: d.suno[0].url }, { text: "▶ Слушай 2", url: d.suno[1].url }],
    [{ text: "✓ Версия 1", callback_data: "v1:" + n }, { text: "✓ Версия 2", callback_data: "v2:" + n }],
    [{ text: "↻ Наново", callback_data: "nanovo:" + n }, { text: "✕ Отказ", callback_data: "otkaz:" + n }]
  ] }));
  // Над 10 MB Telegram не приема снимка — тогава като документ.
  const kato = bytes.length > 9.5e6 ? "document" : "photo";
  fd.append(kato, new Blob([bytes]), path.basename(d.ilyustracia));
  const m1 = await tg(kato === "photo" ? "sendPhoto" : "sendDocument", fd);

  sql(`UPDATE odobrenia SET status='chaka_izbor', suno_v1=${lit(d.suno[0].id)}, suno_v2=${lit(d.suno[1].id)},
       tekst=${lit(d.tekst)}, kie_task=${lit(d.kie_task)}, kie_prompt=${lit(d.kie_prompt)},
       izbrana=NULL, tg_msg1=${m1.message_id}, krediti_suno=COALESCE(krediti_suno,0)+${Number(d.krediti_suno) || 0},
       krediti_kie=COALESCE(krediti_kie,0)+${Number(d.krediti_kie) || 0}, greshka=NULL, updated_at=${lit(sega())}
       WHERE order_no=${lit(n)} AND status='generira'`);
  console.log(JSON.stringify({ ok: true, tg_msg1: m1.message_id }));
}

// данни.json за kachi:
// { "tema": "Песента за … е готова", "toName": "Иван", "html": "…/pismo.html", "text": "…/pismo.txt" (по желание),
//   "page_url": "https://pesenta.bg/pesni/<slug>.html", "mp3": ["…/assets/audio/<slug>.mp3"] }
// Получателят НЕ се подава: взима се от продажбата (Worker-ът проверява същото).
async function kachi(n, fail) {
  proveriNomer(n);
  const d = JSON.parse(fs.readFileSync(fail, "utf8"));
  const o = sql(`SELECT status FROM odobrenia WHERE order_no=${lit(n)}`)[0];
  if (!o || !["izbrana", "spryana", "greshka", "generira"].includes(o.status)) throw new Error("status " + (o && o.status) + " не е за качване");
  let s = sql(`SELECT customer_email FROM sales WHERE order_no=${lit(n)} AND customer_email IS NOT NULL LIMIT 1`)[0];
  // Пробните номера PSN-991231-* нямат продажба; Worker-ът ги пуска само до NOTIFY_EMAILS.
  if (!s && /^PSN-991231-/.test(n) && process.env.PROBA_TO) s = { customer_email: process.env.PROBA_TO };
  if (!s) throw new Error("няма имейл в продажбата");
  if (!/^https:\/\/pesenta\.bg\/pesni\/[a-z0-9-]+\.html$/.test(d.page_url || "")) throw new Error("лош page_url");
  const mp3 = [];
  for (const f of d.mp3 || []) {
    const ime = path.basename(f);
    if (!FAIL_RE.test(ime)) throw new Error("име на MP3 извън [a-z0-9-].mp3: " + ime);
    if (!fs.existsSync(f)) throw new Error("няма файл " + f);
    wr(["r2", "object", "put", "pesenta-pesni/" + n + "/" + ime, "--file", f, "--content-type", "audio/mpeg", "--remote", "--jurisdiction", "eu"]);
    mp3.push({ key: n + "/" + ime, name: ime });
  }
  if (!mp3.length) throw new Error("няма MP3");
  // Клиент от /ru/ или /el/: писмото трябва да е на неговия език (tools/pismo-ezik.mjs).
  const klient = eziciNa(n).klient;
  if (imaPrevod(klient) && !fs.readFileSync(d.html, "utf8").includes('<html lang="' + langKod(klient) + '"')) {
    throw new Error("клиентът е поръчал на " + IME_NA_EZIK[klient] + ", а писмото не е на " + IME_NA_EZIK[klient] + " (tools/pismo-ezik.mjs)");
  }
  const pismo = {
    ...(imaPrevod(klient) ? { ezik: klient } : {}),
    to: s.customer_email, toName: d.toName || "", subject: d.tema,
    html: fs.readFileSync(d.html, "utf8"),
    ...(d.text ? { text: fs.readFileSync(d.text, "utf8") } : {}),
    page_url: d.page_url, mp3
  };
  const tmp = path.join(os.tmpdir(), "pismo-" + n + ".json");
  fs.writeFileSync(tmp, JSON.stringify(pismo));
  try {
    wr(["r2", "object", "put", "pesenta-pesni/" + n + "/pismo.json", "--file", tmp, "--content-type", "application/json", "--remote", "--jurisdiction", "eu"]);
  } finally { fs.rmSync(tmp, { force: true }); }
  sql(`UPDATE odobrenia SET mp3_r2=${lit(mp3.map((m) => m.key).join(","))}, page_url=${lit(d.page_url)}, updated_at=${lit(sega())}
       WHERE order_no=${lit(n)}`);
  const r = await fetch(BASE + "/odobrenie/gotova", {
    method: "POST",
    headers: { authorization: "Bearer " + tayna(".pesenta-odobrenie-key"), "content-type": "application/json" },
    body: JSON.stringify({ order_no: n }), signal: AbortSignal.timeout(60000)
  });
  const j = await r.json().catch(() => ({}));
  console.log(JSON.stringify({ http: r.status, ...j }));
  if (!r.ok) process.exit(4);
}

async function rachna(n, prichina) {
  proveriNomer(n);
  const t = sega();
  sql(`INSERT OR IGNORE INTO odobrenia (order_no, status, greshka, created_at, updated_at)
       VALUES (${lit(n)}, 'rachna', ${lit(prichina)}, ${lit(t)}, ${lit(t)})`);
  const s = sql(`SELECT MAX(customer_name) AS ime, GROUP_CONCAT(art_name, ' + ') AS art, SUM(total_eur_c) AS c
                 FROM sales WHERE order_no=${lit(n)}`)[0] || {};
  await pratiTekst("✋ Ръчна поръчка " + n + "\n" + (s.ime || "") + " · " + ((s.c || 0) / 100).toFixed(2).replace(".", ",") +
    " €\n" + (s.art || "") + "\n\nЗащо не е през автомата: " + prichina);
  console.log(JSON.stringify({ ok: true }));
}

async function zaseknata(n, greshka) {
  proveriNomer(n);
  sql(`UPDATE odobrenia SET status='zaseknata', greshka=${lit(greshka)}, updated_at=${lit(sega())} WHERE order_no=${lit(n)}`);
  await pratiTekst("⚠ " + n + " спря: " + greshka + "\nОтговори на това съобщение с текст или гласово и продължавам.");
  console.log(JSON.stringify({ ok: true }));
}

/* ---------------- демо за неплатена поръчка ---------------- */

const PROBA_RE = /^PSN-991231-[0-9]{4}$/;
const brifOt = (r) => { let p = {}; try { p = r.poleta ? JSON.parse(r.poleta) || {} : {}; } catch { p = {}; } return { ...r, poleta: p }; };

// Платена ли е вече: по номер, с ваучер или с друга поръчка от същия имейл след брифа.
function platenaVeche(n, email, otIso) {
  if (sql(`SELECT 1 AS x FROM sales WHERE order_no=${lit(n)} LIMIT 1`).length) return "поръчката вече е платена";
  if (sql(`SELECT 1 AS x FROM vaucheri WHERE izpolzvan_order=${lit(n)} LIMIT 1`).length) return "поръчката е осребрена с ваучер";
  if (email && otIso && sql(`SELECT 1 AS x FROM sales WHERE lower(customer_email)=${lit(email)} AND created_at>=${lit(otIso)} LIMIT 1`).length) return "клиентът вече е платил с друга поръчка";
  return "";
}

// Какво още трябва да се знае от базата за един бриф (скъпите въпроси — само за кандидатите).
function demoKontekst(r) {
  const email = brifEmail(r.poleta);
  const predi = new Date(Date.now() - DEMO_DNI_NA_IMEIL * 86400e3).toISOString();
  const dnes = new Date().toISOString().slice(0, 10);
  return {
    platilDrug: !!(email && sql(`SELECT 1 AS x FROM sales WHERE lower(customer_email)=${lit(email)} AND created_at>=${lit(r.created_at)} LIMIT 1`).length),
    demoNaImeil: !!email && !vtoriOtkas(r, sql(`SELECT b.razkaz FROM demota d LEFT JOIN briefs b ON b.order_no=d.order_no WHERE lower(d.email)=${lit(email)}
        AND d.order_no<>${lit(r.order_no)} AND d.created_at>=${lit(predi)} AND d.status NOT IN ('propusnato','platena')`).map((x) => x.razkaz)),
    dnes: (sql(`SELECT COUNT(*) AS n FROM demota WHERE created_at>=${lit(dnes)} AND order_no<>${lit(r.order_no)} AND status<>'propusnato'`)[0] || {}).n || 0
  };
}

function brifRed(n) {
  const r = sql(`SELECT order_no, created_at, vid, povod, stilove, ezik, razkaz, poleta FROM briefs WHERE order_no=${lit(n)} LIMIT 1`)[0];
  return r ? brifOt(r) : null;
}

async function neplateni() {
  const ot = new Date(Date.now() - (DEMO_MAX_CH + 1) * 3600e3).toISOString();
  let redove;
  try {
    redove = sql(`SELECT b.order_no, b.created_at, b.vid, b.povod, b.stilove, b.ezik, b.razkaz, b.poleta
      FROM briefs b
      WHERE b.created_at >= ${lit(ot)}
        AND NOT EXISTS (SELECT 1 FROM sales s WHERE s.order_no = b.order_no)
        AND NOT EXISTS (SELECT 1 FROM vaucheri v WHERE v.izpolzvan_order = b.order_no)
        AND NOT EXISTS (SELECT 1 FROM demota d WHERE d.order_no = b.order_no)
        AND NOT EXISTS (SELECT 1 FROM odobrenia o WHERE o.order_no = b.order_no)
      ORDER BY b.created_at`);
  } catch (e) {
    // Таблицата demota още я няма в базата → демото не е включено. Тихо, за да не спира стража.
    if (/no such table/i.test(String(e.stdout || "") + String(e.stderr || "") + e.message)) { console.log("[]"); return; }
    throw e;
  }
  const t = Date.now();
  const izhod = redove.map(brifOt).map((r) => {
    let resh = demoReshenie(r, t, {});
    if (resh.reshenie === "demo") resh = demoReshenie(r, t, demoKontekst(r));
    return {
      order_no: r.order_no, minuti: resh.minuti, vid: r.vid, povod: r.povod, stilove: r.stilove, ezik: r.ezik,
      razkaz: r.razkaz, ezik_pesen: ezikNaPesenta(r.ezik), ezik_klient: ezikOtVid(r.vid), poleta: r.poleta, plan: r.poleta.plan || "pesen", reshenie: resh.reshenie, prichini: resh.prichini
    };
  });

  // Поръчки, за които Мирослав е писал в Telegram (09.12.2026):
  //   iskano → reshenie "demo" с iskano: true (правилата се гледат в demo-zapochni, който му
  //            казва, ако не става); демо, което чака „Прати“, с нова бележка → "belezhka".
  // Бележка по-нова от 2 минути още може да бъде поправена → "chakay".
  let pisani = [];
  try {
    pisani = sql(`SELECT d.order_no, d.status, d.belezhka, d.belezhka_at, d.belezhka_vidyana_at,
        d.zaglavie, d.tekst, d.suno_v1, d.suno_v2, d.izbrana, d.krediti_suno,
        b.created_at, b.vid, b.povod, b.stilove, b.ezik, b.razkaz, b.poleta
      FROM demota d LEFT JOIN briefs b ON b.order_no = d.order_no
      WHERE d.status = 'iskano'
         OR (d.status = 'chaka_odobrenie' AND d.belezhka_at IS NOT NULL AND d.belezhka_at > COALESCE(d.belezhka_vidyana_at, ''))
      ORDER BY d.belezhka_at`);
  } catch (e) {
    // Колоните за бележки още ги няма в базата → тази част не е включена.
    if (!/no such column/i.test(String(e.stdout || "") + String(e.stderr || "") + e.message)) throw e;
  }
  for (const d of pisani) {
    const r = brifOt(d);
    const novi = noviBelezhki(d.belezhka, d.belezhka_vidyana_at);
    const pryasna = d.belezhka_at && t - Date.parse(d.belezhka_at) < BELEZHKA_CHAKANE_MIN * 60e3;
    izhod.push({
      order_no: d.order_no, minuti: d.created_at ? Math.round((t - Date.parse(d.created_at)) / 60000) : null,
      vid: d.vid, povod: d.povod, stilove: d.stilove, ezik: d.ezik, razkaz: d.razkaz, ezik_pesen: ezikNaPesenta(d.ezik), ezik_klient: ezikOtVid(d.vid), poleta: r.poleta, plan: r.poleta.plan || "pesen",
      reshenie: pryasna ? "chakay" : d.status === "iskano" ? "demo" : "belezhka",
      prichini: [], iskano: d.status === "iskano", belezhki_novi: novi,
      ...(d.suno_v1 ? { pesen: { zaglavie: d.zaglavie, tekst: d.tekst, suno_v1: d.suno_v1, suno_v2: d.suno_v2, izbrana: d.izbrana, krediti_suno: d.krediti_suno } } : {})
    });
  }
  console.log(JSON.stringify(izhod, null, 1));
}

// demo-zapochni PSN — ключалка в demota. Код 3 = не е за демо (платена, заета, не минава правилата).
// За поръчка, за която Мирослав е писал в Telegram (ред iskano, или чакащо демо с нова бележка):
// заключва от това състояние, помни го в predi_status и ПЕЧАТА бележките, които поема, и
// песента, ако вече има такава (тогава не се генерира втори път без изрично искане).
// С --nanovo (16.12.2026) заключва и чакащо демо БЕЗ нова бележка — когато Мирослав е поискал
// новото демо в чата, а не с бележка в Telegram. Само от chaka_odobrenie; пратено, платено или
// пропуснато не се отваря. Назад: demo-varni го връща на „чака Прати“.
async function demoZapochni(n, flag) {
  proveriNomer(n);
  if (flag && flag !== "--nanovo") throw new Error("непознат флаг " + flag + " (има само --nanovo)");
  const nanovo = flag === "--nanovo";
  const t = sega();
  let post = null;
  try {
    post = sql(`SELECT status, belezhka, belezhka_at, belezhka_vidyana_at, zaglavie, tekst, suno_v1, suno_v2, izbrana, krediti_suno
                FROM demota WHERE order_no=${lit(n)}`)[0] || null;
  } catch (e) {
    if (!/no such column/i.test(String(e.stdout || "") + String(e.stderr || "") + e.message)) throw e;
  }
  const noviB = post ? noviBelezhki(post.belezhka, post.belezhka_vidyana_at) : [];
  if (nanovo && !(post && ["chaka_odobrenie", "iskano"].includes(post.status))) {
    console.log(JSON.stringify({ ok: false, prichina: "--nanovo е само за демо, което чака „Прати“ (status " + (post ? post.status : "няма ред") + ")" }));
    process.exit(3);
  }
  if (post && (post.status === "iskano" || (post.status === "chaka_odobrenie" && (noviB.length || nanovo)))) {
    const proba = PROBA_RE.test(n);
    const r = proba ? null : brifRed(n);
    if (!proba && !r) throw new Error("няма бриф с този номер");
    let email0 = proba ? String(process.env.PROBA_TO || "").trim().toLowerCase() : brifEmail(r.poleta);
    const plat = proba ? "" : platenaVeche(n, email0, r.created_at);
    if (plat) {
      sql(`UPDATE demota SET status='platena', greshka=${lit(plat)}, belezhka_vidyana_at=belezhka_at, updated_at=${lit(t)}
           WHERE order_no=${lit(n)} AND status=${lit(post.status)}`);
      await pratiTekst("💚 " + n + ": " + plat + ". Демо не правя — поръчката идва по реда на платените.");
      console.log(JSON.stringify({ ok: false, prichina: plat })); process.exit(3);
    }
    if (post.status === "iskano" && !proba) {
      const resh = demoReshenie(r, Date.now(), { ...demoKontekst(r), poIskane: true });
      if (resh.reshenie !== "demo") {
        const zashto = resh.prichini.join("; ");
        sql(`UPDATE demota SET status='propusnato', greshka=${lit("поискано, но не става: " + zashto)}, belezhka_vidyana_at=belezhka_at, updated_at=${lit(t)}
             WHERE order_no=${lit(n)} AND status='iskano'`);
        await pratiTekst("🟡 НЕПЛАТЕНА " + n + ": поиска демо, но не става — " + zashto + ".");
        console.log(JSON.stringify({ ok: false, reshenie: resh.reshenie, prichini: resh.prichini })); process.exit(3);
      }
      email0 = resh.email;
    }
    sql(`UPDATE demota SET status='generira', predi_status=${lit(post.status)}, email=COALESCE(${lit(email0 || null)}, email),
         belezhka_vidyana_at=belezhka_at, greshka=NULL, updated_at=${lit(t)}
         WHERE order_no=${lit(n)} AND status=${lit(post.status)}`);
    const o = sql(`SELECT status, updated_at FROM demota WHERE order_no=${lit(n)}`)[0];
    const moy = o && o.status === "generira" && o.updated_at === t;
    console.log(JSON.stringify({
      ok: moy, status: o && o.status, predi: post.status, belezhki: noviB,
      pesen: post.suno_v1 ? { zaglavie: post.zaglavie, tekst: post.tekst, suno_v1: post.suno_v1, suno_v2: post.suno_v2, izbrana: post.izbrana, krediti_suno: post.krediti_suno } : null
    }, null, 1));
    if (!moy) process.exit(3);
    return;
  }
  let email;
  if (PROBA_RE.test(n) && process.env.PROBA_TO) {
    email = process.env.PROBA_TO.trim().toLowerCase();
  } else {
    const r = brifRed(n);
    if (!r) throw new Error("няма бриф с този номер");
    const plat = platenaVeche(n, brifEmail(r.poleta), r.created_at);
    if (plat) { console.log(JSON.stringify({ ok: false, prichina: plat })); process.exit(3); }
    if (sql(`SELECT 1 AS x FROM odobrenia WHERE order_no=${lit(n)} LIMIT 1`).length) { console.log(JSON.stringify({ ok: false, prichina: "вече е във веригата на платените" })); process.exit(3); }
    const resh = demoReshenie(r, Date.now(), demoKontekst(r));
    if (resh.reshenie !== "demo") { console.log(JSON.stringify({ ok: false, reshenie: resh.reshenie, prichini: resh.prichini })); process.exit(3); }
    email = resh.email;
  }
  sql(`INSERT OR IGNORE INTO demota (order_no, status, email, created_at, updated_at)
       VALUES (${lit(n)}, 'generira', ${lit(email)}, ${lit(t)}, ${lit(t)})`);
  const o = sql(`SELECT status, updated_at FROM demota WHERE order_no=${lit(n)}`)[0];
  const moy = o && o.status === "generira" && o.updated_at === t;
  console.log(JSON.stringify({ ok: moy, status: o && o.status }));
  if (!moy) process.exit(3);
}

const ffDir = () => process.env.FFMPEG_DIR || "D:/Tools/ffmpeg/bin";
function ff(ime, args) {
  const exe = path.join(ffDir(), ime + (process.platform === "win32" ? ".exe" : ""));
  return execFileSync(fs.existsSync(exe) ? exe : ime, args, { encoding: "utf8", maxBuffer: 16 << 20, stdio: ["ignore", "pipe", "pipe"] });
}
const sekundi = (f) => Number(ff("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).trim());

// demo-rezh <вход.mp3> <от s> <до s> <изход.mp3> — припевът, с плавно начало и край, без метаданни.
async function demoRezh(vhod, ot, doS, izhod) {
  const a = Number(ot), b = Number(doS), dalzh = b - a;
  if (!fs.existsSync(vhod || "")) throw new Error("няма файл " + vhod);
  if (!(a >= 0) || !(dalzh >= DEMO_MIN_SEK && dalzh <= DEMO_MAX_SEK)) throw new Error("дължината е " + dalzh + " s — трябва да е между " + DEMO_MIN_SEK + " и " + DEMO_MAX_SEK);
  if (!izhod || path.resolve(izhod) === path.resolve(vhod)) throw new Error("изходът трябва да е друг файл");
  ff("ffmpeg", ["-y", "-v", "error", "-ss", String(a), "-t", String(dalzh), "-i", vhod,
    "-af", "afade=t=in:st=0:d=0.3,afade=t=out:st=" + (dalzh - 1.2).toFixed(2) + ":d=1.2",
    "-map_metadata", "-1", "-vn", "-c:a", "libmp3lame", "-b:a", "128k", izhod]);
  console.log(JSON.stringify({ ok: true, fail: izhod, sek: Number(sekundi(izhod).toFixed(1)), bajta: fs.statSync(izhod).size }));
}

function kasi() {
  const toml = fs.readFileSync(path.join(WORKER_DIR, "wrangler.toml"), "utf8");
  const v = (ime) => (new RegExp("^" + ime + '\\s*=\\s*"([^"]+)"', "m").exec(toml) || [])[1] || "";
  return { pesen: v("PAYMENT_LINK"), video: v("PAYMENT_LINK_VIDEO") };
}

function r2put(kliuch, fail, tip) {
  wr(["r2", "object", "put", "pesenta-pesni/" + kliuch, "--file", fail, "--content-type", tip, "--remote", "--jurisdiction", "eu"]);
}

// данни.json за demo-tg:
// { "zaglavie": "…", "slug": "ot-bryag-do-bryag", "ime": "Весела" (обръщението), "zaKogo": "Росен",
//   "tekst": "текстът на песента", "suno": [{ "id", "url", "trae" }, {…}], "izbrana": 1|2 (от коя версия е припевът),
//   "demo": "…/demo.mp3" (изрязаният припев), "krediti_suno": 21,
//   "tema": по желание, "molba": по желание — едно изречение, ако в брифа липсва нещо важно,
//   "belezhki": по желание — какво от брифа не е влязло,
//   за песен на руски/гръцки: "prevod" (на български) и "proverka_izpyato": ["…/izpyato-v1.json"] за избраната версия }
// Получателят НЕ се подава: взима се от брифа (Worker-ът проверява същото преди пращане).
async function demoTg(n, fail) {
  proveriNomer(n);
  const d = JSON.parse(fs.readFileSync(fail, "utf8"));
  const o = sql(`SELECT status, email FROM demota WHERE order_no=${lit(n)}`)[0];
  if (!o || o.status !== "generira") throw new Error("демото не е заключено (status " + (o && o.status) + ") — първо demo-zapochni");
  if (!Array.isArray(d.suno) || d.suno.length < 2) throw new Error("трябват две версии в suno[]");
  for (const s of d.suno) if (!pesenUrlOk(s.url)) throw new Error("лош song_url: " + s.url);
  const izbrana = Number(d.izbrana);
  if (izbrana !== 1 && izbrana !== 2) throw new Error("izbrana е 1 или 2");
  if (!SLUG_RE.test(d.slug || "")) throw new Error("slug извън [a-z0-9-]: " + d.slug);
  if (!d.tekst || !d.zaglavie) throw new Error("липсва заглавие или текст");
  if (!fs.existsSync(d.demo || "")) throw new Error("няма файл с демото: " + d.demo);
  const sek = sekundi(d.demo);
  if (!(sek >= DEMO_MIN_SEK && sek <= DEMO_MAX_SEK + 0.5)) throw new Error("демото е " + sek.toFixed(1) + " s — трябва да е между " + DEMO_MIN_SEK + " и " + DEMO_MAX_SEK);
  if (fs.statSync(d.demo).size > 1.5e6) throw new Error("демото е над 1,5 MB");

  const proba = PROBA_RE.test(n);
  const r = proba ? null : brifRed(n);
  if (!proba && !r) throw new Error("няма бриф с този номер");
  const email = proba ? String(process.env.PROBA_TO || o.email || "").trim().toLowerCase() : brifEmail(r.poleta);
  if (!email) throw new Error("няма имейл");
  const minuti = r ? Math.round((Date.now() - Date.parse(r.created_at)) / 60000) : 0;

  // PROBA_EZIK=ru|el|en важи само за пробните PSN-991231-*: истинските взимат езика от брифа.
  // „drug“ = език извън български, руски и гръцки (от 18.12.2026 и за него се прави демо).
  const ep = r ? ezikNaPesenta(r.ezik) || "drug" : process.env.PROBA_EZIK || "bg", ek = r ? ezikOtVid(r.vid) : process.env.PROBA_EZIK || "bg";
  const dobavka = chuzhdaPesen(ep, d, [izbrana]);   // спира тук, преди нещо да е тръгнало

  // Платено ли е, докато се правеше демото? Тогава нищо не тръгва.
  const plat = proba ? "" : platenaVeche(n, email, r.created_at);
  if (plat) {
    sql(`UPDATE demota SET status='platena', greshka=${lit(plat)}, zaglavie=${lit(d.zaglavie)}, tekst=${lit(d.tekst)},
         suno_v1=${lit(d.suno[0].id)}, suno_v2=${lit(d.suno[1].id)}, izbrana=${izbrana}, updated_at=${lit(sega())}
         WHERE order_no=${lit(n)} AND status='generira'`);
    await pratiTekst("💚 " + n + " се плати, докато правех демото (" + plat + "). Демо и отстъпка не пращам. Поръчката идва по обичайния ред, със същите две версии.");
    console.log(JSON.stringify({ ok: false, platena: plat }));
    process.exit(6);
  }

  const token = crypto.randomBytes(8).toString("hex");
  const p = await demoPismo({
    orderNo: n, token, slug: d.slug, zaglavie: d.zaglavie, ime: d.ime, zaKogo: d.zaKogo, tema: d.tema, molba: d.molba,
    sek, plan: r ? r.poleta.plan : d.plan, email, links: kasi(), base: BASE, ezik: ek
  });
  // Второ писмо с 20 % (12.12.2026) — само където има код за 20 % (песен без видео) —
  // и трето без отстъпка (12.12.2026), за всеки пакет.
  const plan = r ? r.poleta.plan : d.plan;
  const vid = (pct) => demoPismo({
    orderNo: n, token, slug: d.slug, zaglavie: d.zaglavie, ime: d.ime, zaKogo: d.zaKogo, tema: d.tema, molba: d.molba,
    sek, plan, email, links: kasi(), base: BASE, ezik: ek, pct
  });
  const p20 = demoCena(plan, kasi(), 20) ? await vid(20) : null;
  const p0 = await vid(0);

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "demo-"));
  try {
    fs.writeFileSync(path.join(tmp, "meta.json"), JSON.stringify(p.meta));
    fs.writeFileSync(path.join(tmp, "pismo.json"), JSON.stringify(p.pismo));
    fs.writeFileSync(path.join(tmp, "meta0.json"), JSON.stringify(p0.meta));
    fs.writeFileSync(path.join(tmp, "pismo0.json"), JSON.stringify(p0.pismo));
    if (p20) {
      fs.writeFileSync(path.join(tmp, "meta20.json"), JSON.stringify(p20.meta));
      fs.writeFileSync(path.join(tmp, "pismo20.json"), JSON.stringify(p20.pismo));
    }
    r2put("demo/" + token + ".mp3", d.demo, "audio/mpeg");
    r2put("demo/" + token + ".json", path.join(tmp, "meta.json"), "application/json");
    r2put("demo/" + token + ".pismo.json", path.join(tmp, "pismo.json"), "application/json");
    r2put("demo/" + token + ".meta0.json", path.join(tmp, "meta0.json"), "application/json");
    r2put("demo/" + token + ".pismo0.json", path.join(tmp, "pismo0.json"), "application/json");
    if (p20) {
      r2put("demo/" + token + ".meta20.json", path.join(tmp, "meta20.json"), "application/json");
      r2put("demo/" + token + ".pismo20.json", path.join(tmp, "pismo20.json"), "application/json");
    }
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }

  // Връзките в съобщението трябва да работят, преди Мирослав да ги види.
  const proverki = [["страницата", p.stranica], ["прегледът на писмото", p.stranica + "/pismo"], ["припевът", p.stranica + ".mp3"]];
  if (p20) proverki.push(["прегледът на писмото с 20 %", p.stranica + "/pismo20"]);
  proverki.push(["прегледът на писмото без отстъпка", p.stranica + "/pismo0"]);
  for (const [ime, adres] of proverki) {
    const h = await sOpiti(() => fetch(adres, { signal: AbortSignal.timeout(30000) }), { iTimeout: true });
    if (!h.ok) throw new Error(ime + " не се отваря (" + h.status + "): " + adres);
  }

  const m0 = await pratiTekst("📝 НЕПЛАТЕНА " + n + " — „" + d.zaglavie + "“\n\n" + d.tekst.trim() + dobavka + (d.belezhki ? "\n\n📌 " + d.belezhki.trim() : ""));
  const fd = new FormData();
  fd.append("chat_id", chat());
  fd.append("caption", demoNadpis({
    orderNo: n, proba, ime: d.ime, zaKogo: d.zaKogo, povod: r && r.povod, video: p.video, minuti,
    provereno: new Date().toLocaleTimeString("bg-BG", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Sofia" }),
    zaglavie: d.zaglavie, sek, izbrana, kod: p.kod, staraCena: p.staraCena, novaCena: p.novaCena, email, krediti: Number(d.krediti_suno) || 0,
    ezikPesen: ep, ezikSurov: r && r.ezik, ezik: ek, kod20: p20 && p20.kod, novaCena20: p20 && p20.novaCena
  }));
  fd.append("title", d.zaglavie + " — припевът");
  fd.append("performer", "pesenta.bg · НЕПЛАТЕНА");
  fd.append("reply_parameters", JSON.stringify({ message_id: m0.message_id, allow_sending_without_reply: true }));
  fd.append("reply_markup", JSON.stringify({ inline_keyboard: [
    [{ text: "▶ Цялата песен", url: d.suno[izbrana - 1].url }, { text: "🎧 Страницата", url: p.stranica }],
    [{ text: "👁 Без отстъпка", url: p.stranica + "/pismo0" }, { text: "👁 10 %", url: p.stranica + "/pismo" }]
      .concat(p20 ? [{ text: "👁 20 %", url: p.stranica + "/pismo20" }] : []),
    [{ text: "✓ Прати без отстъпка", callback_data: "dprati0:" + n }],
    [{ text: "✓ Прати + 10 %", callback_data: "dprati:" + n }].concat(p20 ? [{ text: "✓ Прати + 20 %", callback_data: "dprati20:" + n }] : []),
    [{ text: "↻ Ново демо", callback_data: "dnovo:" + n }, { text: "✕ Не пращай", callback_data: "dspri:" + n }]
  ] }));
  fd.append("audio", new Blob([fs.readFileSync(d.demo)], { type: "audio/mpeg" }), p.fail);
  const m1 = await tg("sendAudio", fd);

  sql(`UPDATE demota SET status='chaka_odobrenie', token=${lit(token)}, zaglavie=${lit(d.zaglavie)}, tekst=${lit(d.tekst)},
       suno_v1=${lit(d.suno[0].id)}, suno_v2=${lit(d.suno[1].id)}, izbrana=${izbrana}, kod=${lit(p.kod)},
       krediti_suno=${Number(d.krediti_suno) || 0}, tg_msg=${m1.message_id}, greshka=NULL, updated_at=${lit(sega())}
       WHERE order_no=${lit(n)} AND status='generira'`);
  console.log(JSON.stringify({ ok: true, token, stranica: p.stranica, tg_msg: m1.message_id, kod: p.kod }));
}

// demo-otkaz PSN "<причина>" — без демо. Редът в demota я скрива от neplateni; напомнянето си върви.
async function demoOtkaz(n, prichina) {
  proveriNomer(n);
  const t = sega();
  sql(`INSERT OR IGNORE INTO demota (order_no, status, greshka, created_at, updated_at)
       VALUES (${lit(n)}, 'propusnato', ${lit(prichina)}, ${lit(t)}, ${lit(t)})`);
  sql(`UPDATE demota SET status='propusnato', greshka=${lit(prichina)}, updated_at=${lit(t)} WHERE order_no=${lit(n)} AND status='generira'`);
  await pratiTekst("🟡 НЕПЛАТЕНА " + n + ": без демо — " + prichina + "\nАвтоматичното напомняне си върви по разписание." +
    "\nИскаш демо въпреки това? Отговори (Reply) на това съобщение и напиши какво да знам.");
  console.log(JSON.stringify({ ok: true }));
}

// demo-varni PSN — отключва без промяна (бележката не е искала работа). Чакащо демо се връща
// на „чака Прати“; поискано, по което нищо не е направено — на „пропусната“, за да не се върти.
async function demoVarni(n) {
  proveriNomer(n);
  sql(`UPDATE demota SET status=CASE predi_status WHEN 'chaka_odobrenie' THEN 'chaka_odobrenie' ELSE 'propusnato' END,
       updated_at=${lit(sega())} WHERE order_no=${lit(n)} AND status='generira'`);
  const o = sql(`SELECT status FROM demota WHERE order_no=${lit(n)}`)[0];
  console.log(JSON.stringify({ ok: !!o, status: o && o.status }));
}

async function padnaSaobshtenie(n, greshka) {
  await tg("sendMessage", {
    chat_id: chat(), link_preview_options: { is_disabled: true },
    text: ("⚠ НЕПЛАТЕНА " + n + ": демото е готово, но не стигна до теб — " + greshka +
      "\n„Пробвай пак“ го праща със същите файлове, без нови кредити. До клиента не е тръгнало нищо.").slice(0, 3900),
    reply_markup: { inline_keyboard: [[{ text: "↻ Пробвай пак", callback_data: "dpak:" + n }, { text: "✕ Без демо", callback_data: "dspri:" + n }]] }
  });
}

// demo-padna PSN "<грешка>" — демото и demo.json са готови в работната папка, но demo-tg е паднал
// (мрежа, Telegram, R2). Вместо demo-otkaz: Мирослав получава бутон „Пробвай пак“.
async function demoPadna(n, greshka) {
  proveriNomer(n);
  sql(`UPDATE demota SET status='padna', greshka=${lit(greshka)}, updated_at=${lit(sega())} WHERE order_no=${lit(n)} AND status='generira'`);
  const o = sql(`SELECT status FROM demota WHERE order_no=${lit(n)}`)[0];
  if (!o || o.status !== "padna") throw new Error("демото не беше заключено (status " + (o && o.status) + ")");
  await padnaSaobshtenie(n, greshka);
  console.log(JSON.stringify({ ok: true }));
}

// demo-povtori-spisak — поръчките, за които е натиснат „Пробвай пак“. Пита го стражът, без Claude.
async function demoPovtoriSpisak() {
  let r = [];
  try { r = sql(`SELECT order_no FROM demota WHERE status='povtori' ORDER BY updated_at`); }
  catch (e) { if (!/no such (table|column)/i.test(String(e.stdout || "") + String(e.stderr || "") + e.message)) throw e; }
  console.log(JSON.stringify(r.map((x) => x.order_no)));
}

// demo-povtori PSN <данни.json> — праща наново готовото демо. Пуска го стражът, без Claude и без кредити.
// Пада ли пак: състоянието се връща на padna и идва ново съобщение с бутона.
async function demoPovtori(n, fail) {
  proveriNomer(n);
  const t = sega();
  sql(`UPDATE demota SET status='generira', predi_status='povtori', updated_at=${lit(t)} WHERE order_no=${lit(n)} AND status='povtori'`);
  const o = sql(`SELECT status, updated_at FROM demota WHERE order_no=${lit(n)}`)[0];
  if (!o || o.status !== "generira" || o.updated_at !== t) { console.log(JSON.stringify({ ok: false, status: o && o.status })); process.exit(3); }
  try {
    if (!fs.existsSync(fail || "")) throw new Error("няма файл " + fail);
    await demoTg(n, fail);
  } catch (e) {
    const greshka = String(e && e.message || e).slice(0, 300);
    sql(`UPDATE demota SET status='padna', greshka=${lit(greshka)}, updated_at=${lit(sega())} WHERE order_no=${lit(n)} AND status='generira'`);
    try { await padnaSaobshtenie(n, greshka); } catch { /* мрежата пак я няма; /status го показва */ }
    throw e;
  }
}

/* ---------------- видеото към песента ---------------- */

const videoPoPodrazbirane = (n) => path.resolve(import.meta.dirname, process.env.BRAIN_FLAGS || "../../THIRD BRAIN/pesenta-flags", n.toLowerCase(), "video/video.json");

function videoRed(n) {
  const o = sql(`SELECT status, opiti, video_versia, video_listove FROM odobrenia WHERE order_no=${lit(n)}`)[0];
  if (!o) throw new Error("няма ред в odobrenia");
  return { ...o, video_versia: o.video_versia || 0, video_listove: o.video_listove || 0 };
}

function proveriTavan(o, novi) {
  if (o.video_versia >= MAX_VIDEO_VERSII) return "таван: " + o.video_versia + " версии на видеото от " + MAX_VIDEO_VERSII;
  if (o.video_listove + novi > MAX_VIDEO_LISTOVE) return "таван: " + o.video_listove + " листа са платени, поискани са още " + novi + ", най-много " + MAX_VIDEO_LISTOVE;
  return "";
}

// video-plan PSN <video.json> — вика го Claude, след като е написал плана. Нищо не харчи.
// Файлът трябва да е на обичайното място, защото стражът го търси там. Код 5 = таван.
async function videoPlan(n, fail) {
  proveriNomer(n);
  const o = videoRed(n);
  if (!["generira", "izbrana"].includes(o.status)) throw new Error("status " + o.status + " не е за план на видео");
  const mqsto = videoPoPodrazbirane(n);
  if (path.resolve(fail || "") !== mqsto) throw new Error("планът трябва да е " + mqsto);
  const v = prochetiSpec(fail);
  const tavan = proveriTavan(o, v.novi);
  if (tavan) { console.log(JSON.stringify({ ok: false, prichina: tavan })); process.exit(5); }
  sql(`UPDATE odobrenia SET status='video_render', greshka=NULL, updated_at=${lit(sega())}
       WHERE order_no=${lit(n)} AND status=${lit(o.status)}`);
  console.log(JSON.stringify({ ok: true, versia: o.video_versia + 1, snimki: v.snimki.length, noviListove: v.novi, krediti: v.novi * KREDITI_LIST }));
}

// video-spisak — поръчките, чието видео чака рендер. Бележка след плана ги спира:
// тогава първо Claude поправя плана.
async function videoSpisak() {
  let r = [];
  try {
    r = sql(`SELECT order_no FROM odobrenia WHERE status='video_render'
             AND NOT (belezhka_at IS NOT NULL AND belezhka_at > COALESCE(belezhka_vidyana_at, '')) ORDER BY updated_at`);
  } catch (e) { if (!/no such (table|column)/i.test(String(e.stdout || "") + String(e.stderr || "") + e.message)) throw e; }
  console.log(JSON.stringify(r.map((x) => x.order_no)));
}

function videoNadpis(n, versia, rez) {
  return ("🎬 " + (PROBA_RE.test(n) ? "🧪 ПРОБА · " : "") + n + " — видеото, версия " + versia + " от " + MAX_VIDEO_VERSII + "\n" +
    Math.floor(rez.trae / 60) + ":" + String(rez.trae % 60).padStart(2, "0") + " · " + rez.snimki + " снимки · " + rez.sceni + " рисувани сцени" +
    (rez.kreditiKie ? " · KIE " + rez.kreditiKie + " кр." : " · без нови кредити") +
    (rez.snimkiIzvanVideoto && rez.snimkiIzvanVideoto.length ? "\nНе са се побрали снимки: " + rez.snimkiIzvanVideoto.join(", ") : "") +
    (rez.nadpisiBezMyasto && rez.nadpisiBezMyasto.length ? "\nБез надпис: „" + rez.nadpisiBezMyasto.join("“, „") + "“" : "") +
    (rez.belezhka ? "\n📌 " + rez.belezhka : "") +
    "\n\nЗа поправка отговори тук с текст или гласово: „смени сцена 3“, „махни снимка 2“, „друг надпис“.").slice(0, 1020);
}

async function prati(n, rez) {
  const o = videoRed(n);
  const versia = o.video_versia + 1;
  // Номерата на картините — за да може бележката да каже „сцена 3“.
  const kadri = path.join(path.dirname(rez.film720), "pregled-kadri.jpg");
  if (fs.existsSync(kadri)) {
    const f = new FormData();
    f.append("chat_id", chat());
    f.append("caption", "🖼 " + n + " — картините във видеото и номерата им");
    f.append("photo", new Blob([fs.readFileSync(kadri)]), "kadri.jpg");
    await tg("sendPhoto", f);
  }
  const bytes = fs.readFileSync(rez.film720);
  if (bytes.length > 49.5e6) throw new Error("видеото е " + (bytes.length / 1e6).toFixed(0) + " MB, ботът приема до 50");
  const fd = new FormData();
  fd.append("chat_id", chat());
  fd.append("caption", videoNadpis(n, versia, rez));
  fd.append("supports_streaming", "true");
  fd.append("width", "1280");
  fd.append("height", "720");
  fd.append("duration", String(rez.trae));
  fd.append("reply_markup", JSON.stringify({ inline_keyboard: [[
    { text: "✓ Одобри видеото", callback_data: "vok:" + n + ":" + versia },
    { text: "✎ Доработка", callback_data: "vdr:" + n + ":" + versia }
  ]] }));
  fd.append("video", new Blob([bytes], { type: "video/mp4" }), n + "-v" + versia + ".mp4");
  const m = await tg("sendVideo", fd);
  sql(`UPDATE odobrenia SET status='chaka_video', video_versia=${versia}, greshka=NULL, updated_at=${lit(sega())}
       WHERE order_no=${lit(n)} AND status='generira'`);
  console.log(JSON.stringify({ ok: true, versia, tg_msg: m.message_id }));
}

async function videoSpri(n, greshka) {
  sql(`UPDATE odobrenia SET status='zaseknata', greshka=${lit(greshka)}, updated_at=${lit(sega())} WHERE order_no=${lit(n)} AND status='generira'`);
  await pratiTekst("⚠ " + n + " — видеото спря: " + greshka + "\nОтговори на това съобщение с текст или гласово и продължавам.");
}

// video-napravi PSN [video.json] — тежката работа, без Claude. Пуска я стражът.
async function videoNapravi(n, fail) {
  proveriNomer(n);
  const spec = fail || videoPoPodrazbirane(n);
  const t = sega();
  sql(`UPDATE odobrenia SET status='generira', predi_status='video_render', updated_at=${lit(t)} WHERE order_no=${lit(n)} AND status='video_render'`);
  const o = videoRed(n);
  const z = sql(`SELECT updated_at FROM odobrenia WHERE order_no=${lit(n)}`)[0];
  if (o.status !== "generira" || z.updated_at !== t) { console.log(JSON.stringify({ ok: false, status: o.status })); process.exit(3); }
  const platenite = () => { try { return JSON.parse(fs.readFileSync(spec, "utf8")).listove.filter((l) => l.task).length; } catch { return 0; } };
  const predi = platenite();
  const otbelezhiKredite = () => {
    const novi = Math.max(platenite() - predi, 0);
    if (novi) sql(`UPDATE odobrenia SET video_listove=COALESCE(video_listove,0)+${novi},
                    krediti_kie=COALESCE(krediti_kie,0)+${novi * KREDITI_LIST} WHERE order_no=${lit(n)}`);
  };
  try {
    const tavan = proveriTavan(o, prochetiSpec(spec).novi);
    if (tavan) throw new Error(tavan);
    let rez;
    try { rez = await napraviVideo(spec, { log: (x) => console.error(x) }); }
    finally { otbelezhiKredite(); }   // платеният лист се брои, дори рендерът да падне после
    await prati(n, rez);
  } catch (e) {
    const greshka = (String(e && e.message || e) + " " + String(e && e.stderr || "").trim().slice(-200)).trim().slice(0, 600);
    await videoSpri(n, greshka);
    throw e;
  }
}

// video-prati PSN <video.json> — видеото е готово, праща се (пак) без нов рендер.
async function videoPrati(n, fail) {
  proveriNomer(n);
  const f = path.join(path.dirname(fail || videoPoPodrazbirane(n)), "rezultat.json");
  const rez = JSON.parse(fs.readFileSync(f, "utf8"));
  const o = videoRed(n);
  if (!["generira", "video_render", "zaseknata"].includes(o.status)) throw new Error("status " + o.status);
  if (o.video_versia >= MAX_VIDEO_VERSII) throw new Error("таванът на версиите е стигнат");
  sql(`UPDATE odobrenia SET status='generira', updated_at=${lit(sega())} WHERE order_no=${lit(n)}`);
  await prati(n, rez);
}

/* ---------------- Напомняне: платена, но непратена поръчка (10.12.2026) ----------------
   Искане на Мирослав след PSN-261209-3118: съобщение №2 се изгуби между другите и песента
   стоя цяла нощ неизпратена. Стражът вика това на всяка проверка. За всяка платена поръчка
   без delivered_at (без връщане на парите), по-стара от NAPOMNI_SLED_MIN, идва напомняне
   в Telegram — най-много веднъж на NAPOMNI_PRESKOK_MIN за поръчка. Когато чака „Изпрати“,
   напомнянето е отговор на съобщение №2 и има същия бутон (пращането пак е само негово).
   Кога е напомнено последно се пази в JSON файл на компютъра (не в D1). Демата не са тук. */
const NAPOMNI_SLED_MIN = 120;    // толкова след плащането
const NAPOMNI_PRESKOK_MIN = 180; // и после на всеки толкова
const ZASEDNALA_MIN = 90;        // generira по-дълго от това = пускането е спряло
const SROK_CH = 24;              // обещанието на сайта
// Нощем тихо (решение на Мирослав 10.12.2026): от 22:00 до 08:00 напомняне идва само ако
// срокът ще изтече преди 09:00 — тоест няма да има време да се поправи сутринта.
const TIHO_OT = 22, TIHO_DO = 8, SUTRIN_ZAPAS_MIN = 60;
export function minutiDoSutrinta(t) {
  const d = new Date(t);
  if (d.getHours() >= TIHO_DO && d.getHours() < TIHO_OT) return 0;   // денем
  const s = new Date(t); s.setHours(TIHO_DO, 0, 0, 0);
  if (s.getTime() <= t) s.setDate(s.getDate() + 1);
  return (s.getTime() - t) / 60000;
}
const SASTOYANIA = {
  chaka_izbor: "чака да избереш версия", izbrana: "избрана версия, чака подготовка", nanovo: "чака ново генериране",
  chaka_izprashtane: "ЧАКА ТВОЕТО „Изпрати“", prashta: "праща се в момента", spryana: "спряна от теб преди пращане",
  otkaz: "за ръчна обработка", rachna: "за ръчна обработка", greshka: "грешка при пращането", generira: "генерира се",
  zaseknata: "спряна от автомата", video_render: "видеото чака рендер", chaka_video: "чака преглед на видеото",
  video_ok: "видеото е одобрено, чака страницата и писмото"
};

export function zaNapomnyane(redove, posledno, t) {
  const izhod = [];
  for (const r of redove) {
    if (!ORDER_RE.test(r.order_no) || r.status === "izpratena") continue;
    const min = (t - Date.parse(r.created_at)) / 60000;
    if (!(min >= NAPOMNI_SLED_MIN)) continue;
    const pred = posledno[r.order_no] ? Date.parse(posledno[r.order_no]) : 0;
    if (pred && (t - pred) / 60000 < NAPOMNI_PRESKOK_MIN) continue;
    const ch = Math.floor(min / 60);
    const ostava = SROK_CH * 60 - min;
    const doSutrin = minutiDoSutrinta(t);
    const noshtSpeshno = doSutrin > 0 && ostava < doSutrin + SUTRIN_ZAPAS_MIN;
    if (doSutrin > 0 && !noshtSpeshno) continue;   // нощ и има време до сутринта
    let sast = r.status ? (SASTOYANIA[r.status] || r.status) : "автоматът още не я е започнал";
    if (r.status === "generira" && r.updated_at && (t - Date.parse(r.updated_at)) / 60000 > ZASEDNALA_MIN) {
      sast = "заседнала в „генерира се“ от " + Math.round((t - Date.parse(r.updated_at)) / 60000) + " мин — пускането е спряло";
    }
    let text = (noshtSpeshno ? "🌙 НОЩНО — СРОКЪТ ИЗТИЧА ПРЕДИ СУТРИНТА\n" : "") + "⏰ НЕИЗПРАТЕНА ПЛАТЕНА ПОРЪЧКА " + r.order_no + "\n\n" +
      (r.ime ? "Клиент: " + r.ime + "\n" : "") +
      "Платена преди " + ch + " ч " + Math.floor(min % 60) + " мин. " +
      (ostava > 0 ? "До срока от " + SROK_CH + " ч остават " + Math.floor(ostava / 60) + " ч " + Math.floor(ostava % 60) + " мин." : "СРОКЪТ ОТ " + SROK_CH + " Ч Е МИНАЛ.") + "\n" +
      "Състояние: " + sast + (r.greshka ? "\nГрешка: " + String(r.greshka).slice(0, 300) : "");
    const s = { order_no: r.order_no, text, reply: null, butoni: null };
    if (r.status === "chaka_izprashtane") {
      s.reply = r.tg_msg2 || null;
      s.text += "\n\nПисмото е готово" + (r.tg_msg2 ? " (прегледът е в съобщението, на което отговарям)" : "") + ". Тръгва само с бутона.";
      s.butoni = [[{ text: "✓ Изпрати на клиента", callback_data: "izprati:" + r.order_no }, { text: "⏸ Спри", callback_data: "spri:" + r.order_no }]];
    } else {
      s.reply = r.tg_msg2 || r.tg_msg1 || null;
    }
    izhod.push(s);
  }
  return izhod;
}

async function napomni(failSastoyanie) {
  const fail = failSastoyanie || path.join(os.homedir(), ".pesenta-napomnyania.json");
  let posledno = {};
  try { posledno = JSON.parse(fs.readFileSync(fail, "utf8")); } catch { posledno = {}; }
  const redove = sql(`
    SELECT s.order_no, MIN(s.created_at) AS created_at, MAX(s.customer_name) AS ime,
           o.status, o.tg_msg1, o.tg_msg2, o.updated_at, o.greshka
    FROM sales s LEFT JOIN odobrenia o ON o.order_no = s.order_no
    WHERE s.delivered_at IS NULL
      AND NOT EXISTS (SELECT 1 FROM refunds r WHERE r.order_no = s.order_no)
    GROUP BY s.order_no ORDER BY MIN(s.created_at)`);
  const t = Date.now();
  const spisak = zaNapomnyane(redove, posledno, t);
  const prateni = [];
  for (const s of spisak) {
    await tg("sendMessage", {
      chat_id: chat(), text: s.text, link_preview_options: { is_disabled: true },
      ...(s.reply ? { reply_parameters: { message_id: s.reply, allow_sending_without_reply: true } } : {}),
      ...(s.butoni ? { reply_markup: { inline_keyboard: s.butoni } } : {})
    });
    posledno[s.order_no] = new Date(t).toISOString();
    prateni.push(s.order_no);
  }
  // Доставените и връщаните отпадат от файла.
  const otvoreni = new Set(redove.map((r) => r.order_no));
  for (const k of Object.keys(posledno)) if (!otvoreni.has(k)) delete posledno[k];
  fs.writeFileSync(fail, JSON.stringify(posledno, null, 1));
  console.log(JSON.stringify({ ok: true, otvoreni: redove.length, napomneni: prateni }));
}

/* Връщане след прекъснато пускане на Claude (10.12.2026, PSN-261210-2399): Claude удари
   5-часовия лимит по средата и поръчката остана „generira“ без никой да я движи.
   Стражът вика това за всяка поръчка от пускането, ако Claude е излязъл с грешка или лимит.
   Пипа само ред, заключен след началото на пускането (otIso):
     • имало е предишно състояние → връща го (като varni);
     • нищо не е генерирано (няма Suno, няма №1) → трие реда: поръчката пак е „нова“ и
       следващото пускане я започва отначало, без похарчени кредити;
     • иначе (Suno вече е пускан) → zaseknata, за да не се плаща втори път на сляпо. */
export function vrashtane(o, otIso) {
  if (!o || o.status !== "generira") return { deystvie: "nishto", prichina: "не е generira" };
  if (otIso && String(o.updated_at) < otIso) return { deystvie: "nishto", prichina: "заключена преди пускането" };
  if (o.predi_status && !NE_PIPAY.includes(o.predi_status)) return { deystvie: "predishno", status: o.predi_status };
  if (!o.predi_status && !o.suno_v1 && !o.suno_v2 && !o.tg_msg1) return { deystvie: "iztrii" };
  return { deystvie: "zaseknata" };
}

async function vratiAvtomat(n, otIso) {
  proveriNomer(n);
  const o = sql(`SELECT status, predi_status, suno_v1, suno_v2, tg_msg1, updated_at FROM odobrenia WHERE order_no=${lit(n)}`)[0];
  const r = vrashtane(o, otIso || "");
  const t = lit(sega());
  if (r.deystvie === "predishno") sql(`UPDATE odobrenia SET status=${lit(r.status)}, updated_at=${t} WHERE order_no=${lit(n)} AND status='generira'`);
  else if (r.deystvie === "iztrii") sql(`DELETE FROM odobrenia WHERE order_no=${lit(n)} AND status='generira' AND suno_v1 IS NULL AND tg_msg1 IS NULL`);
  else if (r.deystvie === "zaseknata") sql(`UPDATE odobrenia SET status='zaseknata', greshka='пускането на Claude прекъсна след генериране в Suno', updated_at=${t} WHERE order_no=${lit(n)} AND status='generira'`);
  console.log(JSON.stringify({ ok: true, order_no: n, ...r }));
}

const [cmd, a1, a2, a3, a4] = process.argv.slice(2);
const komandi = {
  novi: () => novi(),
  chakashti: () => chakashti(),
  zapochni: () => zapochni(a1, a2 || ""),
  opit: () => opit(a1),
  zapazi: () => zapazi(a1, a2, a3),
  izberi: () => izberi(a1, a2),
  varni: () => varni(a1),
  snimki: () => snimki(a1, a2),
  tg1: () => tg1(a1, a2),
  kachi: () => kachi(a1, a2),
  rachna: () => rachna(a1, a2 || "без причина"),
  "video-plan": () => videoPlan(a1, a2),
  "video-spisak": () => videoSpisak(),
  "video-napravi": () => videoNapravi(a1, a2),
  "video-prati": () => videoPrati(a1, a2),
  zaseknata: () => zaseknata(a1, a2 || "без описание"),
  belezhka: () => pratiTekst(a1 || "").then(() => console.log('{"ok":true}')),
  neplateni: () => neplateni(),
  "demo-zapochni": () => demoZapochni(a1, a2),
  "demo-rezh": () => demoRezh(a1, a2, a3, a4),
  "demo-tg": () => demoTg(a1, a2),
  "demo-otkaz": () => demoOtkaz(a1, a2 || "без причина"),
  "demo-varni": () => demoVarni(a1),
  "demo-padna": () => demoPadna(a1, a2 || "без описание"),
  "demo-povtori-spisak": () => demoPovtoriSpisak(),
  "demo-povtori": () => demoPovtori(a1, a2),
  napomni: () => napomni(a1),
  "vrati-avtomat": () => vratiAvtomat(a1, a2)
};
if (!komandi[cmd]) {
  console.error("команди: " + Object.keys(komandi).join(", "));
  process.exit(2);
}
komandi[cmd]().catch((e) => { console.error("ГРЕШКА: " + e.message); process.exit(1); });
