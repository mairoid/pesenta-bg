// Писмото на другия ден след откъса. Нищо не се праща: fetch, базата и R2 са подменени.
// node tools/sled-demo-proba.mjs [папка за прегледа]
import { DatabaseSync } from "node:sqlite";
import { readFileSync, writeFileSync } from "node:fs";
const { SLED_DEMO_POM: pom } = await import("../worker/src/index.js");
const { sledDemoCron, sledDemoPismo } = await import("../worker/src/sled-demo.js");
let ok = 0, padna = 0;
const t = (ime, u, x) => { if (u) ok++; else { padna++; console.log("ПАДНА:", ime, x === undefined ? "" : JSON.stringify(x)); } };
const KASA = "https://pesenta-nap.pesenta-nap.workers.dev/kasa/pesen?client_reference_id=X&locale=bg&prefilled_promo_code=PESEN10";
const T = (n) => String(n).padStart(16, "a");
let prateni = [], brevoOk = true;
globalThis.fetch = async (u, o) => { prateni.push(JSON.parse(o.body)); return { ok: brevoOk, status: brevoOk ? 201 : 500, text: async () => "x" }; };
const migr = readFileSync(new URL("../worker/migracii/2026-12-22-sled-demo.sql", import.meta.url), "utf8");

function sveta(redove, { tablica = true, sales = [], bez = [] } = {}) {
  const s = new DatabaseSync(":memory:");
  s.exec(`CREATE TABLE demota(order_no TEXT PRIMARY KEY,status TEXT,token TEXT,izprateno_at TEXT);
    CREATE TABLE briefs(order_no TEXT PRIMARY KEY,created_at TEXT,vid TEXT,poleta TEXT);
    CREATE TABLE sales(order_no TEXT,customer_email TEXT,created_at TEXT);
    CREATE TABLE vaucheri(izpolzvan_order TEXT); CREATE TABLE bez_pisma(email TEXT);`);
  if (tablica) s.exec(migr);
  const r2 = {};
  redove.forEach((r, i) => {
    s.prepare("INSERT INTO demota VALUES (?,?,?,?)").run(r.no, r.status || "izprateno", T(i), r.demo);
    s.prepare("INSERT INTO briefs VALUES (?,?,?,?)").run(r.no, r.brif || "2026-12-22T08:00:00.000Z", r.vid || "пълна форма", JSON.stringify({ email: r.email, name: r.ime, plan: r.plan, event_date: r.data }));
    if (!r.bezStr) r2["demo/" + T(i) + ".json"] = JSON.stringify({ porachka: r.no, ime: r.za || "", plashtane: KASA, staraCena: "19,90 €", novaCena: r.bezOts ? "19,90 €" : "17,91 €", pct: 10, sek: 23 });
  });
  for (const x of sales) s.prepare("INSERT INTO sales VALUES (?,?,?)").run(...x);
  for (const x of bez) s.prepare("INSERT INTO bez_pisma VALUES (?)").run(x);
  const DB = { prepare: (sql) => { const st = s.prepare(sql); let a = []; const o = { bind: (...x) => (a = x, o), all: async () => ({ results: st.all(...a) }), first: async () => st.get(...a) || null, run: async () => ({ meta: { changes: Number(st.run(...a).changes) } }) }; return o; } };
  return { s, env: { DB, BREVO_API_KEY: "x", MAIL_SENDER: "sales@pesenta.bg", MAIL_SENDER_NAME: "Песента", PUBLIC_BASE: "https://proba.test", PESNI: { get: async (k) => r2[k] ? { text: async () => r2[k] } : null, put: async (k, v) => { r2[k] = v; } } } };
}
const D = "2026-12-22T10:00:00.000Z", UTRE = new Date("2026-12-23T10:17:00.000Z");
const pusni = async (w, k = UTRE) => { prateni = []; return sledDemoCron(w.env, pom, k); };
const e = (r, x) => sveta([{ no: "A", email: "k@example.com", demo: D, ...r }], x);

let w = e({ za: "Мария", ime: "Петя Иванова" }), z = await pusni(w);
t("праща едно", z.prateni === 1 && prateni.length === 1, z);
t("тема", prateni[0]?.subject === "Да довършим ли песента за Мария?", prateni[0]?.subject);
t("обръщение, цена, страница, каса с код и имейл", ["Здравей, Петя!", "17,91&nbsp;€", "19,90&nbsp;€", "−10&nbsp;%", ">PESEN10</span>", "Важи и за други песни", "Виж или промени настройките", "0:23", "https://proba.test/demo/" + T(0), "prefilled_promo_code=PESEN10", "prefilled_email=k%40example.com"].every((x) => prateni[0].htmlContent.includes(x)));
t("само до клиента", prateni[0].to.length === 1 && !prateni[0].bcc && prateni[0].replyTo.email === "sales@pesenta.bg");
z = await pusni(w); t("втори път не", prateni.length === 0, z);
for (const [ime, svyat, kogaE] of [
  ["под 24 ч", e({}), new Date("2026-12-23T09:59:00Z")], ["над 72 ч", e({}), new Date("2026-12-25T10:17:00Z")],
  ["нощем", e({}), new Date("2026-12-23T20:17:00Z")], ["без таблица", e({}, { tablica: false })],
  ["стар откъс", e({ demo: "2026-12-22T06:00:00.000Z" }), new Date("2026-12-23T08:17:00Z")],
  ["още не е пратен", e({ status: "chaka_odobrenie" })],
  ["платена", e({}, { sales: [["A", "k@example.com", D]] })],
  ["платил с друга поръчка", e({}, { sales: [["B", "K@example.com", "2026-12-23T01:00:00.000Z"]] })],
  ["без писма", e({}, { bez: ["k@example.com"] })], ["вътрешен", e({ email: "a@pesenta.bg" })], ["без имейл", e({ email: "" })],
  ["сменил е настройките, чака нов откъс", e({ brif: "2026-12-22T12:00:00.000Z" })],
  ["минал повод", e({ data: "2026-12-22" })], ["няма страница", e({ bezStr: true })]
]) { z = await pusni(svyat, kogaE); t("не праща: " + ime, prateni.length === 0 && z.prateni === 0, z); }
z = await pusni(e({ data: "2026-12-23" })); t("поводът е днес → праща", prateni.length === 1);
w = sveta([{ no: "A", email: "k@example.com", demo: D }, { no: "B", email: "K@example.com", demo: "2026-12-22T09:00:00.000Z" }]);
await pusni(w); t("две поръчки, един имейл → едно писмо", prateni.length === 1);
w = e({}); brevoOk = false; await pusni(w); const br1 = prateni.length; brevoOk = true; await pusni(w);
t("при грешка не опитва втори път и я пише", br1 === 1 && prateni.length === 0 && /Brevo HTTP 500/.test(w.s.prepare("SELECT error FROM napomnyania3").get().error));
await pusni(e({ vid: "пълна форма (EN)", za: "Anna" })); t("английско", prateni[0]?.subject === "Shall we finish the song for Anna?" && prateni[0].sender.name === "Pesenta");
const { SLED } = await import("../worker/src/ezici/sled.js"), { EZICI_PREVOD } = await import("../worker/src/ezici.js");
for (const k of EZICI_PREVOD) {
  await pusni(e({ vid: "пълна форма (" + k.toUpperCase() + ")", za: "Katrin", ime: "Anna" }));
  const p = prateni[0], h = p ? p.htmlContent.replace(/<bdi dir="ltr">|<\/bdi>/g, "") : "", tyalo = h.replace(/<title>[\s\S]*?<\/title>|ЕИК|„?Бауфизик[^<]*/g, "");
  t("на " + k, p && p.subject === SLED[k][0] && h.includes("17,91") && h.includes("PESEN10") && !/undefined|null/.test(h) && (["ru", "uk"].includes(k) || !/[а-яА-Я]/.test(tyalo)), p ? (tyalo.match(/[^<>]*[а-яА-Я][^<>]*/) || [p.subject])[0] : "няма писмо");
  if (process.argv[2]) writeFileSync(process.argv[2] + "/sled-" + k + ".html", p.htmlContent);
}
await pusni(e({ plan: "pesenVideo" })); t("с видео", prateni[0]?.htmlContent.includes("Цялата песен с видео"));
await pusni(e({ za: '<b>x</b>"' })); t("само логото и бутонът за пускане", (prateni[0].htmlContent.match(/<img/g) || []).length === 2);
await pusni(e({ bezOts: true })); t("без отстъпка: само цената", !/−10|<s |>PESEN10</.test(prateni[0].htmlContent) && prateni[0].htmlContent.includes("19,90&nbsp;€"));
t("без коледни думи", !/коле|christmas|празни/i.test(prateni[0].htmlContent));
t("екраниране", !prateni[0].htmlContent.includes("<b>x</b>"));
if (process.argv[2]) for (const ezik of ["bg", "en"]) writeFileSync(process.argv[2] + "/sled-demo-" + ezik + ".html", sledDemoPismo({ ezik, sek: 23, pct: 10, kod: "PESEN10", stara: "19,90 €", ime: ezik === "bg" ? "Петя" : "Anna", zaKogo: ezik === "bg" ? "Мария" : "Tom", stranica: "https://pesenta.bg", nastroyki: ezik === "bg" ? "https://pesenta.bg" : "", plashtane: "https://pesenta.bg", cena: "17,91 €" }).html);
console.log(ok + " минаха, " + padna + " паднаха"); process.exit(padna ? 1 : 0);
