// Писмото „Получихме историята“. Нищо не се праща: fetch и базата са подменени.
// node tools/poluchihme-proba.mjs [папка за прегледа]
import { DatabaseSync } from "node:sqlite";
import { readFileSync, writeFileSync } from "node:fs";
const { SLED_DEMO_POM: pom, default: worker } = await import("../worker/src/index.js");
const { TEKST, chist, poluchihmePismo, pratiPoluchihme, varnatiCron } = await import("../worker/src/poluchihme.js");
let ok = 0, padna = 0;
const t = (ime, u, x) => { if (u) ok++; else { padna++; console.log("ПАДНА:", ime, x === undefined ? "" : JSON.stringify(x)); } };
let pisma = [], tg = [], drugi = [], varnati = [], brevoOk = true;
globalThis.fetch = async (u, o) => {
  u = String(u);
  if (u.includes("/statistics/events")) return { ok: true, status: 200, json: async () => ({ events: u.includes("hardBounces") ? varnati.map((email) => ({ email })) : [] }) };
  const b = o && o.body ? JSON.parse(o.body) : {};
  if (u.includes("telegram")) tg.push(b); else if ((b.tags || [])[0] === "poluchihme") pisma.push(b); else drugi.push(b);
  return { ok: brevoOk, status: brevoOk ? 201 : 400, text: async () => "invalid email", json: async () => ({ ok: true, result: {} }) };
};
const chetiSql = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
function sveta(tablica = true) {
  const s = new DatabaseSync(":memory:");
  s.exec(chetiSql("../worker/schema.sql"));
  if (tablica) s.exec(chetiSql("../worker/migracii/2026-12-23-poluchihme.sql")); else s.exec("DROP TABLE IF EXISTS poluchihme");
  const DB = { prepare: (sql) => { const st = s.prepare(sql); let a = []; const o = { bind: (...x) => (a = x, o), all: async () => ({ results: st.all(...a) }), first: async () => st.get(...a) || null, run: async () => ({ meta: { changes: Number(st.run(...a).changes) } }) }; return o; } };
  return { s, env: { DB, BREVO_API_KEY: "x", MAIL_SENDER: "sales@pesenta.bg", MAIL_SENDER_NAME: "Песента", PUBLIC_BASE: "https://proba.test", AUDIT_TOKEN: "proba", TELEGRAM_BOT_TOKEN: "x", TELEGRAM_CHAT_ID: "1" } };
}
const nomer = (n) => "PSN-261223-" + String(n).padStart(4, "0");
const T = (n, x) => ({ order_no: nomer(n), vid: "пълна форма · иска откъс", email: "k" + n + "@example.com", ime: "Иван Петров", recipient: "Ели", izbor: "Рожден ден · Весело · Поп", razkaz: "Мама обича да готви и винаги закъснява.", ...x });
const prati = async (w, telo) => {
  const f = [];
  const r = await worker.fetch(new Request("https://proba.test/brief", { method: "POST", body: JSON.stringify(telo), headers: { "CF-Connecting-IP": "1.2.3.4" } }), w.env, { waitUntil: (p) => f.push(p) });
  await Promise.all(f); return r.status;
};

/* През истинския /brief */
let w = sveta(), st = await prati(w, T(1));
t("праща едно", st === 200 && pisma.length === 1, [st, pisma.length]);
const p = pisma[0] || { to: [], htmlContent: "", textContent: "" };
t("тема", p.subject === "Получихме историята за Ели ♪", p.subject);
t("само до клиента, отговорът е при нас", p.to.length === 1 && p.to[0].email === "k1@example.com" && !p.bcc && p.replyTo?.email === "sales@pesenta.bg");
t("данните му", ["Здравей, Иван!", ">Ели<", "Рожден ден · Весело · Поп", "Мама обича да готви"].every((x) => p.htmlContent.includes(x)));
t("без цена, каса и код", !/€|kasa|PESEN10|Плати/.test(p.htmlContent + p.textContent));
await prati(w, T(1)); await prati(w, T(1, { razkaz: "Мама обича да готви, винаги закъснява и пее в колата." }));
t("втори път не", pisma.length === 1, pisma.length);
pisma = []; await prati(w, T(2, { vid: "пълна форма · започната" })); t("започната → не", pisma.length === 0);
await prati(w, T(2)); t("започнатата поиска откъс → едно", pisma.length === 1);
pisma = []; await prati(w, T(3, { vid: "пълна форма" })); t("към касата → не", pisma.length === 0);
await prati(w, T(3, { vid: "пълна форма · иска откъс · след касата" })); t("след касата → едно", pisma.length === 1);
pisma = []; w = sveta(false); t("без таблица: заявката минава, писмо няма", (await prati(w, T(1))) === 200 && pisma.length === 0);

/* Спирачките */
w = sveta(); pisma = [];
w.s.prepare("INSERT INTO bez_pisma VALUES (?,?,?)").run("k5@example.com", "x", "x");
for (const x of [T(4, { email: "a@pesenta.bg" }), T(5), T(6, { email: "" }), T(7, { email: "няма" })]) await pratiPoluchihme(w.env, x, pom);
t("вътрешен, без писма, празен и счупен адрес → нищо", pisma.length === 0, pisma.length);
const ed = (i, razkaz) => prati(w, T(i, { email: "Edin@example.com", razkaz }));
await ed(10, "първи"); await ed(11, " Първи "); t("същият разказ → едно", pisma.length === 1, pisma.length);
await ed(12, ""); t("втори без разказ → не", pisma.length === 1, pisma.length);
await ed(13, "втори"); await ed(14, "трети"); t("нов разказ → второ, трето не", pisma.length === 2, pisma.length);
w.s.prepare("INSERT INTO demota (order_no, status, email, created_at, updated_at) VALUES (?,?,?,?,?)").run(nomer(50), "izprateno", "ima@example.com", new Date().toISOString(), "x");
w.s.prepare("INSERT INTO demota (order_no, status, email, created_at, updated_at) VALUES (?,?,?,?,?)").run(nomer(52), "izprateno", "ima@example.com", new Date().toISOString(), "x");
pisma = []; await pratiPoluchihme(w.env, T(51, { email: "ima@example.com" }), pom);
t("вече е получил два откъса → не обещаваме трети", pisma.length === 0);
pisma = []; for (let i = 100; i < 200; i++) await pratiPoluchihme(w.env, T(i), pom);
t("дневен таван", pisma.length === 78, pisma.length);
w = sveta(); brevoOk = false; pisma = []; await pratiPoluchihme(w.env, T(1), pom); brevoOk = true;
t("отказ от Brevo се записва", /Brevo HTTP 400/.test(w.s.prepare("SELECT error FROM poluchihme").get().error));

/* Чужд текст */
t("връзките се махат", chist("виж https://zlo.com/x и www.zlo.bg, zlo.top/a или пиши на a@b.com сега", 200) === "виж и или пиши на сега", chist("виж https://zlo.com/x и www.zlo.bg, zlo.top/a или пиши на a@b.com сега", 200));
t("обикновен текст остава", chist("Роден е на 12.05.1980 г. в Русе.Обича футбол. Ели & Иво", 200) === "Роден е на 12.05.1980 г. в Русе.Обича футбол. Ели & Иво");
t("къси се на дума", /^[^…]{100,219}[а-я]…$/.test(chist("Тя пее в колата ".repeat(30), 220)));
const zl = poluchihmePismo({ ezik: "bg", ime: "", zaKogo: '<img src=x onerror=1>', izbor: "<b>x</b>", razkaz: "<script>1</script>" });
t("екраниране", !/<script>|<img src=x|<b>x/.test(zl.html));
const pr = poluchihmePismo({ ezik: "bg" });
t("без данни няма празна рамка", !pr.html.includes("Ето какво") && !pr.html.includes("border-radius:18px"));

/* Езиците */
const kod = Object.keys(TEKST);
t("28 езика", kod.length === 28, kod.length);
for (const e of kod) {
  t(e + ": шест текста", TEKST[e].length === 6 && TEKST[e].every((x) => x && x.trim()));
  if (e !== "bg") {
    pisma = []; w = sveta(); await pratiPoluchihme(w.env, T(1, { vid: "пълна форма (" + e.toUpperCase() + ") · иска откъс", ime: "Anna", recipient: "Emma", izbor: "x", razkaz: "y" }), pom);
    const m = pisma[0] || { htmlContent: "Ъ", sender: {} };
    t(e + ": на своя език, без undefined", m.htmlContent.includes(TEKST[e][1]) && !/undefined/.test(m.htmlContent + m.subject), m.subject);
    if (!["ru", "uk"].includes(e)) t(e + ": без кирилица", !/[а-яА-Я]/.test(m.htmlContent.replace(/<!--[\s\S]*?-->/g, "") + m.subject + m.sender.name), (m.htmlContent.match(/[а-яА-Я ]{3,}/) || [m.sender.name])[0]);
  }
}

/* Върнато писмо */
w = sveta(); pisma = []; tg = []; await prati(w, T(1)); await prati(w, T(2)); varnati = ["k1@example.com"]; tg = [];
let z = await varnatiCron(w.env);
t("едно върнато → една бележка с номера", z.varnati === 1 && tg.length === 1 && tg[0].text.includes(nomer(1)), [z, tg.length]);
t("откъс не се прави сам", w.s.prepare("SELECT status FROM demota WHERE order_no = ?").get(nomer(1))?.status === "propusnato");
z = await varnatiCron(w.env); t("втори час не повтаря", z.varnati === 0 && tg.length === 1);
pisma = []; await pratiPoluchihme(w.env, T(1, { email: "veren@example.com" }), pom);
t("поправен адрес → ново писмо и откъсът пак е разрешен", pisma.length === 1 && !w.s.prepare("SELECT 1 FROM demota WHERE order_no = ?").get(nomer(1)));
t("без таблица cron мълчи", (await varnatiCron(sveta(false).env)).varnati === 0);

const kade = process.argv[2];
if (kade) for (const [e, x] of Object.entries({
  bg: { ime: "Иван", zaKogo: "Ели", izbor: "Рожден ден · Весело · Поп", razkaz: "Мама обича да готви и винаги закъснява. Всяка неделя събира всички ни на обяд, а в колата пее по-силно от радиото. Работи като учителка от трийсет години и помни имената на всичките си ученици, дори на тези отпреди двайсет." },
  en: { ime: "Anna", zaKogo: "Emma", izbor: "Birthday · Cheerful · Pop", razkaz: "She’s always late and she always brings cake. We met on a train to Lisbon, she took my seat and never gave it back." },
  de: { ime: "Anna", zaKogo: "Emma", izbor: "Geburtstag · Fröhlich · Pop", razkaz: "Sie kommt immer zu spät und bringt immer Kuchen mit." },
  ar: { ime: "", zaKogo: "ليلى", izbor: "عيد ميلاد", razkaz: "تصل متأخرة دائمًا وتحضر الكعك معها." }
})) writeFileSync(kade + "/pol-" + e + ".html", poluchihmePismo({ ezik: e, ...x }).html);
console.log("минали", ok, "паднали", padna);
process.exit(padna ? 1 : 0);
