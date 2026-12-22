/* Сигурност (22.12.2026, одит П2, П3, П5, П6, О1) — без мрежа и без истински писма.
     node worker/proba/sigurnost-proba.mjs
   SQLite в паметта с истинската worker/schema.sql, Brevo е подменен през globalThis.fetch,
   заявките минават през истинския fetch() на Worker-а. Данните са измислени. Код 1 при FAIL. */
import fs from "node:fs";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import worker, { napomniNeplateni, vaucherCron, beleshkaToken, beleshkaDokToken, beleshkaPismo, napomnyaneZaKogo } from "../src/index.js";
import { mrezhaOtIp } from "../src/vaucher.js";
import { BRIF_NA_MREZHA, BRIF_NA_DEN, NAP_NA_DEN, vIstoriya } from "../src/brif.js";
import { otkazCron, obezvredi, OTKAZ_NA_CHAS, PISMA_NA_ADRES, PISMA_NA_DEN } from "../src/otkaz.js";

let gr = 0, ok = 0;
const proveri = (u, o) => { if (u) ok++; else { gr++; console.log("    ✗ " + o); } };
const glava = (t) => console.log("  · " + t);
const SCHEMA = fs.readFileSync(new URL("../schema.sql", import.meta.url), "utf8");
const MIGRACIA = fs.readFileSync(new URL("../migracii/2026-12-22-sigurnost.sql", import.meta.url), "utf8");

/* Фирмата, курсът и т.н. — от [vars] на wrangler.toml, за да се нарисува бележката. */
const VARS = Object.fromEntries([...fs.readFileSync(new URL("../wrangler.toml", import.meta.url), "utf8").matchAll(/^([A-Z][A-Z0-9_]*)\s*=\s*"([^"]*)"/gm)]
  .map((x) => [x[1], x[2]]).filter(([k]) => !/^(PUBLIC_BASE|PAYMENT|MAIL|NOTIFY)/.test(k)));

/* ---------- база, поща, кофа ---------- */
let db, DB, kofa, env;
const pisma = [];
let brevoOk = true;
globalThis.fetch = async (url, o) => {
  if (!/api\.brevo\.com/.test(String(url))) throw new Error("непозволена заявка: " + url);
  pisma.push(JSON.parse(o.body));
  return { ok: brevoOk, status: brevoOk ? 201 : 400, text: async () => "", json: async () => ({}) };
};
function novaBaza(o) {
  o = o || {};
  db = new DatabaseSync(":memory:");
  db.exec(SCHEMA);
  if (o.bezMigracia) db.exec("DROP TABLE brif_istoriya; DROP TABLE brif_mrezha;");
  const izraz = (sql) => {
    const st = db.prepare(sql); let a = [];
    const x = { bind(...y) { a = y; return x; }, all: async () => ({ results: st.all(...a) }), first: async () => st.get(...a) || null,
      run: async () => ({ success: true, meta: { changes: Number(st.run(...a).changes) } }) };
    return x;
  };
  DB = { prepare: izraz, batch: async (l) => { db.exec("BEGIN"); try { const r = []; for (const s of l) r.push(await s.run()); db.exec("COMMIT"); return r; } catch (e) { db.exec("ROLLBACK"); throw e; } } };
  /* R2 с условния запис, който snimki.js ползва (put връща null, ако ключът е зает). */
  const m = new Map();
  kofa = { m,
    put: async (k, v, p) => { if (p && p.onlyIf && p.onlyIf.get("If-None-Match") === "*" && m.has(k)) return null; m.set(k, { v: new Uint8Array(v), meta: (p && p.customMetadata) || {} }); return { key: k }; },
    get: async (k) => { const e = m.get(k); return e ? { customMetadata: e.meta, arrayBuffer: async () => e.v.buffer.slice(0) } : null; },
    list: async ({ prefix }) => ({ objects: [...m].filter(([k]) => k.startsWith(prefix)).map(([key, e]) => ({ key, size: e.v.length })) }) };
  env = { DB, SNIMKI: kofa, BREVO_API_KEY: "proba", MAIL_SENDER: "sales@pesenta.bg", MAIL_SENDER_NAME: "Песента", NOTIFY_EMAILS: "nie@example.com",
    AUDIT_TOKEN: "proba-sol-ne-e-istinska", PUBLIC_BASE: "https://proba.example", PAYMENT_LINK: "https://buy.example/p", PAYMENT_LINK_VIDEO: "https://buy.example/v",
    ...VARS, STRIPE_WEBHOOK_SECRET: "whsec_proba" };
  pisma.length = 0; brevoOk = true;
}
const red = (sql, ...a) => db.prepare(sql).get(...a);
const broy = (sql, ...a) => red("SELECT COUNT(*) AS n FROM " + sql, ...a).n;
const kam = (e) => pisma.filter((p) => p.to[0].email === e);
const doNas = (r) => pisma.filter((p) => p.to[0].email === "nie@example.com" && r.test(p.subject));
async function prati(pat, telo, ip, metod) {
  const l = [];
  const r = await worker.fetch(new Request("https://proba.example" + pat, metod === "GET" ? {} : {
    method: "POST", body: telo instanceof FormData ? telo : JSON.stringify(telo), headers: { "CF-Connecting-IP": ip || "198.51.100.1" }
  }), env, { waitUntil: (p) => l.push(p) });
  await Promise.all(l);
  const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch { j = null; }
  return { s: r.status, j, t };
}
const N = (i) => "PSN-261222-" + String(1000 + i);
const RAZKAZ = "Тя пее в кухнята всяка неделя и никога не довършва припева.";
const brif = (no, o) => Object.assign({ order_no: no, vid: "бърза текстова", povod: "Рожден ден", stilove: "Поп", ezik: "Български", razkaz: RAZKAZ, email: "klient@example.com", phone: "" }, o || {});
const vBazata = (no) => { const r = red("SELECT * FROM briefs WHERE order_no = ?", no); return r && Object.assign({}, r, { p: JSON.parse(r.poleta) }); };
let docN = 5000;
function prodazhba(no, email, sid) {
  db.prepare(`INSERT INTO sales (doc_n, doc_date, order_no, order_date, customer_email, customer_name, art_name, art_price_st, total_st, paym, stripe_event_key, created_at, trans_n, total_eur_c, subtotal_eur_c)
    VALUES (?, '2026-12-22', ?, '2026-12-22', ?, 'Проба', 'Песен', 3892, 3892, 4, ?, ?, ?, 1990, 1990)`).run(++docN, no, email, "cs:" + (sid || "cs_" + docN), new Date().toISOString(), "pi_" + docN);
  return docN;
}

/* ---------- О1 ---------- */
glava("О1: мрежата зад адреса");
for (const [a, b] of [
  ["203.0.113.7", "203.0.113.7"], ["nyama", "nyama"], ["", ""],
  ["2001:db8::1", "2001:db8:0:0::/64"], ["2001:DB8:0:0:ffff:1:2:3", "2001:db8:0:0::/64"], ["2001:0db8:0000:0000:0000:0000:0000:0001", "2001:db8:0:0::/64"],
  ["2001:db8:0:1::1", "2001:db8:0:1::/64"], ["2001:db8:1:2:3:4:5:6", "2001:db8:1:2::/64"], ["::1", "0:0:0:0::/64"], ["::", "0:0:0:0::/64"], ["fe80::1%eth0", "fe80:0:0:0::/64"],
  ["2001:db8:1:2:3:4:5::", "2001:db8:1:2::/64"], ["::ffff:203.0.113.7", "203.0.113.7"], ["::FFFF:cb00:7107", "203.0.113.7"], ["0:0:0:0:0:ffff:cb00:7107", "203.0.113.7"],
  ["64:ff9b::203.0.113.7", "64:ff9b:0:0::/64"],
  ["1::2::3", "1::2::3"], ["1:2:3", "1:2:3"], ["2001:db8::zz", "2001:db8::zz"], ["::ffff:999.1.1.1", "::ffff:999.1.1.1"]
]) proveri(mrezhaOtIp(a) === b, a + " → " + mrezhaOtIp(a) + ", а трябва " + b);

/* ---------- П2 ---------- */
glava("П2: нормален клиент — записано, едно известие, напомняне");
novaBaza();
let r = await prati("/brief", brif(N(0)));
proveri(r.s === 200 && r.j.ok === true, "200 ok");
proveri(vBazata(N(0)).razkaz === RAZKAZ && doNas(/^Разказ за песен/).length === 1, "разказът е в базата, известието тръгна");
proveri(broy("napomnyania") === 0 && broy("demota") === 0, "нито напомнянето, нито демото са спрени");

glava("П2: повторно пращане на същия номер не яде лимита");
for (let i = 0; i < 100; i++) await prati("/brief", brif(N(0)));
proveri(red("SELECT broi FROM vaucher_opiti WHERE ip_hash = 'brif:obshto'").broi === 1, "100 повторения = 1 нов номер");
proveri(broy("brif_istoriya") === 0 && pisma.length === 1, "еднаквият текст не трупа история и писма");

glava("П2: таванът на мрежа");
novaBaza();
let losh = 0;
for (let i = 0; i < BRIF_NA_MREZHA + 5; i++) { r = await prati("/brief", brif(N(i), { email: "k" + i + "@example.com" }), "2001:db8:5:5::" + (i + 1).toString(16)); if (r.s !== 200 || !r.j.ok) losh++; }
proveri(losh === 0 && broy("briefs") === BRIF_NA_MREZHA + 5, "и над тавана: 200 и записано (клиентът стига до касата)");
proveri(broy("napomnyania WHERE ok = 0") === 5 && broy("demota WHERE status = 'propusnato'") === 5, "петте над тавана — без напомняния и демо (сменяне на адреса в /64 не помага)");
proveri(doNas(/^Разказ за песен/).length === BRIF_NA_MREZHA && doNas(/таванът е стигнат/).length === 1, "без писмо за всеки ред, едно известие за тавана");
r = await prati("/brief", brif(N(90), { email: "drug@example.com" }), "203.0.113.9");
proveri(!red("SELECT 1 FROM napomnyania WHERE order_no = ?", N(90)), "друга мрежа не е засегната");
await prati("/brief", brif(N(BRIF_NA_MREZHA + 4), { razkaz: "нов текст, по-дълъг от стария" , email: "k34@example.com" }), "2001:db8:5:5::ffff");
proveri(vBazata(N(34)).razkaz === "нов текст, по-дълъг от стария", "поръчка над тавана пак може да си поправи текста");

glava("П2: " + BRIF_NA_DEN + "+ брифа за ден от различни мрежи");
novaBaza();
losh = 0;
for (let i = 0; i < BRIF_NA_DEN + 20; i++) { r = await prati("/brief", brif(N(i), { email: "k" + i + "@example.com" }), "198.51." + (i >> 8) + "." + (i & 255)); if (r.s !== 200) losh++; }
proveri(losh === 0 && broy("briefs") === BRIF_NA_DEN + 20, "всички са записани, всички получават 200");
proveri(broy("napomnyania WHERE ok = 0") === 20 && doNas(/таванът е стигнат/).length === 1, "20-те над тавана са без напомняния, известието е едно");
prodazhba(N(BRIF_NA_DEN + 50), "platil@example.com");
await prati("/brief", brif(N(BRIF_NA_DEN + 50), { email: "platil@example.com" }), "192.0.2.1");
proveri(doNas(new RegExp("^Разказ за песен — " + N(BRIF_NA_DEN + 50))).length === 1, "разказ за ПЛАТЕНА поръчка идва при нас и при стигнат таван");

glava("П2: броячът пада → пуска");
novaBaza();
db.exec("DROP TABLE vaucher_opiti");
r = await prati("/brief", brif(N(1)));
proveri(r.s === 200 && vBazata(N(1)) && broy("napomnyania") === 0, "без брояч: записано, нищо не е спряно");

/* ---------- П2: напомнянията ---------- */
glava("П2: една серия на имейл за 30 дни");
const SEGA = new Date("2026-12-15T10:00:00Z");
const predi = (h) => new Date(SEGA.getTime() - h * 3600e3).toISOString();
const star = (no, h, email) => db.prepare("INSERT INTO briefs (order_no, created_at, vid, povod, razkaz, poleta) VALUES (?,?,?,?,?,?)").run(no, predi(h), "бърза текстова", "Рожден ден", "р", JSON.stringify({ email }));
const nap = (t, no, h, email, o) => db.prepare("INSERT INTO " + t + " VALUES (?,?,?,?,?)").run(no, predi(h), email, o, null);
novaBaza();
star(N(1), 4, "dve@example.com"); star(N(2), 3, "Dve@Example.com"); star(N(3), 4, "edna@example.com");
star(N(4), 4, "skoro@example.com"); nap("napomnyania", N(40), 10 * 24, "skoro@example.com", 1);
star(N(5), 4, "otdavna@example.com"); nap("napomnyania", N(50), 31 * 24, "otdavna@example.com", 1);
star(N(6), 4, "propusnat@example.com"); nap("napomnyania", N(60), 24, "propusnat@example.com", 0);
star(N(7), 30, "vtoro@example.com"); nap("napomnyania", N(7), 20, "vtoro@example.com", 1);
star(N(8), 30, "vtoro2@example.com"); nap("napomnyania", N(8), 20, "vtoro2@example.com", 1); nap("napomnyania2", N(80), 5 * 24, "vtoro2@example.com", 1);
await napomniNeplateni(env, SEGA);
proveri(kam("dve@example.com").length === 1 && red("SELECT ok FROM napomnyania WHERE order_no = ?", N(2)).ok === 1, "две поръчки, един имейл → едно писмо, за последната");
proveri(red("SELECT error FROM napomnyania WHERE order_no = ?", N(1)).error === "писано му е за друга поръчка", "причината е записана");
proveri(kam("edna@example.com").length === 1 && kam("otdavna@example.com").length === 1 && kam("propusnat@example.com").length === 1, "нормалният, писаният преди 31 дни и непратеният (ok=0) получават");
proveri(kam("skoro@example.com").length === 0, "писан преди 10 дни за друга → не");
proveri(kam("vtoro@example.com").length === 1 && kam("vtoro2@example.com").length === 0, "второто писмо си върви; второ за друга поръчка — не");

glava("П2: дневен таван на напомнянията");
novaBaza();
for (let i = 0; i < NAP_NA_DEN + 10; i++) star(N(i), 4, "n" + i + "@example.com");
r = await napomniNeplateni(env, SEGA);
proveri(r.prateni === NAP_NA_DEN && broy("napomnyania") === NAP_NA_DEN, "спира на " + NAP_NA_DEN + ", останалите са без записано решение (" + r.prateni + ")");
await napomniNeplateni(env, new Date(SEGA.getTime() + 3600e3));
proveri(broy("napomnyania") === NAP_NA_DEN && doNas(/стигнаха тавана/).length === 1, "следващият час не праща; едно известие");
r = await napomniNeplateni(env, new Date(SEGA.getTime() + 22 * 3600e3));
proveri(broy("napomnyania WHERE ok = 1") === NAP_NA_DEN + 10, "на другия ден тръгват останалите");
proveri(napomnyaneZaKogo({ recipient: "evil.com подарък" }) === "" && napomnyaneZaKogo({ recipient: "Том & Джери" }) === "Том & Джери", "домейн без схема не влиза като име");

/* ---------- П3 ---------- */
glava("П3: бриф след плащане без предишен → минава");
novaBaza();
prodazhba(N(1), "klient@example.com");
r = await prati("/brief", brif(N(1)));
proveri(r.s === 200 && vBazata(N(1)).razkaz === RAZKAZ, "webhook преди брифа: разказът е записан");

glava("П3: платена с предишен → първият остава, новият се пази и се вижда");
r = await prati("/brief", brif(N(1), { razkaz: "чужд текст, чужд текст", email: "chuzhd@example.com" }), "203.0.113.66");
proveri(r.s === 200 && vBazata(N(1)).razkaz === RAZKAZ, "чужд не презаписва платена");
const ist = red("SELECT * FROM brif_istoriya WHERE order_no = ?", N(1));
proveri(ist && ist.prichina === "platena" && ist.razkaz === "чужд текст, чужд текст", "новият е в историята");
proveri(doNas(/Втори разказ за ПЛАТЕНА/).length === 1 && doNas(/Втори разказ/)[0].htmlContent.includes("чужд текст, чужд текст"), "известие с целия текст");
await prati("/brief", brif(N(1)));
proveri(broy("brif_istoriya") === 1 && doNas(/Втори разказ/).length === 1, "повторение на СЪЩИЯ разказ след плащане — без шум");
await prati("/brief", brif(N(1), { razkaz: "поправка от самия клиент" }));
proveri(vBazata(N(1)).razkaz === RAZKAZ && broy("brif_istoriya") === 2, "и поправката на клиента не се губи");

glava("П3: платил, а в базата е само „започната“ → готовият бриф минава");
await prati("/brief", brif(N(2), { vid: "пълна форма · започната", razkaz: "начало" }));
prodazhba(N(2), "klient@example.com");
await prati("/brief", brif(N(2), { vid: "пълна форма" }), "192.0.2.44");
proveri(vBazata(N(2)).razkaz === RAZKAZ && red("SELECT razkaz FROM brif_istoriya WHERE order_no = ? AND prichina = 'prezapisan'", N(2)).razkaz === "начало", "същият имейл, друга мрежа: записан, старият е в историята");
await prati("/brief", brif(N(3), { vid: "пълна форма · започната", razkaz: "начало" }));
prodazhba(N(3), "klient@example.com");
await prati("/brief", brif(N(3), { vid: "пълна форма", email: "chuzhd@example.com" }), "192.0.2.45");
proveri(vBazata(N(3)).razkaz === "начало", "чужд не може и там");

glava("П3: платена с ваучер");
await prati("/brief", brif(N(4)));
db.prepare("INSERT INTO vaucheri (ref, kod, kod_norm, status, created_at, izpolzvan_order) VALUES ('VCH-261222-0001','PROBA-AAAA','PROBAAAAA','izpolzvan',?,?)").run(new Date().toISOString(), N(4));
await prati("/brief", brif(N(4), { razkaz: "друго нещо изобщо" }));
proveri(vBazata(N(4)).razkaz === RAZKAZ, "осребрената не се презаписва");

glava("П3: неплатена");
novaBaza();
await prati("/brief", brif(N(1), { vid: "пълна форма · започната" }), "198.51.100.1");
await prati("/brief", brif(N(1), { vid: "пълна форма" }), "192.0.2.7");
proveri(vBazata(N(1)).vid === "пълна форма" && doNas(/^Тръгна към касата/).length === 1 && broy("brif_istoriya") === 0, "започната → готова, както досега, без излишна история");
await prati("/brief", brif(N(1), { vid: "пълна форма", razkaz: "сменен текст" }), "192.0.2.7");
proveri(vBazata(N(1)).razkaz === "сменен текст" && red("SELECT razkaz FROM brif_istoriya").razkaz === RAZKAZ, "същият имейл: новият печели, старият е в историята");
await prati("/brief", brif(N(1), { vid: "пълна форма · започната", razkaz: "закъсняла" }), "192.0.2.7");
proveri(vBazata(N(1)).razkaz === "сменен текст", "закъсняла „започната“ не пипа готовата");
await prati("/brief", brif(N(1), { vid: "пълна форма", razkaz: "сменен текст", email: "popraven@example.com" }), "198.51.100.1");
proveri(vBazata(N(1)).p.email === "popraven@example.com", "поправен имейл от същата мрежа → приет");
await prati("/brief", brif(N(1), { vid: "пълна форма", razkaz: "чуждо", email: "chuzhd@example.com" }), "203.0.113.66");
proveri(vBazata(N(1)).razkaz === "сменен текст" && red("SELECT razkaz FROM brif_istoriya WHERE prichina = 'drug_imeyl'").razkaz === "чуждо" && doNas(/Втори разказ за поръчка/).length === 1, "друг имейл от чужда мрежа → първият остава, новият в историята + известие");
await prati("/brief", brif(N(2), { email: "greshen@example.com" }), "198.51.100.2");
await prati("/brief", brif(N(2), { email: "veren@example.com" }), "192.0.2.99");
proveri(vBazata(N(2)).p.email === "veren@example.com", "поправен имейл, сменен адрес на телефона, същият разказ → приет");
await prati("/brief", brif(N(3), { email: "greshen@example.com", phone: "+359 88 000 0001", razkaz: "едно" }), "198.51.100.2");
await prati("/brief", brif(N(3), { email: "veren@example.com", phone: "+359880000001", razkaz: "друго" }), "192.0.2.99");
proveri(vBazata(N(3)).p.email === "veren@example.com", "същият телефон → приет");
for (let i = 0; i < 60; i++) await prati("/brief", brif(N(1), { razkaz: "спам " + i, email: "chuzhd@example.com" }), "203.0.113." + (i % 9));
proveri(broy("brif_istoriya WHERE prichina = 'drug_imeyl'") === 20 && doNas(/Втори разказ за поръчка/).length === 3, "засипване: 20 реда и 3 известия на поръчка");

glava("П3: платена в същия миг (между проверката и записа)");
novaBaza();
await prati("/brief", brif(N(1)));
const st = DB.prepare;
DB.prepare = (sql) => { if (/^\s*INSERT INTO briefs/.test(sql) && !red("SELECT 1 FROM sales")) prodazhba(N(1), "klient@example.com"); return st(sql); };
r = await prati("/brief", brif(N(1), { razkaz: "късно" }));
DB.prepare = st;
proveri(r.s === 200 && vBazata(N(1)).razkaz === RAZKAZ && red("SELECT prichina FROM brif_istoriya WHERE razkaz = 'късно'").prichina === "platena", "първият остава, късният е в историята");

glava("П3: два разказа под един номер (съвпадение или нарочно зает номер)");
novaBaza();
const plati = async (no, email, i) => {
  const raw = JSON.stringify({ type: "checkout.session.completed", data: { object: { id: "cs_test_" + i, client_reference_id: no, payment_status: "paid", currency: "eur",
  amount_subtotal: 1990, amount_total: 1990, payment_intent: "pi_x" + i, customer_details: { email, name: "Проба" } } } });
  const t = Math.floor(Date.now() / 1000), l = [];
  const o = await worker.fetch(new Request("https://proba.example/stripe-webhook", { method: "POST", body: raw,
    headers: { "Stripe-Signature": "t=" + t + ",v1=" + crypto.createHmac("sha256", "whsec_proba").update(t + "." + raw).digest("hex") } }), env, { waitUntil: (p) => l.push(p) });
  await Promise.all(l);
  proveri(o.status === 200, "webhook → 200 (" + o.status + ")");
};
await prati("/brief", brif(N(1), { email: "zael@example.com", razkaz: "текстът на заелия номера" }), "203.0.113.66");
await prati("/brief", brif(N(1)), "198.51.100.1");
await plati(N(1), "Klient@Example.com", 1);
proveri(vBazata(N(1)).razkaz === RAZKAZ && red("SELECT razkaz FROM brif_istoriya WHERE prichina = 'na_drug'").razkaz === "текстът на заелия номера", "при плащане остава разказът на платилия");
proveri(doNas(/^Плащане/)[0].htmlContent.includes("има два разказа") && doNas(/^Плащане/)[0].htmlContent.includes(RAZKAZ), "писмото за плащането го казва и носи верния разказ");
await prati("/brief", brif(N(1), { email: "zael@example.com", razkaz: "пак той" }), "203.0.113.66");
await plati(N(1), "zael@example.com", 2);
proveri(vBazata(N(1)).razkaz === RAZKAZ, "второ плащане от чужд за вече платен номер не сменя разказа");
await prati("/brief", brif(N(2), { email: "zael@example.com", razkaz: "зает" }), "203.0.113.66");
await plati(N(2), "klient@example.com", 3);
await prati("/brief", brif(N(2)), "198.51.100.1");
proveri(vBazata(N(2)).razkaz === RAZKAZ, "брифът на платилия идва след плащането върху зает номер → минава");
await prati("/brief", brif(N(3), { email: "zael@example.com", razkaz: "зает" }), "203.0.113.66");
await prati("/brief", brif(N(3)), "198.51.100.1");
await plati(N(3), "apple-pay@example.com", 4);
proveri(vBazata(N(3)).razkaz === "зает" && doNas(new RegExp("^Плащане.*" + N(3)))[0].htmlContent.includes("питай клиента"), "друг имейл на касата → нищо не се гадае, писмото предупреждава");
await prati("/brief", brif(N(4))); await plati(N(4), "apple-pay@example.com", 5);
proveri(vBazata(N(4)).razkaz === RAZKAZ && !doNas(new RegExp("^Плащане.*" + N(4)))[0].htmlContent.includes("има два разказа"), "нормална поръчка с друг имейл на касата — без шум");
novaBaza({ bezMigracia: true });
await prati("/brief", brif(N(1))); await plati(N(1), "klient@example.com", 6);
proveri(broy("sales") === 1 && doNas(/^Плащане/).length === 1, "без миграцията плащането минава");

glava("П3: преди миграцията (без новите таблици)");
novaBaza({ bezMigracia: true });
await prati("/brief", brif(N(1)));
await prati("/brief", brif(N(1), { razkaz: "нов", email: "drug@example.com" }), "203.0.113.5");
proveri(vBazata(N(1)).razkaz === "нов", "неплатена — както досега");
prodazhba(N(1), "drug@example.com");
r = await prati("/brief", brif(N(1), { razkaz: "след плащане" }), "203.0.113.6");
proveri(r.s === 200 && vBazata(N(1)).razkaz === "нов" && doNas(/ПЛАТЕНА/)[0].htmlContent.includes("след плащане"), "платена — пази се първият, вторият идва с писмото");
db.exec(MIGRACIA); db.exec(MIGRACIA);
proveri(await vIstoriya(DB, N(1), "platena", { razkaz: "x" }, "2026-12-22"), "миграцията минава, и втори път");
const st1 = db.prepare("INSERT INTO brif_mrezha VALUES (?,?,?)");
st1.run(N(8), "h", new Date(Date.now() - 8 * 86400e3).toISOString()); st1.run(N(9), "h", new Date().toISOString());
await vaucherCron(env);
proveri(broy("brif_mrezha") === 1, "отпечатъците по-стари от 7 дни се трият");

glava("П3: осребряване на ваучер върху чужд номер");
novaBaza();
const kod = (k, ref) => db.prepare("INSERT INTO vaucheri (ref, kod, kod_norm, status, created_at, platen_at) VALUES (?,?,?,'aktiven',?,?)").run(ref, k, k.replace(/-/g, ""), new Date().toISOString(), new Date().toISOString());
kod("PROBA-PESEN-AAAAA", "VCH-261222-0002");
await prati("/brief", brif(N(1))); prodazhba(N(1), "klient@example.com");
r = await prati("/vaucher/izpolzvai", { kod: "PROBA-PESEN-AAAAA", order_no: N(1), brief: brif(N(1), { razkaz: "друг" }) });
proveri(r.s === 409 && vBazata(N(1)).razkaz === RAZKAZ && red("SELECT status FROM vaucheri").status === "aktiven", "платен номер → 409, разказът и кодът са непокътнати");
await prati("/brief", brif(N(2), { razkaz: "чакащ разказ на друг" }));
r = await prati("/vaucher/izpolzvai", { kod: "PROBA-PESEN-AAAAA", order_no: N(2), brief: brif(N(2)) });
proveri(r.s === 200 && r.j.ok && vBazata(N(2)).razkaz === RAZKAZ && red("SELECT razkaz FROM brif_istoriya WHERE prichina = 'vaucher'").razkaz === "чакащ разказ на друг", "осребряването минава; старият разказ е в историята");
r = await prati("/vaucher/izpolzvai", { kod: "PROBA-PESEN-AAAAA", order_no: N(2), brief: brif(N(2)) });
proveri(r.s === 200 && r.j.povtorno === true, "двоен клик → пак ok");

/* ---------- П5 ---------- */
glava("П5: връзките към документа");
novaBaza();
const A = prodazhba(N(1), "klient@example.com", "cs_klient"), B = prodazhba(N(1), "chuzhd@example.com", "cs_chuzhd");
const patOt = (u) => u.replace("https://proba.example", "");
const lA = (await prati("/beleshka-link?session=cs_klient", null, null, "GET")).j, lB = (await prati("/beleshka-link?session=cs_chuzhd", null, null, "GET")).j;
const dA = await prati(patOt(lA.url), null, null, "GET"), dB = await prati(patOt(lB.url), null, null, "GET");
proveri(dA.s === 200 && dA.t.includes("pi_" + A) && dA.t.includes("000000" + A), "клиентът вижда своя документ");
proveri(dB.s === 200 && dB.t.includes("000000" + B) && !dB.t.includes("pi_" + A) && !dB.t.includes("000000" + A), "платилият с чужд номер вижда само своя");
proveri(lA.kartichka && lA.pesen && lB.kartichka === null && lB.pesen === null, "картичката и чакалнята — само за първия");
const smeni = (await prati(patOt(lB.url).replace("d=" + B, "d=" + A), null, null, "GET")).s;
proveri(smeni === 404, "нова връзка с чужд документ → 404 (" + smeni + ")");
const nyama = "/beleshka/" + N(1) + "?t=" + await beleshkaDokToken(N(1), 99999, env.AUDIT_TOKEN) + "&d=99999";
proveri((await prati(nyama, null, null, "GET")).s === 404 && (await prati("/beleshka/" + N(1) + "?t=x&d=abc", null, null, "GET")).s === 404, "несъществуващ и неправилен документ → 404");
proveri((await prati(patOt(lB.url).replace("&d=" + B, ""), null, null, "GET")).s === 403, "без d новият подпис не отваря старата връзка");
const stara = await prati("/beleshka/" + N(1) + "?t=" + await beleshkaToken(N(1), env.AUDIT_TOKEN), null, null, "GET");
proveri(stara.s === 200 && stara.t.includes("pi_" + A) && stara.t.includes("000000" + A), "стара връзка → документът на истинския собственик");
proveri((await prati("/beleshka/" + N(1) + "?t=0000000000000000", null, null, "GET")).s === 403, "грешен стар подпис → 403");
const C = prodazhba(N(1), "Klient@Example.com", "cs_video");
const lC = (await prati("/beleshka-link?session=cs_video", null, null, "GET")).j;
proveri(lC.url.endsWith("&d=" + C) , "доплатеното видео води към своя документ");
prodazhba(N(5), "sam@example.com", "cs_sam1"); prodazhba(N(5), "Sam@Example.com", "cs_sam2");
proveri((await prati("/beleshka-link?session=cs_sam2", null, null, "GET")).j.kartichka, "доплащане със същия имейл пази картичката");
for (const ezik of ["bg", "en", "ru"]) proveri(beleshkaPismo({ doc_n: A, order_no: N(1), ezik }, lA.url, null).html.includes("?t=" + /t=([0-9a-f]+)/.exec(lA.url)[1] + "&amp;d=" + A), "писмото (" + ezik + ") носи новата връзка");

/* ---------- П6: отказ ---------- */
const dep = { brevo: async (e, b) => { const x = await fetch("https://api.brevo.com/v3/smtp/email", { body: JSON.stringify(b) }); return { ok: x.ok, error: x.ok ? null : "fail" }; },
  pratiVatreshno: async (e, subject, htmlContent) => { const x = await fetch("https://api.brevo.com/v3/smtp/email", { body: JSON.stringify({ to: [{ email: "nie@example.com" }], subject, htmlContent }) }); return { ok: x.ok }; } };
glava("П6: чуждият текст в потвърждението е обезвреден");
novaBaza();
r = await prati("/otkaz", { ime: "Спечели на https://evil.example/x\r\nBcc: a@b.bg", nomer: "www.evil.com/1", email: "zhertva@example.com" });
const zh = kam("zhertva@example.com")[0];
proveri(r.j.ok && zh, "записано и потвърдено");
proveri(!/evil\.\S|:\/\/\s*evil|www\.\S|a@b/.test(zh.htmlContent) && !/[@:\/]|\.\S/.test(zh.to[0].name) && !/[\r\n]/.test(zh.subject), "без връзка, имейл и нов ред: „" + zh.to[0].name + "“");
proveri(doNas(/Отказ/)[0].htmlContent.includes("https://evil.example/x"), "при нас идва пълният текст");
proveri(obezvredi("Анна-Мария О’Нийл", 50) === "Анна-Мария О’Нийл" && obezvredi("PSN-261222-1000", 40) === "PSN-261222-1000" && obezvredi("И.Петров", 50) === "И. Петров", "истинските имена и номера остават");

glava("П6: едно писмо на адрес + номер за 24 часа");
for (let i = 0; i < 3; i++) r = await prati("/otkaz", { ime: "Проба", nomer: N(1), email: "edin@example.com" }, "198.51.100." + (50 + i));
proveri(kam("edin@example.com").length === 1 && broy("otkazi WHERE email = 'edin@example.com'") === 3, "3 заявления записани, 1 писмо");
proveri(r.j.ok && r.j.pismo === true && doNas(/Отказ от договора/).length === 4, "страницата казва истината; ние получаваме и трите");
await otkazCron(env, dep);
proveri(kam("edin@example.com").length === 1, "cron-ът не допраща повторните");
db.prepare("UPDATE otkazi SET created_at = ?, pismo_at = ? WHERE email = 'edin@example.com'").run(new Date(Date.now() - 25 * 3600e3).toISOString(), new Date(Date.now() - 25 * 3600e3).toISOString());
await prati("/otkaz", { ime: "Проба", nomer: N(1), email: "edin@example.com" }, "198.51.100.60");
proveri(kam("edin@example.com").length === 2, "след 24 часа — пак потвърждение");

glava("П6: тавани на адрес, на мрежа и на ден");
for (let i = 0; i < PISMA_NA_ADRES + 3; i++) r = await prati("/otkaz", { ime: "Проба", nomer: "X-" + i, email: "mnogo@example.com" }, "198.51.101." + i);
proveri(kam("mnogo@example.com").length === PISMA_NA_ADRES && broy("otkazi WHERE email = 'mnogo@example.com'") === PISMA_NA_ADRES + 3 && r.j.pismo === false, PISMA_NA_ADRES + " писма до един адрес, всички заявления записани");
novaBaza();
for (let i = 0; i < OTKAZ_NA_CHAS + 3; i++) r = await prati("/otkaz", { ime: "Проба", nomer: "Y-" + i, email: "m" + i + "@example.com" }, "203.0.113.1");
proveri(r.s === 200 && r.j.ok && r.j.id && broy("otkazi") === OTKAZ_NA_CHAS + 3, "над лимита от една мрежа отказът пак се записва (преди: 429 и загубен)");
proveri(pisma.filter((p) => /^m\d/.test(p.to[0].email)).length === OTKAZ_NA_CHAS, "веднага тръгват " + OTKAZ_NA_CHAS + " писма");
await otkazCron(env, dep);
proveri(kam("m12@example.com").length === 1 && broy("otkazi WHERE izvestie_at IS NULL") === 0, "cron-ът допраща потвържденията и известията");
novaBaza();
for (let i = 0; i < PISMA_NA_DEN + 5; i++) await prati("/otkaz", { ime: "Проба", nomer: "Z-" + i, email: "d" + i + "@example.com" }, "198.51.102." + i);
proveri(pisma.filter((p) => /^d\d/.test(p.to[0].email)).length === PISMA_NA_DEN && broy("otkazi") === PISMA_NA_DEN + 5 && doNas(/Отказ/).length === PISMA_NA_DEN + 5, "общият таван: писмата спират, записите и известията — не");
proveri(broy("otkazi WHERE pismo_at IS NULL AND pismo_opiti = 0") === 5, "неизпратените чакат cron-а");
db.exec("DELETE FROM vaucher_opiti WHERE ip_hash = 'otkaz:pisma'");
await otkazCron(env, dep);
proveri(kam("d44@example.com").length === 1, "и тръгват, щом таванът падне");
novaBaza(); db.exec("DROP TABLE vaucher_opiti");
r = await prati("/otkaz", { ime: "Проба", nomer: "Q", email: "q@example.com" });
proveri(r.j.ok && r.j.pismo === true, "паднал брояч → отказът и писмото минават");

/* ---------- П6: снимки ---------- */
glava("П6: снимките");
novaBaza();
const jpg = (n, len) => { const u = new Uint8Array(len || 64).fill(n); u.set([0xFF, 0xD8, 0xFF]); return u; };
const snimki = (no, l, ip) => { const f = new FormData(); f.append("order_no", no); for (const [i, u] of l) f.append("snimka_" + i, new Blob([u], { type: "image/jpeg" }), "x.jpg"); return prati("/snimki", f, ip); };
const vKofata = (i) => { const e = kofa.m.get(N(1) + "/snimka-" + N(1) + "-" + i + ".jpg"); return e && e.v[10]; };
r = await snimki(N(1), [[1, jpg(1)], [2, jpg(2)]], "198.51.100.1");
proveri(r.s === 200 && r.j.broi === 2 && vKofata(1) === 1 && vKofata(2) === 2, "първото качване — както досега");
await snimki(N(1), [[1, jpg(1)], [2, jpg(2)]], "192.0.2.8");
proveri(kofa.m.size === 2, "същите снимки втори път → без дубли");
r = await snimki(N(1), [[1, jpg(9)]], "203.0.113.66");
proveri(r.s === 200 && vKofata(1) === 1 && vKofata(31) === 9, "чужд: първата остава, неговата е на 31");
proveri(/ПРОВЕРИ/.test(pisma.at(-1).subject) && pisma.at(-1).htmlContent.includes("-31.jpg"), "писмото го казва");
await snimki(N(1), [[1, jpg(9)]], "203.0.113.66");
proveri(kofa.m.size === 3, "повторен опит на чуждия не трупа");
await snimki(N(1), [[1, jpg(5, 80)]], "198.51.100.1");
proveri(vKofata(1) === 5 && vKofata(32) === 1 && !/ПРОВЕРИ/.test(pisma.at(-1).subject), "клиентът сменя снимката си: новата е на мястото, старата е запазена");
await Promise.all([1, 2, 3].map((i) => snimki(N(2), [[1, jpg(20 + i)]], "203.0.113." + i)));
proveri([...kofa.m.keys()].filter((k) => k.startsWith(N(2))).length === 3, "три едновременни качвания — трите са запазени");
for (let i = 33; i <= 99; i++) kofa.m.set(N(1) + "/snimka-" + N(1) + "-" + i + ".jpg", { v: jpg(1, 10), meta: {} });
r = await snimki(N(1), [[1, jpg(77)]], "203.0.113.77");
proveri(r.s === 200 && vKofata(1) === 5 && pisma.at(-1).attachment.length === 1, "няма свободен номер: първата остава, новата идва с писмото");

console.log(gr ? "  " + ok + " минаха, " + gr + " FAIL" : "  " + ok + " проверки минаха — чисто");
process.exit(gr ? 1 : 0);
