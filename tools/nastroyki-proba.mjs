// Клиентът вижда и сменя настройките след откъса. Без мрежа: базата, R2 и Telegram са подменени.
// Имената са измислени. node tools/nastroyki-proba.mjs [папка за прегледа]
import fs from "node:fs";
import { spawnSync } from "node:child_process";
import { DatabaseSync } from "node:sqlite";
import worker from "../worker/src/index.js";
import { demoPismo } from "./demo.mjs";
let ok = 0, padna = 0;
const t = (ime, u, x) => { if (u) ok++; else { padna++; console.log("ПАДНА:", ime, x === undefined ? "" : JSON.stringify(x)); } };
const db = new DatabaseSync(":memory:");
db.exec(fs.readFileSync(new URL("../worker/schema.sql", import.meta.url), "utf8"));
const DB = { prepare: (sql) => { const st = db.prepare(sql); let a = []; const o = { bind: (...x) => (a = x, o), all: async () => ({ results: st.all(...a) }), first: async () => st.get(...a) || null, run: async () => ({ meta: { changes: Number(st.run(...a).changes) } }) }; return o; } };
const red = (q, ...a) => db.prepare(q).get(...a);
const r2 = new Map(), tgz = [];
globalThis.fetch = async (u, o) => { if (!String(u).includes("api.telegram.org")) throw new Error("мрежа: " + u); tgz.push({ metod: String(u).split("/").pop(), telo: JSON.parse(o.body) }); return new Response('{"ok":true,"result":{"message_id":1}}'); };
const env = { DB, PESNI: { get: async (k) => r2.has(k) ? { text: async () => r2.get(k) } : null, put: async (k, v) => { r2.set(k, v); } },
  PUBLIC_BASE: "https://w.test", TELEGRAM_TOKEN: "t", TELEGRAM_WEBHOOK_SECRET: "s", TELEGRAM_CHAT_ID: "42" };
const N = "PSN-261222-0001", TOK = "0123456789abcdef", DEMO = "2026-12-22T10:00:00.000Z";
const BRIF = ["# Бриф за песен — " + N, "", "## Повод и получател", "- Повод: Коледа", "- Получател: Ая (Половинка / Партньор на клиента)", "- Дата на събитието: 2026-12-24", "",
  "## Историята", "Запознахме се", "на морето.", "", "(!) Клиентът е приложил 1 снимки за обложката", "", "## Качества и навици", "—", "", "## Музикални указания",
  "- Стилове: Кючек", "- Настроение: Весело и енергично", "- Темпо: по преценка", "- Вокал: Женски", "- Език: Български"].join("\n");
const POLETA = { order_no: N, email: "taen@example.test", phone: "0888123456", ime: "Иван", recipient: "Ая", relation: "Половинка / Партньор", povod: "Коледа", stilove: "Кючек", ezik: "Български", razkaz: "Запознахме се\nна морето.", plan: "pesen", claude_brief: BRIF };
const p = await demoPismo({ orderNo: N, token: TOK, slug: "pesen", zaglavie: "Мързелива и красива", ime: "Иван", zaKogo: "Ая", sek: 25, plan: "pesen", email: "taen@example.test", links: { pesen: "https://buy.stripe.com/x", video: "" }, base: env.PUBLIC_BASE, molba: "Напиши ни две-три неща за Ая." });
function nachalo() {
  for (const x of ["briefs", "demota", "sales", "brif_istoriya", "vaucher_opiti"]) db.exec("DELETE FROM " + x);
  tgz.length = 0; r2.clear();
  db.prepare("INSERT INTO briefs (order_no,created_at,vid,povod,stilove,ezik,razkaz,poleta) VALUES (?,?,?,?,?,?,?,?)").run(N, "2026-12-22T08:00:00.000Z", "пълна форма", "Коледа", "Кючек", "Български", POLETA.razkaz, JSON.stringify(POLETA));
  db.prepare("INSERT INTO demota (order_no,status,email,token,suno_v1,suno_v2,izbrana,izprateno_at,created_at,updated_at) VALUES (?,'izprateno',?,?,'s1','s2',1,?,?,?)").run(N, POLETA.email, TOK, DEMO, DEMO, DEMO);
  r2.set("demo/" + TOK + ".json", JSON.stringify(p.meta)); r2.set("demo/" + TOK + ".pismo.json", JSON.stringify(p.pismo));
}
const K = p.meta.klyuch, iska = (u, o) => worker.fetch(new Request("https://w.test" + u, o), env, {});
const stranica = async (q = "?k=" + K) => (await iska("/demo/" + TOK + q)).text();
const prati = (d) => { const f = new URLSearchParams(); for (const [k, v] of Object.entries({ k: K, ...d })) for (const x of [].concat(v)) f.append(k, x); return iska("/demo/" + TOK + "/nastroyki", { method: "POST", body: f, redirect: "manual" }); };
const zapis = (r) => /zapis=(\w+)/.exec(r.headers.get("Location") || "")?.[1];

nachalo();
t("плочките са като във формата", spawnSync(process.execPath, [new URL("./ikoni-izvadi.mjs", import.meta.url).pathname.replace(/^\/(\w:)/, "$1").replaceAll("%20", " "), "--proveri"]).status === 0);
t("ключът е 24 знака и е в писмото", /^[0-9a-f]{24}$/.test(K) && p.html.includes("/demo/" + TOK + "?k=" + K + "#nastroyki"));
const p20 = await demoPismo({ orderNo: N, token: TOK, slug: "pesen", zaglavie: "М", sek: 25, plan: "pesen", email: "a@example.test", links: { pesen: "https://buy.stripe.com/x" }, base: "https://w.test", pct: 20 });
t("трите писма са с един ключ", p20.meta.klyuch === K);
const en = await demoPismo({ orderNo: N, token: TOK, slug: "pesen", zaglavie: "М", sek: 25, plan: "pesen", email: "a@example.test", links: { pesen: "https://buy.stripe.com/x" }, base: "https://w.test", ezik: "en" });
t("на друг език няма връзка", !en.meta.klyuch && !en.html.includes("?k="));
let h = await stranica("");
t("без ключ: плейър, но не и разказ", h.includes("Мързелива и красива") && !h.includes("Запознахме") && !h.includes("Настройките на песента"));
t("чужд ключ: също", !(await stranica("?k=" + "a".repeat(24))).includes("Запознахме"));
h = await stranica();
t("с ключ: всички избори", ["Настройките на песента", "Ая", "Коледа", "Весело", "Женски глас", "Кючек", "Български", "Половинка", "Запознахме се\nна морето."].every((x) => h.includes(x)));
t("всичко е свито, докато не поиска", (h.match(/<details class="rd" name="n">/g) || []).length === 8 && !/<details class="rd"[^>]* open/.test(h));
t("без имейл и телефон", !/taen|0888123456/.test(h));
const preg = await (await iska("/demo/" + TOK + "/pismo")).text();
t("прегледът на писмото не издава ключа", preg.includes("НЕПЛАТЕНА") && !preg.includes(K));

let r = await prati({ k: "b".repeat(24), glas: "Мъжки" });
t("запис с чужд ключ → 404", r.status === 404 && red("SELECT poleta FROM briefs").poleta === JSON.stringify(POLETA));
r = await prati({ recipient: "Ая", povod: "Коледа", razkaz: "Запознахме се\r\nна морето." });
t("без промяна → нищо", r.status === 303 && zapis(r) === "bez" && !tgz.length && red("SELECT suno_v1 FROM demota").suno_v1 === "s1");
r = await prati({ recipient: "Мая", relation: "Колега", povod: "<script>", glas: "Мъжки", nastroenie: "Романтично", stilove: ["Балада", "Рок", "зло"], razkaz: "Нов разказ $& <b>x</b>\n## Не е заглавие" });
const b = red("SELECT * FROM briefs"), np = JSON.parse(b.poleta);
t("записано", zapis(r) === "ok" && np.recipient === "Мая" && np.glas === "Мъжки" && np.nastroenie === "Романтично" && b.stilove === "Балада, Рок" && b.razkaz.startsWith("Нов разказ $&"), np);
t("непозната стойност не минава", b.povod === "Коледа" && !np.stilove.includes("зло"));
t("имейлът, телефонът и планът са същите", np.email === POLETA.email && np.phone === POLETA.phone && np.plan === "pesen");
const cb = np.claude_brief;
t("готовият бриф е сменен", ["- Получател: Мая (Колега на клиента)", "- Стилове: Балада, Рок", "- Настроение: Романтично", "- Вокал: Мъжки", "Нов разказ $& <b>x</b>", "(!) Клиентът е приложил 1 снимки", "## Качества и навици", "- Повод: Коледа"].every((x) => cb.includes(x)) && !cb.includes("Запознахме") && !cb.includes("Кючек"), cb);
const ist = red("SELECT * FROM brif_istoriya"), ip = JSON.parse(ist.poleta);
t("старото е запазено заедно с песента", ist.prichina === "nastroyki" && ip.razkaz === POLETA.razkaz && ip._demo.suno_v1 === "s1");
t("старата песен вече не се взима при плащане", red("SELECT suno_v1 v FROM demota").v === null);
t("известие с бутон", tgz.length === 1 && tgz[0].telo.text.includes(N) && tgz[0].telo.text.includes("Женски") && tgz[0].telo.reply_markup.inline_keyboard[0][0].callback_data === "dnast:" + N && !tgz[0].telo.text.includes("taen"));
h = await stranica("?k=" + K + "&zapis=ok");
t("страницата казва какво следва, екранирано", h.includes("Записахме промените") && h.includes("Откъсът горе е още по старите") && !h.includes("<b>x</b>") && h.includes("&lt;b&gt;x"));
const buton = () => worker.fetch(new Request("https://w.test/telegram", { method: "POST", headers: { "X-Telegram-Bot-Api-Secret-Token": "s" }, body: JSON.stringify({ callback_query: { id: "1", from: { id: 42 }, data: "dnast:" + N, message: { chat: { id: 42 }, message_id: 5 } } }) }), env, {});
const tgPat = /url\.pathname === "([^"]*telegram[^"]*)"/.exec(fs.readFileSync(new URL("../worker/src/index.js", import.meta.url), "utf8"));
t("пътят на Telegram е /telegram", tgPat && tgPat[1] === "/telegram", tgPat && tgPat[1]);
await buton();
const d = red("SELECT * FROM demota");
t("бутонът иска нов откъс", d.status === "iskano" && /^\[[^|]+\|опит 1\|izprateno\] Клиентът смени/.test(d.belezhka) && !!d.belezhka_at, d);

nachalo();
db.prepare("UPDATE briefs SET order_no = order_no").run();
{ const kol = db.prepare("PRAGMA table_info(sales)").all().filter((c) => c.notnull && c.dflt_value === null && !c.pk), st = { order_no: N, customer_email: "taen@example.test", created_at: DEMO };
  for (const c of kol) if (!(c.name in st)) st[c.name] = /INT|REAL/i.test(c.type) ? 1 : "x";
  db.prepare("INSERT INTO sales (" + Object.keys(st) + ") VALUES (" + Object.keys(st).map(() => "?") + ")").run(...Object.values(st)); }
r = await prati({ glas: "Мъжки" }); h = await stranica();
t("платена: не се пипа и няма форма", red("SELECT poleta FROM briefs").poleta === JSON.stringify(POLETA) && h.includes("Песента е платена") && !h.includes("<form") && !tgz.length);
await buton(); t("платена: бутонът отказва", red("SELECT status FROM demota").status === "izprateno");

nachalo();
let posl; for (let i = 0; i < 12; i++) posl = await prati({ recipient: "Име" + i });
t("до 10 записа на ден", zapis(posl) === "ne" && JSON.parse(red("SELECT poleta FROM briefs").poleta).recipient === "Име9");
nachalo(); db.exec("ALTER TABLE brif_istoriya RENAME TO skrita");
r = await prati({ glas: "Мъжки" }); t("не може ли да запази старото, не сменя нищо", zapis(r) === "ne" && red("SELECT poleta FROM briefs").poleta === JSON.stringify(POLETA));
db.exec("ALTER TABLE skrita RENAME TO brif_istoriya");
t("GET на адреса за запис връща към страницата", (await iska("/demo/" + TOK + "/nastroyki", { redirect: "manual" })).status === 302);
if (process.argv[2]) {
  nachalo(); fs.writeFileSync(process.argv[2] + "/stranica-nastroyki.html", (await stranica()).replaceAll('src="/demo', 'src="x'));
  fs.writeFileSync(process.argv[2] + "/stranica-otvorena.html", (await stranica()).replace(/(<details class="rd" name="n")(?=><summary>(?:(?!<\/summary>).)*<small>Повод)/s, "$1 open"));
  fs.writeFileSync(process.argv[2] + "/pismo-otkas.html", p.html);
}
console.log(ok + " минаха, " + padna + " паднаха"); process.exit(padna ? 1 : 0);
