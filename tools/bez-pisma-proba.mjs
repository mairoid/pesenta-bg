// „Не искам такива писма“, броенето на бутоните в писмата и думите в напомнянията. Без мрежа.
// node tools/bez-pisma-proba.mjs
import { DatabaseSync } from "node:sqlite";
import worker, { signedToken, napomnyanePismo } from "../worker/src/index.js";
import { handleBezPisma, vrazkaBezPisma, bezPismaTekst } from "../worker/src/bez-pisma.js";
import { handleKasa } from "../worker/src/kasa.js";
import { EZICI_PREVOD, tekstove } from "../worker/src/ezici.js";
import { tekstOt } from "../worker/src/pismo-toplo.js";
let ok = 0, padna = 0;
const t = (ime, u, x) => { if (u) ok++; else { padna++; console.log("ПАДНА:", ime, x === undefined ? "" : JSON.stringify(x)); } };
const s = new DatabaseSync(":memory:");
s.exec("CREATE TABLE briefs(order_no TEXT PRIMARY KEY, vid TEXT, poleta TEXT); CREATE TABLE bez_pisma(email TEXT PRIMARY KEY, created_at TEXT NOT NULL, prichina TEXT); CREATE TABLE sabitiya(id INTEGER PRIMARY KEY, ts TEXT, ime TEXT, stranica TEXT, detail TEXT)");
s.prepare("INSERT INTO briefs VALUES (?,?,?)").run("PSN-261222-0001", "пълна форма", JSON.stringify({ email: " Klient@Example.com " }));
s.prepare("INSERT INTO briefs VALUES (?,?,?)").run("PSN-261222-0002", "пълна форма (AR)", JSON.stringify({ email: "ar@example.com" }));
const DB = { prepare: (q) => { const st = s.prepare(q); let a = []; const o = { bind: (...x) => (a = x, o), first: async () => st.get(...a) || null, all: async () => ({ results: st.all(...a) }), run: async () => ({ meta: { changes: Number(st.run(...a).changes) } }) }; return o; } };
const env = { DB, AUDIT_TOKEN: "proba", PUBLIC_BASE: "https://proba.test", KASA_REZERVA_PESEN: "https://buy.stripe.com/x" };
const ctx = { waitUntil() {} }, broi = () => s.prepare("SELECT COUNT(*) n FROM bez_pisma").get().n;
const u = await vrazkaBezPisma(env, "PSN-261222-0001", signedToken);
const vikay = (url, method) => worker.fetch(new Request(url, { method }), env, ctx);

let r = await vikay(u, "GET"), h = await r.text();
t("GET показва бутона и не записва", r.status === 200 && h.includes("<button>Не искам такива писма</button>") && broi() === 0);
t("адресът на клиента не се вижда", !/klient@/i.test(h) && !/klient/i.test(u));
t("лош подпис → 404", (await vikay(u.replace(/.$/, (c) => c === "0" ? "1" : "0"), "POST")).status === 404 && broi() === 0);
t("без подпис → 404", (await vikay(u.split("?")[0], "POST")).status === 404);
t("подписът на едната не важи за другата", (await vikay(u.replace("-0001", "-0002"), "POST")).status === 404);
r = await vikay(u, "POST"); h = await r.text();
t("POST записва с малки букви", h.includes("Готово.") && s.prepare("SELECT email FROM bez_pisma").get().email === "klient@example.com");
await vikay(u, "POST"); t("втори път — пак един ред", broi() === 1);
h = await (await vikay(await vrazkaBezPisma(env, "PSN-261222-0002", signedToken), "GET")).text();
t("арабски: на неговия език и отдясно", h.includes(bezPismaTekst("ar")[0]) && /dir="rtl"/.test(h));
t("без ключ няма връзка", await vrazkaBezPisma({ PUBLIC_BASE: "x" }, "PSN-261222-0001", signedToken) === "");

for (const ot of ["nap1", "nap2", "sled", "otkas"]) await handleKasa(new Request("https://proba.test/kasa/pesen?client_reference_id=PSN-261222-0001&prefilled_email=a%40b.bg&ot=" + ot), env, "pesen", ctx);
r = await handleKasa(new Request("https://proba.test/kasa/pesen?prefilled_email=a%40b.bg&ot=%27x"), env, "pesen", ctx);
const br = s.prepare("SELECT * FROM sabitiya").all();
t("броят се четирите вида, чуждото не", br.length === 4 && br.every((x) => x.ime === "Letter Pay Click"), br);
t("без имейл и номер в броенето", !/PSN|@|a%40/.test(JSON.stringify(br)));
t("касата продължава, ot не стига до Stripe", r.status === 303 && r.headers.get("Location") === "https://buy.stripe.com/x?prefilled_email=a%40b.bg", r.headers.get("Location"));
r = await handleKasa(new Request("https://proba.test/kasa/pesen?ot=nap1"), { ...env, DB: { prepare() { throw new Error("няма база"); } } }, "pesen", ctx);
t("без база касата пак работи", r.status === 303);

const P = { PAYMENT_LINK: "https://proba.test/kasa/pesen", PAYMENT_LINK_EN: "https://proba.test/kasa/pesenEn" }, sega = new Date("2026-12-22T12:00:00Z");
for (const e of ["bg", "en", ...EZICI_PREVOD]) for (const k of [1, 2]) {
  const m = napomnyanePismo(P, { order_no: "PSN-261222-0001", vid: "пълна форма" + (e === "bg" ? "" : " (" + e.toUpperCase() + ")") }, { recipient: "Мария", event_date: "2027-01-05" }, "a@b.bg", sega, k, u), x = tekstOt(m.html), i = e + k + ": ";
  const im = m.html.indexOf("/kasa/");
  t(i + "без „прочетохме“ и без усмивка", !/🙂|Прочетохме|We read/.test(m.html));
  t(i + "бутонът е след най-много два абзаца", (m.html.slice(0, im).match(/line-height:1\.6;color:#C9C5E2/g) || []).length <= 2);
  t(i + "отказът е на своя език", m.html.includes(">" + bezPismaTekst(e)[0] + "</a>") && (e === "bg" || bezPismaTekst(e)[0] !== bezPismaTekst("bg")[0]));
  t(i + "първи ред и текстов вариант", m.html.includes('<div style="display:none') && x.includes("/kasa/") && !/[<>]|undefined|&nbsp;/.test(x), x.slice(0, 200));
  if (e !== "bg" && e !== "en") t(i + "гаранцията я има", m.html.includes(tekstove(e).garanciya));
}
const pr = (vid, povod, k = 1) => napomnyanePismo(P, { order_no: "PSN-261222-0001", vid, povod }, {}, "a@b.bg", sega, k).html;
const L1 = "https://pesenta.bg/pesni/primer-lelya-svetla.html", bg1 = pr("пълна форма", "Рожден ден"), bg2 = pr("пълна форма", "Годишнина");
t("примерната песен: след бутона, с ясен надпис", bg1.indexOf(L1) > bg1.indexOf("/kasa/") && bg1.includes("Примерна песен") && bg1.includes("друга наша песен за рожден ден"));
t("друг повод: не казва „за рожден ден“", bg2.includes(L1) && !bg2.includes("рожден ден"));
t("няма я във второто и в чуждите", !pr("пълна форма", "", 2).includes(L1) && !pr("пълна форма (DE)", "").includes(L1) && !pr("пълна форма (EN)", "").includes(L1));
const utre = (d) => napomnyanePismo(P, { order_no: "PSN-261222-0001", vid: "пълна форма" }, { event_date: d }, "a@b.bg", sega, 1).html.includes("навреме");
t("„навреме“ само ако 24 часа стигат", !utre("2026-12-23") && utre("2026-12-24"));
console.log(ok + " минаха, " + padna + " паднаха"); process.exit(padna ? 1 : 0);
