/* Демо за НЕПЛАТЕНА поръчка (07.12.2026) — проверка без мрежа и без истински писма.
   SQLite в паметта с worker/schema.sql, R2 е Map, Brevo и Telegram са подменени през
   globalThis.fetch. Имената и адресите са измислени — репото е публично. Код 1 при FAIL.
   node tools/demo-proba.mjs */
import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";
import worker, { demoZadarzha, napomniNeplateni } from "../worker/src/index.js";
import { pratiDemo, spriDemo, demoPlatena, statusTekst } from "../worker/src/telegram.js";
import { demoMatch, handleDemo, parviKuplet } from "../worker/src/demo.js";
import { OTKAS } from "../worker/src/ezici/otkas.js";
import { EZICI_PREVOD } from "../worker/src/ezici.js";
import { demoReshenie, vtoriOtkas, demoCena, demoPismo, demoNadpis, DEMO_NA_DEN } from "./demo.mjs";

let gr = 0, ok = 0;
const proveri = (u, o, p) => { if (u) ok++; else { gr++; console.log("    ✗ " + o + (p === undefined ? "" : " → " + JSON.stringify(p))); } };
const glava = (t) => console.log("  · " + t);

const db = new DatabaseSync(":memory:");
db.exec(fs.readFileSync(new URL("../worker/schema.sql", import.meta.url), "utf8"));
function izraz(sql) {
  const st = db.prepare(sql);
  let a = [];
  const o = {
    bind(...x) { a = x; return o; },
    all: async () => ({ results: st.all(...a) }),
    first: async () => st.get(...a) || null,
    run: async () => { const r = st.run(...a); return { success: true, meta: { changes: Number(r.changes) } }; }
  };
  return o;
}
const DB = { prepare: izraz };
const red = (sql, ...a) => db.prepare(sql).get(...a);

/* R2 като Map */
const r2 = new Map();
const PESNI = {
  get: async (k) => r2.has(k) ? { text: async () => String(r2.get(k)), body: r2.get(k), size: r2.get(k).length } : null,
  head: async (k) => r2.has(k) ? { size: r2.get(k).length } : null
};

const pisma = [], tgz = [];
globalThis.fetch = async (url, opc) => {
  const u = String(url);
  if (u.includes("api.brevo.com")) { pisma.push(JSON.parse(opc.body)); return new Response(JSON.stringify({ messageId: "<proba@brevo>" }), { status: 201 }); }
  if (u.includes("api.telegram.org")) { tgz.push({ metod: u.split("/").pop(), telo: JSON.parse(opc.body) }); return new Response(JSON.stringify({ ok: true, result: { message_id: 77 } })); }
  throw new Error("неочаквана заявка: " + u);
};

const env = {
  DB, PESNI, BREVO_API_KEY: "k", MAIL_SENDER: "sales@example.test", MAIL_SENDER_NAME: "Песента",
  PUBLIC_BASE: "https://worker.example.test", NOTIFY_EMAILS: "nie@example.test",
  PAYMENT_LINK: "https://buy.stripe.com/test_pesen", PAYMENT_LINK_VIDEO: "https://buy.stripe.com/test_video",
  TELEGRAM_TOKEN: "t", TELEGRAM_WEBHOOK_SECRET: "tayna", TELEGRAM_CHAT_ID: "42"
};
const LINKS = { pesen: env.PAYMENT_LINK, video: env.PAYMENT_LINK_VIDEO };

const SEGA = Date.parse("2026-12-08T10:00:00Z");
const predi = (min) => new Date(SEGA - min * 60000).toISOString();
const RAZKAZ = "Запознахме се на морето преди десет години и оттогава всяко лято се връщаме на същия плаж в Синеморец.";
function brif(n, min, poleta, drugo) {
  const p = { email: "petya@example.test", ime: "Петя", recipient: "Иван", plan: "pesen", razkaz: RAZKAZ, ...poleta };
  db.prepare("INSERT INTO briefs (order_no, created_at, vid, povod, stilove, ezik, razkaz, poleta) VALUES (?,?,?,?,?,?,?,?)")
    .run(n, predi(min), (drugo && drugo.vid) || "пълна форма", "рожден ден", "поп", (drugo && drugo.ezik) || "Български", p.razkaz, JSON.stringify(p));
  return { order_no: n, created_at: predi(min), vid: (drugo && drugo.vid) || "пълна форма", ezik: (drugo && drugo.ezik) || "Български", razkaz: p.razkaz, poleta: p };
}
/* Продажба с всички задължителни колони, каквито и да са. */
function prodazhba(n, email, koga) {
  const kol = db.prepare("PRAGMA table_info(sales)").all().filter((c) => c.notnull && c.dflt_value === null && !c.pk);
  const st = { order_no: n, customer_email: email, created_at: koga, doc_n: Math.floor(Math.random() * 1e9) };
  for (const c of kol) if (!(c.name in st)) st[c.name] = /INT|REAL/i.test(c.type) ? 1 : "x-" + n;
  const imena = Object.keys(st);
  db.prepare("INSERT INTO sales (" + imena.join(",") + ") VALUES (" + imena.map(() => "?").join(",") + ")").run(...imena.map((i) => st[i]));
}

/* ---------- 1. Правилата: коя неплатена става за демо ---------- */
glava("правилата");
{
  const r = (min, p, d) => ({ order_no: "PSN-261208-0001", created_at: predi(min), vid: "пълна форма", ezik: "Български", razkaz: RAZKAZ, poleta: { email: "petya@example.test", razkaz: RAZKAZ, ...p }, ...d });
  proveri(demoReshenie(r(5), SEGA).reshenie === "chakay", "5 мин след брифа се чака — клиентът може още да плаща");
  proveri(demoReshenie(r(14), SEGA).reshenie === "chakay", "14 мин — още се чака");
  proveri(demoReshenie(r(15), SEGA).reshenie === "demo", "15 мин — става за демо");
  proveri(demoReshenie(r(25 * 60), SEGA).reshenie === "propusni", "над 24 часа — не");
  proveri(demoReshenie(r(30, { email: "" }), SEGA).reshenie === "propusni", "без имейл — не");
  proveri(demoReshenie(r(30, { email: "proba@pesenta.bg" }), SEGA).reshenie === "propusni", "вътрешен адрес — не");
  proveri(demoReshenie(r(30, {}, { vid: "пълна форма (EN)" }), SEGA).reshenie === "demo", "английският сайт — да (от 18.12)");
  proveri(demoReshenie(r(30, {}, { ezik: "English" }), SEGA).reshenie === "demo", "друг език — да (от 18.12)");
  proveri(demoReshenie(r(30, { plan: "pesenVideo" }, { vid: "пълна форма (EN)" }), SEGA).reshenie === "propusni" && demoReshenie(r(30, { plan: "pesenVideo" }), SEGA).reshenie === "demo", "песен с видео: от чужда форма не, от българската да");
  proveri(demoReshenie(r(30, { razkaz: "Запознахме се" }, { razkaz: "Запознахме се" }), SEGA).reshenie === "demo", "разказ от две думи — да (от 11.12 демо за всеки с имейл)");
  proveri(demoReshenie(r(30, { event_date: "2026-12-01" }), SEGA).reshenie === "propusni", "поводът мина — не");
  proveri(demoReshenie(r(30, { event_date: "2026-12-24" }), SEGA).reshenie === "demo", "поводът предстои — да");
  proveri(demoReshenie(r(30), SEGA, { platilDrug: true }).reshenie === "propusni", "платил с друга поръчка — не");
  proveri(demoReshenie(r(30), SEGA, { demoNaImeil: true }).reshenie === "propusni", "вече е получил демо — не");
  const o = (razkaz, vid) => ({ vid: vid || "пълна форма · иска откъс", razkaz });
  proveri(vtoriOtkas(o("нов"), ["стар"]) && vtoriOtkas(o("", "x"), []), "втори откъс с нов разказ — да; първи — винаги");
  proveri(!vtoriOtkas(o(" Стар "), ["стар"]) && !vtoriOtkas(o(""), ["стар"]) && !vtoriOtkas(o("нов"), ["а", "б"]) && !vtoriOtkas(o("нов", "пълна форма · започната"), ["стар"]), "същият или празен разказ, трети откъс, непоискан — не");
  proveri(demoReshenie(r(30), SEGA, { dnes: DEMO_NA_DEN + 20 }).reshenie === "demo", "таван за деня няма (от 11.12)");
  proveri(demoReshenie(r(30), SEGA, { dnes: DEMO_NA_DEN - 1 }).reshenie === "demo", "под тавана — да");
}

/* ---------- 2. Цената, писмото, надписът ---------- */
glava("писмото");
const TOKEN = "0123456789abcdef";
{
  proveri(demoCena("pesen", LINKS).kod === "PESEN10" && demoCena("pesen", LINKS).nova === "17,91 €", "песен → PESEN10, 17,91 €");
  const v = demoCena("pesenVideo", LINKS);
  proveri(v.kod === "PESENVIDEO10" && v.nova === "22,41 €" && v.link === LINKS.video, "песен с видео → PESENVIDEO10, 22,41 €, касата за видео", v);
  proveri(demoCena("pesenVideo", { pesen: LINKS.pesen, video: "" }).kod === "PESEN10", "без каса за видео → песен");

  const p = await demoPismo({ orderNo: "PSN-261208-0001", token: TOKEN, slug: "sinemorets", zaglavie: "Синеморец <3", ime: "Петя", zaKogo: "Иван",
    sek: 24.4, plan: "pesen", email: "petya@example.test", links: LINKS, base: env.PUBLIC_BASE });
  proveri(p.url.includes("prefilled_promo_code=PESEN10") && p.url.includes("client_reference_id=PSN-261208-0001") && p.url.includes("prefilled_email=petya%40example.test"), "линкът носи кода, номера и имейла", p.url);
  proveri(!JSON.stringify(p.meta).includes("example.test") || !JSON.stringify(p.meta).includes("petya"), "в данните на страницата няма имейл");
  proveri(!/petya/.test(JSON.stringify(p.meta)), "в данните на страницата няма имейл (2)");
  proveri(p.html.includes("Здравей, Петя.") && p.html.includes("Песента за Иван вече звучи"), "обръщение и за кого (нов вид 11.12)");
  proveri(p.html.includes("Синеморец &lt;3") && !p.html.includes("Синеморец <3"), "заглавието е обезопасено");
  proveri(p.html.includes(env.PUBLIC_BASE + "/demo/" + TOKEN), "картата води към страницата с плейъра");
  proveri(p.html.includes("Хайде да я запеем!") && p.html.includes("<s ") && p.html.includes("19,90&nbsp;€") && p.html.includes("17,91&nbsp;€"), "стара и нова цена, неразделими");
  proveri(/>PESEN10<\/span><span[^>]*>&nbsp;&nbsp;−10&nbsp;%</.test(p.html) && p.html.includes("Важи и за други песни") && p.html.includes("min-width:56px") && p.html.includes("mail-play.png") && !p.html.includes("&#9654;</div>") && !p.html.includes("36px"), "на телефон: кодът неразделим, бутонът с твърд размер, тесни полета");
  proveri(demoCena("pesen", LINKS, 20).kod === "PRIYATELI20" && demoCena("pesen", LINKS, 20).nova === "15,92 €" && demoCena("pesenVideo", LINKS, 20).kod === "PRIYATELI20" && demoCena("pesenVideo", LINKS, 20).nova === "19,92 €" && demoCena("pesenVideo", LINKS, 20).link === LINKS.video, "20 %: песен → 15,92 €; с видео → 19,92 €, един код");
  const p20 = await demoPismo({ orderNo: "PSN-261208-0001", token: TOKEN, slug: "sinemorets", zaglavie: "С", ime: "Петя", zaKogo: "Иван", sek: 24, plan: "pesen", email: "petya@example.test", links: LINKS, base: env.PUBLIC_BASE, pct: 20 });
  proveri(p20.url.includes("prefilled_promo_code=PRIYATELI20") && p20.html.includes("15,92&nbsp;€") && />PRIYATELI20<\/span><span[^>]*>&nbsp;&nbsp;−20&nbsp;%</.test(p20.html) && !p20.html.includes("Важи и за други") && p20.pismo.kod === "PRIYATELI20" && p20.meta.pct === 20, "писмото с 20 %: код, цена, хапче");
  const p0 = await demoPismo({ orderNo: "PSN-261208-0001", token: TOKEN, slug: "sinemorets", zaglavie: "С", ime: "Петя", zaKogo: "Иван", sek: 24, plan: "pesen", email: "petya@example.test", links: LINKS, base: env.PUBLIC_BASE, pct: 0 });
  proveri(!p0.url.includes("prefilled_promo_code") && p0.html.includes("19,90&nbsp;€") && !p0.html.includes("<s ") && !/PESEN10|PRIYATELI20|Кодът е вече/.test(p0.html) && p0.pismo.kod === "" && p0.meta.pct === 0 && p0.meta.staraCena === p0.meta.novaCena, "писмото без отстъпка: пълна цена, без код, без задраскване");
  const v0 = demoCena("pesenVideo", LINKS, 0);
  proveri(v0.nova === "24,90 €" && v0.kod === "" && v0.link === LINKS.video, "без отстъпка и за видео: 24,90 €");
  proveri(demoCena("pesen", LINKS).pct === 10 && demoCena("pesen", LINKS, null).pct === 10, "без pct → 10 % както досега");
  const v20 = await demoPismo({ orderNo: "PSN-261208-0002", token: TOKEN, slug: "a", zaglavie: "А", sek: 20, plan: "pesenVideo", email: "a@example.test", links: LINKS, base: env.PUBLIC_BASE, pct: 20 });
  proveri(v20.url.startsWith(LINKS.video) && v20.url.includes("prefilled_promo_code=PRIYATELI20") && v20.html.includes("24,90&nbsp;€") && v20.html.includes("19,92&nbsp;€"), "видео с 20 % → PRIYATELI20, 19,92 €, касата за видео");
  proveri((p.html.match(/Хайде да я запеем!/g) || []).length === 1 && (p.html.match(/href="https:\/\/buy\.stripe/g) || []).length === 1 && !/Плащам/.test(p.html), "един бутон за плащане");
  proveri(p.html.includes("logo-mail-v1-podpis.png") && p.html.includes(">Миро<") && p.html.includes("#E8C27A") && !p.html.includes("#D2577F"), "луксозният шаблон: логото, златният подпис, без старото цикламено");
  proveri(!/реакци|снимай/i.test(p.html), "без молба за реакция");
  proveri(p.fail === "sinemorets-pripev.mp3" && p.pismo.to === "petya@example.test" && p.pismo.order_no === "PSN-261208-0001", "прикачено име и получател");
  proveri(!/%|процент/.test(p.subject), "без процент в темата", p.subject);
  const v2 = await demoPismo({ orderNo: "PSN-261208-0002", token: TOKEN, slug: "a", zaglavie: "А", sek: 20, plan: "pesenVideo", email: "a@example.test", links: LINKS, base: env.PUBLIC_BASE });
  proveri(v2.html.includes("PESENVIDEO10") && v2.html.includes("24,90&nbsp;€") && v2.html.includes("22,41&nbsp;€") && v2.url.startsWith(LINKS.video), "песен с видео: друг код, цена и каса");
  let hv = "";
  try { await demoPismo({ orderNo: "PSN-261208-0002", token: TOKEN, slug: "a", zaglavie: "А", sek: 42, plan: "pesen", email: "a@example.test", links: LINKS, base: "x" }); } catch (e) { hv = e.message; }
  proveri(/между 12 и 30/.test(hv), "демо от 42 s се отказва", hv);
  hv = "";
  try { await demoPismo({ orderNo: "PSN-261208-0002", token: TOKEN, slug: "Лошо име", zaglavie: "А", sek: 20, plan: "pesen", email: "a@example.test", links: LINKS, base: "x" }); } catch (e) { hv = e.message; }
  proveri(/slug/.test(hv), "име на файл с кирилица се отказва", hv);

  const n = demoNadpis({ orderNo: "PSN-261208-0001", ime: "Петя", zaKogo: "Иван", povod: "рожден ден", minuti: 22, provereno: "12:00", zaglavie: "Синеморец", sek: 24,
    izbrana: 2, kod: "PESEN10", staraCena: "19,90 €", novaCena: "17,91 €", email: "petya@example.test", krediti: 21 });
  proveri(n.startsWith("🟡 НЕПЛАТЕНА ПОРЪЧКА · PSN-261208-0001") && n.includes("НЕ е платил"), "надписът в Telegram започва с НЕПЛАТЕНА ПОРЪЧКА", n.slice(0, 60));
  proveri(n.length <= 1024, "надписът се побира в Telegram");
}

/* Слага демо в „базата“ и „R2“, готово за „Прати“. */
async function gotovoDemo(n, token, email, plan) {
  const p = await demoPismo({ orderNo: n, token, slug: "pesen", zaglavie: "Песен", ime: "Петя", zaKogo: "Иван", sek: 22, plan: plan || "pesen", email, links: LINKS, base: env.PUBLIC_BASE });
  r2.set("demo/" + token + ".mp3", "MP3MP3MP3");
  r2.set("demo/" + token + ".json", JSON.stringify(p.meta));
  r2.set("demo/" + token + ".pismo.json", JSON.stringify(p.pismo));
  db.prepare("INSERT INTO demota (order_no, status, email, token, kod, created_at, updated_at) VALUES (?,?,?,?,?,?,?)")
    .run(n, "chaka_odobrenie", email, token, p.kod, predi(10), predi(10));
  return p;
}
const st = (n) => (red("SELECT status FROM demota WHERE order_no=?", n) || {}).status;

/* ---------- 3. „Прати“: тръгва само до имейла от брифа и само ако не е платено ---------- */
glava("бутонът „Прати демото“");
{
  brif("PSN-261208-1001", 40);
  await gotovoDemo("PSN-261208-1001", "aaaaaaaaaaaaaaa1", "petya@example.test");
  const r = await pratiDemo(env, "PSN-261208-1001");
  proveri(r.ok && pisma.length === 1, "писмото тръгва веднъж", r);
  const m = pisma[0] || {};
  proveri(m.to && m.to[0].email === "petya@example.test", "до имейла от брифа");
  proveri(m.attachment && m.attachment[0].url === env.PUBLIC_BASE + "/demo/aaaaaaaaaaaaaaa1.mp3" && m.attachment[0].name === "pesen-pripev.mp3", "прикачен е припевът", m.attachment);
  proveri(m.bcc && m.bcc[0].email === "nie@example.test" && m.tags[0] === "demo", "скрито копие до нас");
  proveri(st("PSN-261208-1001") === "izprateno", "състоянието е izprateno");
  proveri(red("SELECT ok FROM napomnyania WHERE order_no=?", "PSN-261208-1001").ok === 0 && red("SELECT ok FROM napomnyania2 WHERE order_no=?", "PSN-261208-1001").ok === 0, "двете напомняния са спрени");
  const r2x = await pratiDemo(env, "PSN-261208-1001");
  proveri(!r2x.ok && /Вече е/.test(r2x.kratko) && pisma.length === 1, "второ натискане не праща пак", r2x);

  /* платена, докато демото чака */
  brif("PSN-261208-1002", 40, { email: "mira@example.test" });
  await gotovoDemo("PSN-261208-1002", "aaaaaaaaaaaaaaa2", "mira@example.test");
  prodazhba("PSN-261208-1002", "mira@example.test", predi(3));
  const rp = await pratiDemo(env, "PSN-261208-1002");
  proveri(!rp.ok && /платена/.test(rp.kratko) && pisma.length === 1, "платена междувременно → нищо не тръгва", rp);
  proveri(st("PSN-261208-1002") === "platena", "състоянието е platena");

  /* платил с ДРУГА поръчка от същия имейл */
  brif("PSN-261208-1003", 40, { email: "dora@example.test" });
  await gotovoDemo("PSN-261208-1003", "aaaaaaaaaaaaaaa3", "dora@example.test");
  prodazhba("PSN-261208-9999", "Dora@Example.test", predi(5));
  const rd = await pratiDemo(env, "PSN-261208-1003");
  proveri(!rd.ok && /друга поръчка/.test(rd.kratko) && pisma.length === 1, "платил с друга поръчка → нищо не тръгва", rd);

  /* писмото е до друг адрес */
  brif("PSN-261208-1004", 40, { email: "nina@example.test" });
  await gotovoDemo("PSN-261208-1004", "aaaaaaaaaaaaaaa4", "chuzhd@example.test");
  const rc = await pratiDemo(env, "PSN-261208-1004");
  proveri(!rc.ok && /не е имейлът от брифа/.test(rc.kratko) && pisma.length === 1 && st("PSN-261208-1004") === "greshka", "чужд получател → нищо не тръгва", rc);

  /* липсва MP3 */
  brif("PSN-261208-1005", 40, { email: "olya@example.test" });
  await gotovoDemo("PSN-261208-1005", "aaaaaaaaaaaaaaa5", "olya@example.test");
  r2.delete("demo/aaaaaaaaaaaaaaa5.mp3");
  const rm = await pratiDemo(env, "PSN-261208-1005");
  proveri(!rm.ok && /липсва демото/.test(rm.kratko) && pisma.length === 1, "без MP3 в R2 → нищо не тръгва", rm);

  /* поръчка без бриф: само пробна и само до нас */
  await gotovoDemo("PSN-261208-1006", "aaaaaaaaaaaaaaa6", "nikoy@example.test");
  const rb = await pratiDemo(env, "PSN-261208-1006");
  proveri(!rb.ok && /няма бриф/.test(rb.kratko) && pisma.length === 1, "без бриф → нищо не тръгва", rb);
  await gotovoDemo("PSN-991231-0001", "aaaaaaaaaaaaaaa7", "nie@example.test");
  const rpr = await pratiDemo(env, "PSN-991231-0001");
  proveri(rpr.ok && pisma.length === 2 && pisma[1].to[0].email === "nie@example.test" && !pisma[1].bcc, "пробна поръчка → само до нас", rpr);
  proveri(!red("SELECT 1 AS x FROM napomnyania WHERE order_no=?", "PSN-991231-0001"), "пробната не пише в напомнянията");

  /* „Не пращай“ */
  brif("PSN-261208-1007", 40, { email: "raya@example.test" });
  await gotovoDemo("PSN-261208-1007", "aaaaaaaaaaaaaaa8", "raya@example.test");
  const rs = await spriDemo(DB, "PSN-261208-1007", new Date().toISOString());
  proveri(rs.ok && st("PSN-261208-1007") === "spryano" && pisma.length === 2, "„Не пращай“ → spryano, без писмо", rs);
  proveri(!(await pratiDemo(env, "PSN-261208-1007")).ok && pisma.length === 2, "след „Не пращай“ „Прати“ не минава");
  proveri(await demoPlatena(DB, "PSN-261208-1007", "raya@example.test", predi(40)) === "", "неплатена се вижда като неплатена");
}

/* ---------- 4. Натискането през /telegram ---------- */
glava("webhook-ът на Telegram");
{
  brif("PSN-261208-2001", 40, { email: "vili@example.test" });
  await gotovoDemo("PSN-261208-2001", "bbbbbbbbbbbbbbb1", "vili@example.test");
  const natisni = (data, ot) => worker.fetch(new Request("https://w/telegram", {
    method: "POST", headers: { "X-Telegram-Bot-Api-Secret-Token": "tayna", "content-type": "application/json" },
    body: JSON.stringify({ callback_query: { id: "1", from: { id: ot }, data, message: { message_id: 5, chat: { id: 42 },
      reply_markup: { inline_keyboard: [[{ text: "👁", url: "https://x" }], [{ text: "✓", callback_data: data }]] } } } })
  }), env, { waitUntil() {} });
  const predi1 = pisma.length;
  await natisni("dprati:PSN-261208-2001", 999);
  proveri(pisma.length === predi1 && st("PSN-261208-2001") === "chaka_odobrenie", "чужд човек не може да прати");
  tgz.length = 0;
  await natisni("dprati:PSN-261208-2001", 42);
  proveri(pisma.length === predi1 + 1 && st("PSN-261208-2001") === "izprateno", "Мирослав натиска → писмото тръгва");
  const izch = tgz.find((t) => t.metod === "editMessageReplyMarkup");
  proveri(izch && JSON.stringify(izch.telo.reply_markup) === JSON.stringify({ inline_keyboard: [[{ text: "👁", url: "https://x" }]] }), "бутоните за пращане изчезват, връзките остават");
  proveri(tgz.some((t) => t.metod === "sendMessage" && /демото е пратено до vili@example\.test/.test(t.telo.text)), "потвърждение в чата");
}

/* ---------- 5. Напомнянето изчаква демото ---------- */
glava("напомнянето и демото");
{
  const s = new Date(SEGA);
  const sloz = (n, status, min) => db.prepare("INSERT OR REPLACE INTO demota (order_no, status, created_at, updated_at) VALUES (?,?,?,?)").run(n, status, predi(min), predi(min));
  sloz("PSN-261208-3001", "generira", 20);
  proveri(await demoZadarzha(DB, "PSN-261208-3001", s) === true, "прави се → напомнянето чака");
  sloz("PSN-261208-3001", "chaka_odobrenie", 5 * 60);
  proveri(await demoZadarzha(DB, "PSN-261208-3001", s) === true, "чака „Прати“ от 5 часа → още чака");
  sloz("PSN-261208-3001", "chaka_odobrenie", 7 * 60);
  proveri(await demoZadarzha(DB, "PSN-261208-3001", s) === false, "никой не е натиснал 7 часа → напомнянето тръгва");
  sloz("PSN-261208-3001", "izprateno", 30 * 60);
  proveri(await demoZadarzha(DB, "PSN-261208-3001", s) === true, "пратено демо → напомняне няма");
  sloz("PSN-261208-3001", "spryano", 20);
  proveri(await demoZadarzha(DB, "PSN-261208-3001", s) === false, "„Не пращай“ → напомнянето си върви");
  sloz("PSN-261208-3001", "propusnato", 20);
  proveri(await demoZadarzha(DB, "PSN-261208-3001", s) === false, "пропусната → напомнянето си върви");
  proveri(await demoZadarzha(DB, "PSN-261208-3002", s) === false, "без демо → напомнянето си върви");
  proveri(await demoZadarzha({ prepare() { throw new Error("no such table: demota"); } }, "PSN-261208-3001", s) === false, "база без таблицата → напомнянето си върви");

  /* през истинския cron: 12:00 българско време, бриф от преди 3 часа */
  db.exec("DELETE FROM briefs; DELETE FROM napomnyania; DELETE FROM napomnyania2; DELETE FROM demota; DELETE FROM sales;");
  brif("PSN-261208-4001", 180, { email: "ema@example.test" });
  brif("PSN-261208-4002", 180, { email: "yana@example.test" });
  sloz("PSN-261208-4001", "chaka_odobrenie", 150);
  const pr = pisma.length;
  const rez = await napomniNeplateni(env, s);
  proveri(rez.prateni === 1 && pisma.length === pr + 1 && pisma[pr].to[0].email === "yana@example.test", "напомняне получава само поръчката без чакащо демо", rez);
  proveri(!red("SELECT 1 AS x FROM napomnyania WHERE order_no=?", "PSN-261208-4001"), "за чакащата не се записва решение — ще се гледа пак");
}

/* ---------- 6. Страницата и прегледът на писмото ---------- */
glava("страницата /demo");
{
  proveri(demoMatch("/demo/" + TOKEN).mp3 === false && demoMatch("/demo/" + TOKEN + ".mp3").mp3 === true && demoMatch("/demo/" + TOKEN + "/pismo").pismo === true, "трите адреса се разпознават");
  proveri(demoMatch("/demo/" + TOKEN + "/drugo") === null && demoMatch("/demo/xyz") === null, "друго не минава");
  const p = await gotovoDemo("PSN-261208-5001", "ccccccccccccccc1", "petya@example.test");
  const o = await worker.fetch(new Request("https://w/demo/ccccccccccccccc1/pismo"), env, { waitUntil() {} });
  const t = await o.text();
  proveri(o.status === 200 && t.includes("НЕПЛАТЕНА поръчка PSN-261208-5001") && t.includes("Хайде да я запеем!"), "прегледът показва писмото с лента „НЕПЛАТЕНА“");
  proveri(/noindex/.test(o.headers.get("X-Robots-Tag") || ""), "прегледът е noindex");
  proveri(t.indexOf("petya@example.test") === -1 || t.indexOf("petya@example.test") > t.indexOf("</div>"), "лентата не показва адреса на клиента");
  const s1 = await handleDemo(new Request("https://w/demo/ccccccccccccccc1"), env, demoMatch("/demo/ccccccccccccccc1"));
  const st1 = await s1.text();
  proveri(s1.status === 200 && st1.includes("17,91 €") && st1.includes("prefilled_promo_code=PESEN10") && !st1.includes("petya"), "страницата с плейъра: цената с кода, без имейл");
  const s2 = await worker.fetch(new Request("https://w/demo/dddddddddddddddd/pismo"), env, { waitUntil() {} });
  proveri(s2.status === 404, "непознат токен → 404");
  void p;
}

/* ---------- 7. От телефона: бележки към неплатени, „Пробвай пак“, /status (09.12.2026) ---------- */
glava("бележки към неплатени, „Пробвай пак“, /status");
{
  db.exec("DELETE FROM briefs; DELETE FROM demota; DELETE FROM sales; DELETE FROM odobrenia;");
  const pishi = (text, reply, ot) => worker.fetch(new Request("https://w/telegram", {
    method: "POST", headers: { "X-Telegram-Bot-Api-Secret-Token": "tayna", "content-type": "application/json" },
    body: JSON.stringify({ message: { message_id: 9, chat: { id: ot || 42 }, text, ...(reply ? { reply_to_message: { text: reply } } : {}) } })
  }), env, { waitUntil() {} });
  const natisni = (data) => worker.fetch(new Request("https://w/telegram", {
    method: "POST", headers: { "X-Telegram-Bot-Api-Secret-Token": "tayna", "content-type": "application/json" },
    body: JSON.stringify({ callback_query: { id: "1", from: { id: 42 }, data, message: { message_id: 5, chat: { id: 42 }, reply_markup: { inline_keyboard: [[{ text: "↻", callback_data: data }]] } } } })
  }), env, { waitUntil() {} });
  const otg = () => (tgz.filter((t) => t.metod === "sendMessage").pop() || { telo: {} }).telo.text || "";
  const dm = (n) => red("SELECT status, belezhka, belezhka_at, updated_at, email FROM demota WHERE order_no=?", n) || {};
  const sloz = (n, status, min, greshka) => db.prepare("INSERT OR REPLACE INTO demota (order_no, status, greshka, created_at, updated_at) VALUES (?,?,?,?,?)")
    .run(n, status, greshka || null, predi(min), predi(min));

  /* точно случаят от 09.12: „Направи демо и 10%“ без Reply, нищо отворено */
  brif("PSN-261209-6001", 120, { email: "toni@example.test" });
  sloz("PSN-261209-6001", "propusnato", 60, "брифът е без история");
  tgz.length = 0;
  await pishi("Направи демо и 10%");
  proveri(/Не знам за коя поръчка/.test(otg()) && /\/status/.test(otg()) && dm("PSN-261209-6001").status === "propusnato", "без Reply и без номер: казва как, нищо не пипа", otg());

  /* Reply под „без демо“ → iskano, текстът е запазен, напомнянето изчаква */
  await pishi("Направи демо и 10%", "🟡 НЕПЛАТЕНА PSN-261209-6001: без демо — брифът е без история");
  const d1 = dm("PSN-261209-6001");
  proveri(d1.status === "iskano" && /\|опит 1\|propusnato\] Направи демо и 10%$/.test(d1.belezhka || ""), "Reply под „без демо“ → iskano с бележката", d1);
  proveri(/Записах/.test(otg()) && /НЕПЛАТЕНА/.test(otg()) && /без твоя бутон/.test(otg()), "отговорът казва какво следва", otg());
  proveri(await demoZadarzha(DB, "PSN-261209-6001", new Date()) === true, "поискано демо → напомнянето изчаква");
  await pishi("сестра му е, за рождения ден", "🟡 НЕПЛАТЕНА PSN-261209-6001: без демо");
  proveri((dm("PSN-261209-6001").belezhka || "").split("\n").length === 2 && /\|iskano\] сестра му/.test(dm("PSN-261209-6001").belezhka), "втора бележка се трупа, не заменя");

  /* номер в текста, поръчка без ред в demota (отсята по правилата, автоматът не е писал) */
  brif("PSN-261209-6002", 200, { email: "kalin@example.test", razkaz: "кратко" });
  await pishi("PSN-261209-6002 направи демо, за брат му е");
  proveri(dm("PSN-261209-6002").status === "iskano" && dm("PSN-261209-6002").email === "kalin@example.test", "номер в текста, без ред → нов ред iskano с имейла от брифа", dm("PSN-261209-6002"));
  await pishi("PSN-261209-6999 направи демо");
  proveri(/Няма поръчка PSN-261209-6999/.test(otg()) && !dm("PSN-261209-6999").status, "без бриф → отказ, без ред", otg());
  brif("PSN-261209-6003", 200, { email: "platil@example.test" });
  prodazhba("PSN-261209-6003", "platil@example.test", predi(30));
  await pishi("PSN-261209-6003 направи демо");
  proveri(/платена/.test(otg()) && !dm("PSN-261209-6003").status, "платена → демо не се иска", otg());

  /* бележка под демо, което чака „Прати“: състоянието и часът остават */
  brif("PSN-261209-6004", 90, { email: "albena@example.test" });
  await gotovoDemo("PSN-261209-6004", "eeeeeeeeeeeeeee1", "albena@example.test");
  const predi4 = dm("PSN-261209-6004").updated_at;
  await pishi("вземи другата версия", "🟡 НЕПЛАТЕНА ПОРЪЧКА · PSN-261209-6004\nДемо за одобрение.");
  const d4 = dm("PSN-261209-6004");
  proveri(d4.status === "chaka_odobrenie" && d4.updated_at === predi4 && /\|chaka_odobrenie\] вземи другата версия/.test(d4.belezhka || ""), "бележка под чакащо демо: трупа се, състоянието не се пипа", d4);
  proveri(/преправи демото/.test(otg()), "отговорът казва, че ще дойде ново демо", otg());
  db.exec("DELETE FROM demota WHERE order_no='PSN-261209-6001' OR order_no='PSN-261209-6002'");
  await pishi("по-късо да е");
  proveri(/по-късо да е/.test(dm("PSN-261209-6004").belezhka || ""), "без Reply, едно-единствено чакащо демо → бележката е за него");

  /* пратено демо: бележка вече не помага */
  sloz("PSN-261209-6005", "izprateno", 30);
  await pishi("смени припева", "PSN-261209-6005");
  proveri(/бележка вече не помага/.test(otg()) && !dm("PSN-261209-6005").belezhka, "пратено демо не приема бележка", otg());

  /* чужд човек */
  sloz("PSN-261209-6006", "propusnato", 30);
  await pishi("направи демо", "PSN-261209-6006", 999);
  proveri(dm("PSN-261209-6006").status === "propusnato", "съобщение от друг чат не прави нищо");

  /* платените продължават по стария път */
  db.prepare("INSERT INTO odobrenia (order_no, status, opiti, created_at, updated_at) VALUES (?,?,?,?,?)").run("PSN-261209-7001", "chaka_izbor", 1, predi(20), predi(20));
  await pishi("по-бавно темпо", "🎵 PSN-261209-7001");
  proveri(/\|опит 1\|chaka_izbor\] по-бавно темпо/.test((red("SELECT belezhka FROM odobrenia WHERE order_no=?", "PSN-261209-7001") || {}).belezhka || "") && !dm("PSN-261209-7001").status, "бележка към платена отива в odobrenia, не в demota");

  /* „Пробвай пак“ */
  sloz("PSN-261209-6007", "padna", 10, "The operation was aborted due to timeout");
  tgz.length = 0;
  await natisni("dpak:PSN-261209-6007");
  proveri(dm("PSN-261209-6007").status === "povtori" && /праща демото пак/.test(otg()), "„Пробвай пак“: padna → povtori", otg());
  proveri(await demoZadarzha(DB, "PSN-261209-6007", new Date()) === true, "чака ново пращане → напомнянето изчаква");
  await natisni("dpak:PSN-261209-6007");
  proveri(dm("PSN-261209-6007").status === "povtori" && tgz.some((t) => t.metod === "answerCallbackQuery" && /Вече е/.test(t.telo.text)), "второ натискане не прави нищо");
  sloz("PSN-261209-6008", "padna", 10, "timeout");
  await natisni("dspri:PSN-261209-6008");
  proveri(dm("PSN-261209-6008").status === "spryano", "„Без демо“ под паднало пращане → spryano");
  await pishi("пробвай пак", "⚠ НЕПЛАТЕНА PSN-261209-6008: демото е готово");
  proveri(dm("PSN-261209-6008").status === "iskano", "Reply под спряно → iskano (автоматът го праща наново)");

  /* /status — брои от истинския час, затова редовете за него са „отпреди малко“ */
  db.prepare("UPDATE demota SET zaglavie='Песен' WHERE order_no='PSN-261209-6004'").run();
  db.prepare("UPDATE demota SET updated_at=? WHERE order_no='PSN-261209-6006'").run(new Date(Date.now() - 3600e3).toISOString());
  tgz.length = 0;
  await pishi("/status");
  const s = otg();
  proveri(/Състояние/.test(s) && /PSN-261209-7001 — чака избор на версия/.test(s), "/status: отворените платени", s);
  proveri(/PSN-261209-6004 „Песен“ — чака „Прати“/.test(s) && /PSN-261209-6007 — чака ново пращане/.test(s) && /PSN-261209-6008 — поискано от теб/.test(s), "/status: демата и какво чакат", s);
  proveri(/БЕЗ ДЕМО/.test(s) && /PSN-261209-6006 — пропусната от автомата/.test(s), "/status: пропуснатите за деня", s);
  proveri(!/example\.test/.test(s), "/status не показва имейли");
  const st2 = await statusTekst({ prepare() { throw new Error("no such table"); } }, new Date());
  proveri(/няма отворени/.test(st2) && /нищо не чака/.test(st2), "/status върху празна база не гърми");
  await pishi("/drugo");
  proveri(/Знам само \/status/.test(otg()), "непозната команда → казва какво знае");

  /* правилата, когато Мирослав сам го иска */
  const r = (min, p, d) => ({ order_no: "PSN-261209-0001", created_at: predi(min), vid: "пълна форма", ezik: "Български", razkaz: RAZKAZ, poleta: { email: "petya@example.test", razkaz: RAZKAZ, ...p }, ...d });
  const I = { poIskane: true };
  proveri(demoReshenie(r(5), SEGA, I).reshenie === "demo", "поискано: не чака 15-те минути");
  proveri(demoReshenie(r(30, { razkaz: "две думи" }, { razkaz: "две думи" }), SEGA, I).reshenie === "demo", "поискано: къс разказ не спира");
  proveri(demoReshenie(r(30 * 60), SEGA, I).reshenie === "demo" && demoReshenie(r(170 * 60), SEGA, I).reshenie === "propusni", "поискано: до една седмица, после не");
  proveri(demoReshenie(r(30), SEGA, { ...I, demoNaImeil: true, dnes: DEMO_NA_DEN }).reshenie === "demo", "поискано: таванът за деня и „едно на адрес“ не спират");
  proveri(demoReshenie(r(30), SEGA, { ...I, platilDrug: true }).reshenie === "propusni", "поискано, но вече платил → не");
  proveri(demoReshenie(r(30, { email: "" }), SEGA, I).reshenie === "propusni", "поискано, но без имейл → не");
  proveri(demoReshenie(r(30, {}, { ezik: "English" }), SEGA, I).reshenie === "demo", "поискано, на друг език → да");
}

glava("страницата с откъса, вариант Б (OTKAS_VARIANT)");
{
  const K = "[Intro]\nЕй!\n\n[Verse 1]\nПърви ред\nвтори ред (тихо)\nтрети <b>ред</b>\nчетвърти\nпети\n\n[Chorus]\nпее се\nпак се пее\nи пак\n\n[Verse 2]\nдруго\nи друго\nи трето\n\n[Chorus]\nпее се\nпак се пее\nи пак";
  proveri(parviKuplet(K).join("|") === "Първи ред|втори ред|трети <b>ред</b>|четвърти", "куплетът: 4 реда, без етикети и бележки", parviKuplet(K));
  const bez = "пее се\nпак се пее\nи пак\n\nпърво\nвторо\nтрето\n\nпее се\nпак се пее\nи пак";
  proveri(parviKuplet(bez).join("|") === "първо|второ|трето", "без етикети: повтореният припев не минава за куплет", parviKuplet(bez));
  const gol = "Куплет 1\nа едно\nа две\nа три\n\nПрипев:\nб едно\nб две\nб три\n\nКуплет 2\nв едно\nв две\nв три";
  proveri(parviKuplet(gol).join("|") === "а едно|а две|а три", "„Куплет 1“ без скоби не е стих", parviKuplet(gol));
  proveri(parviKuplet(gol.replace(/^[\s\S]*?\n\n/, "") + "\n\nг едно\nг две\nг три")[0] === "в едно", "„Припев:“ без скоби не минава за куплет");
  proveri(parviKuplet("един ред").length === 0 && parviKuplet(null).length === 0, "няма сигурен куплет → празно");
  const T = "abababababababab", papka = (o) => r2.set("demo/" + T + ".json", JSON.stringify({ zaglavie: "Проба", porachka: "PSN-X", staraCena: "19,90 €", novaCena: "17,91 €", pct: 10, plashtane: "https://pesenta-nap.pesenta-nap.workers.dev/kasa/pesen?prefilled_promo_code=PESEN10", ...o }));
  const str = async (v, suno) => (await handleDemo(new Request("https://w/demo/" + T), { ...env, OTKAS_VARIANT: v, DB: { prepare: () => ({ bind: () => ({ first: async () => ({ tekst: K, suno_v1: suno }) }) }) } }, demoMatch("/demo/" + T))).text();
  papka({});
  const h = await str("b", "s1");
  proveri(h.includes("Вземи цялата песен") && h.includes("Същата песен") && h.includes("А ето как започва") && h.includes("трети &lt;b&gt;ред") && !h.includes("Хайде да я запеем"), "Б: бутон, куплет, екраниран текст");
  proveri(!(await str("b", null)).includes("Същата песен") && !(await str("b", null)).includes("А ето как започва"), "Б: сменени настройки → без „същата песен“ и без стария куплет");
  proveri((await str("", "s1")).includes("Хайде да я запеем"), "празен вариант → старата страница");
  papka({ plashtane: "https://pesenta-nap.pesenta-nap.workers.dev/kasa/pesenVideo" });
  proveri((await str("b", "s1")).includes("Вземи песента и видеото"), "Б: поръчка с видео → бутонът го казва");
  for (const e of ["en", ...EZICI_PREVOD]) {
    papka({ ezik: e });
    const n = OTKAS[e], x = (await str("b", "s1")).replace(/<bdi dir="ltr">|<\/bdi>/g, ""), y = (await str("b", null)).replace(/<bdi dir="ltr">|<\/bdi>/g, ""), tyalo = x.slice(x.indexOf("<main"), x.indexOf("<script>"));
    const chuzhdo = tyalo.replace(/<p [^>]*class="kt"[\s\S]*?<\/p>/, "").replace(/>Проба</, "><").replace(/PSN-X/, "");
    proveri(n && n.length === 10 && [0, 1, 2, 3, 4, 5, 7, 8, 9].every((i) => x.includes(n[i])) && x.includes("−10 % · PESEN10") && y.includes(n[6]) && !y.includes(n[3]) && !x.includes("undefined"), "Б на " + e + ": всички текстове");
    proveri(["ru", "uk"].includes(e) || !/[а-яА-Я]/.test(chuzhdo), "Б на " + e + ": няма български");
  }
  papka({ ezik: "de", plashtane: "https://pesenta-nap.pesenta-nap.workers.dev/kasa/pesenVideo" });
  proveri((await str("b", "s1")).includes("Singen wir es ganz!"), "чужд език с видео → старата страница");
  papka({ ezik: "de" });
  proveri((await str("", "s1")).includes("Singen wir es ganz!"), "чужд език, празен вариант → старата страница");
  proveri(parviKuplet("Refrain:\na\nb\nc\n\nStrophe 1\nd\ne\nf\n\nStrophe 2\ng\nh\ni")[0] === "d", "етикети без скоби на немски");
}

console.log(gr ? "FAIL: " + gr + " паднаха, " + ok + " минаха" : "OK: " + ok + " проверки");
process.exit(gr ? 1 : 0);
