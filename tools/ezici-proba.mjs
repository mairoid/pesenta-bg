/* Руски и гръцки (17.12.2026) — проверка без мрежа, без пари и без истински писма.
   Част 1: чистите функции. Част 2: истинският tools/odobrenie.mjs и истинският Worker върху
   SQLite файл в отделна папка: wrangler, Telegram, Brevo и Worker-ът са подменени, профилът е
   празен, така че истинските ключове не могат да се прочетат. Имената и адресите са измислени.
   node tools/ezici-proba.mjs [папка за образците] */
import { execFileSync, spawnSync } from "node:child_process";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { napomnyanePismo, ezikNaKlienta, beleshkaPismo, sendRefundEmail } from "../worker/src/index.js";
import { ezikNaPesenta, ezikOtVid, EZICI_PREVOD, IME_NA_EZIK, tekstove, tekstoveDemo } from "../worker/src/ezici.js";
import { kasaVhod, kasaParametri } from "../worker/src/kasa.js";
import { MARKA, podatelMarka } from "../worker/src/marka.js";
import { handleDemo, demoMatch } from "../worker/src/demo.js";
import { pratiDemo, pratiNaKlienta } from "../worker/src/telegram.js";
import { demoReshenie } from "./demo.mjs";
import { sravni, chetiProverka, chuzhdaPesen } from "./izpyato.mjs";
import { pismoEzik } from "./pismo-ezik.mjs";
import { stranicaEzik } from "./stranica-ezik.mjs";
import { klyuchEzik, langKod, stripeEzik } from "../worker/src/ezik-html.js";

const IZH = process.argv[2] || "";
let ok = 0, gr = 0;
const proveri = (u, o, p) => { if (u) ok++; else { gr++; console.log("    ✗ " + o + (p === undefined ? "" : " → " + JSON.stringify(p).slice(-400))); } };
const glava = (t) => console.log("  · " + t);
const hvarlya = (f) => { try { f(); return ""; } catch (e) { return e.message || "?"; } };
const zapishi = (ime, t) => { if (IZH) { fs.mkdirSync(IZH, { recursive: true }); fs.writeFileSync(path.join(IZH, ime), t); } };

/* Остана ли български в нещо, което вижда клиентът. Гръцкото не бива да има никаква кирилица;
   в руското се търсят думи, които на руски ги няма. */
const vidimo = (h) => String(h).replace(/<style>[\s\S]*?<\/style>/g, " ").replace(/<!--[\s\S]*?-->/g, " ").replace(/<script>[\s\S]*?<\/script>/g, (s) => (s.match(/'aria-label','[^']*'/g) || []).join(" ")).replace(/<(?!\/?(title|img|button))[^>]*>/g, " ");
const BG = /(^|[^а-яё])(песента|поръчка|поръчката|плащане|плащането|здравей|поздрави|ще|не е|припевът|чуй|пусни|спри|свали|твоята|при теб|благодарим|ъ)(?![а-яё])|[а-я]ът(?![а-я])/i;
const chisto = (h, e) => e === "el" || e === "en" ? (vidimo(h).match(/[Ѐ-ӿ]+/) || [null])[0] : (vidimo(h).match(BG) || [null])[0];

glava("език на песента и на клиента");
for (const [v, o] of [["Български", "bg"], ["", "bg"], [null, "bg"], ["Руски", "ru"], ["Друг: руски", "ru"], ["руски език", "ru"], ["Гръцки", "el"], ["Английски", null], ["Български + Гръцки", null], ["Друг", null], ["Руски и български", null], ["Японски", null]]) proveri(ezikNaPesenta(v) === o, "език „" + v + "“ → " + o, ezikNaPesenta(v));
proveri(ezikOtVid("пълна форма (RU)") === "ru" && ezikOtVid("текст (EL)") === "el" && ezikOtVid("пълна форма (EN)") === "en" && ezikOtVid("пълна форма") === "bg" && ezikOtVid(null) === "bg", "език на клиента по формата");
proveri(ezikNaKlienta("пълна форма (RU)", "DE") === "ru" && ezikNaKlienta("пълна форма", "DE") === "en" && ezikNaKlienta("пълна форма", "BG") === "bg" && ezikNaKlienta("пълна форма (EN)", "BG") === "en", "формата решава преди държавата на картата");

glava("за кого се прави демо");
{
  const sega = Date.parse("2026-12-18T10:00:00Z");
  const r = (ezik, vid) => demoReshenie({ order_no: "PSN-261218-0001", created_at: "2026-12-18T09:20:00Z", vid: vid || "пълна форма", ezik, razkaz: "x", poleta: { email: "a@example.test" } }, sega).reshenie;
  proveri(r("Руски") === "demo" && r("Гръцки") === "demo" && r("Руски", "пълна форма (RU)") === "demo", "руски и гръцки → демо");
  proveri(r("Японски") === "demo" && r("Български + Гръцки") === "demo" && r("Български", "пълна форма (EN)") === "demo" && r("Deutsch", "пълна форма (EN)") === "demo", "друг, смесен и английският сайт → демо (от 18.12)");
}

glava("писма от сървъра");
const env = { PAYMENT_LINK: "https://pesenta-nap.pesenta-nap.workers.dev/kasa/pesen", PAYMENT_LINK_VIDEO: "", BREVO_API_KEY: "k", MAIL_SENDER: "sales@example.test", MAIL_SENDER_NAME: "Песента", BGN_RATE: "1.95583" };
for (const e of ["ru", "el"]) {
  const vid = "пълна форма (" + e.toUpperCase() + ")", ime = e === "ru" ? "Наталья" : "Μαρία";
  const p = { email: "a@example.test", ime, recipient: e === "ru" ? "Игорь" : "Νίκος", event_date: "2026-12-24" };
  for (const koe of [1, 2]) {
    const m = napomnyanePismo(env, { order_no: "PSN-261218-0001", vid }, p, p.email, new Date("2026-12-18T10:00:00Z"), koe);
    proveri(!chisto(m.subject + " " + m.html, e), e + " напомняне " + koe + ": няма български", chisto(m.subject + " " + m.html, e));
    proveri(m.html.includes('<html lang="' + e + '"') && m.url.includes("locale=" + e) && m.url.includes("PSN-261218-0001") && m.html.includes("19,90 €"), e + " напомняне " + koe + ": език, каса, номер, цена", m.url);
    proveri(!m.html.includes(p.recipient), e + " напомняне " + koe + ": името на получателя не влиза несклонено");
    zapishi(e + "-napomnyane-" + koe + ".html", m.html);
  }
  const b = beleshkaPismo({ doc_n: 7, order_no: "PSN-261218-0001", customer_name: ime, ezik: e }, "https://w.example.test/b", "https://w.example.test/k");
  proveri(!chisto(b.subject + " " + b.html, e) && b.html.includes("https://w.example.test/b"), e + " документът: език и връзка", chisto(b.subject + " " + b.html, e));
  zapishi(e + "-dokument.html", b.html);
  const d = pismoEzik({ ezik: e, ime, zaKogo: e === "ru" ? "Игоря" : "τον Νίκο", pesni: [{ zaglavie: e === "ru" ? "Ещё один круг" : "Σαράντα κεριά", page_url: "https://pesenta.bg/pesni/proba.html" }], kartinka: "https://pesenta.bg/assets/img/mail-za-odnim-stolom.jpg" });
  proveri(!chisto(d.tema + " " + d.html, e) && d.html.includes(e === "ru" ? "Песня для Игоря готова" : "Το τραγούδι για τον Νίκο είναι έτοιμο"), e + " доставка: език и падеж", chisto(d.tema + " " + d.html, e));
  proveri(d.html.includes(e === "ru" ? "исправление бесплатно" : "διόρθωση είναι δωρεάν") && !d.html.includes(e === "ru" ? "тихий момент" : "ήσυχη στιγμή"), e + " доставка: безплатна корекция, съветът само по желание");
  zapishi(e + "-dostavka.html", d.html);
}
proveri(/в правилния падеж/.test(hvarlya(() => pismoEzik({ ezik: "ru", pesni: [{}] }))), "доставка без zaKogo → спира");
{
  const pisma = []; const f0 = globalThis.fetch;
  globalThis.fetch = async (u, o) => { pisma.push(JSON.parse(o.body)); return new Response("{}", { status: 201 }); };
  for (const [vid, e] of [["пълна форма (RU)", "ru"], ["пълна форма (EL)", "el"], ["пълна форма", "bg"]]) {
    await sendRefundEmail({ ...env, DB: { prepare: () => ({ bind: () => ({ first: async () => ({ vid }) }) }) } }, { order_no: "PSN-261218-0001", customer_email: "a@example.test", total_eur_c: 1990, doc_n: 7 }, 1990, 1990);
    const m = pisma.at(-1);
    proveri(e === "bg" ? m.sender.name === "Песента" && /Върнахме плащането/.test(m.subject) : m.sender.name === podatelMarka(e) && !chisto(m.subject + " " + m.htmlContent, e), "връщане на пари: " + e, m.subject);
  }
  globalThis.fetch = f0;
}

glava("новите езици (20.12.2026)");
{
  const KOREN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const NOVI = EZICI_PREVOD.filter((k) => k !== "ru" && k !== "el");
  /* украинският е на кирилица: там се търсят букви, които няма */
  const kir = (h, e) => (vidimo(h).match(e === "uk" ? /[а-яґєії’]*[ъыэё][а-яґєії’]*/i : /[Ѐ-ӿ]+/) || [null])[0];
  const glavna = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const toml = fs.readFileSync(path.join(KOREN, "worker/wrangler.toml"), "utf8"), formaJs = fs.readFileSync(path.join(KOREN, "assets/js/forma-ezik.js"), "utf8");
  proveri(NOVI.length === 24, "двайсет и четири нови езика", NOVI);
  for (const e of NOVI) {
    const bgIme = glavna(IME_NA_EZIK[e]), vid = "бърза текстова (" + e.toUpperCase() + ")", L = tekstove(e);
    proveri(ezikNaPesenta(bgIme) === e && ezikNaPesenta("Друг: " + IME_NA_EZIK[e]) === e && L.imena.every((i) => ezikNaPesenta(i) === e), e + ": езикът на песента се познава", L.imena);
    proveri(ezikOtVid(vid) === e && ezikOtVid(vid + " · иска откъс") === e && ezikNaKlienta(vid, "BG") === e, e + ": езикът на клиента идва от формата");
    const pp = { email: "a@example.test", ime: "Anna", recipient: "Zzqxname", event_date: "2026-12-24" };
    for (const koe of [1, 2]) {
      const m = napomnyanePismo(env, { order_no: "PSN-261220-0001", vid }, pp, pp.email, new Date("2026-12-20T10:00:00Z"), koe);
      proveri(!kir(m.subject + " " + m.html, e) && m.html.includes('<html lang="' + langKod(e) + '"') && m.url.includes("locale=" + e) && /19[,.]90/.test(m.html) && !m.html.includes("Zzqxname") && !/undefined/.test(m.html), e + " напомняне " + koe + ": език, каса, цена, без кирилица", kir(m.subject + " " + m.html, e) || m.url);
      zapishi(e + "-napomnyane-" + koe + ".html", m.html);
    }
    const b = beleshkaPismo({ doc_n: 7, order_no: "PSN-261220-0001", customer_name: "Anna", ezik: e }, "https://w.example.test/b", "https://w.example.test/k");
    proveri(!kir(b.subject + " " + b.html, e) && b.html.includes("https://w.example.test/b") && !/undefined/.test(b.html), e + " документът: език и връзка", kir(b.subject + " " + b.html, e));
    zapishi(e + "-dokument.html", b.html);
    const d = pismoEzik({ ezik: e, ime: "Anna", zaKogo: "Zzq", pesni: [{ zaglavie: "Qqz", page_url: "https://pesenta.bg/pesni/x.html" }] });
    proveri(!kir(d.tema + " " + d.html, e) && d.html.includes("Zzq") && d.html.includes("Qqz") && !/undefined/.test(d.tema + d.html), e + " доставката: език, получател, заглавие", kir(d.tema + " " + d.html, e));
    zapishi(e + "-dostavka.html", d.html);
    const D = tekstoveDemo(e).demo;
    proveri(D.tema && D.zaglavie("Zzq").includes("Zzq") && D.zaglavie("") && D.buton && !kir(JSON.stringify(D), e), e + " демото: текстовете са на място");
    const K = { KASA_PRICE_PESEN: "price_1", KASA_USPEH_PESEN: "https://pesenta.bg/blagodarim.html" };
    const usp = (/^KASA_USPEH_PESEN_/m.test(toml) && new RegExp("^KASA_USPEH_PESEN_" + klyuchEzik(e) + ' = "(https://pesenta\\.bg/' + e + '/thank-you\\.html)"', "m").exec(toml) || [])[1];
    const sess = kasaParametri({ ...K, ["KASA_USPEH_PESEN_" + klyuchEzik(e)]: usp }, "pesen", kasaVhod(new URLSearchParams("client_reference_id=PSN-261220-0001&locale=" + e)), null);
    proveri(usp && sess.get("locale") === stripeEzik(e) && sess.get("success_url").startsWith("https://pesenta.bg/" + e + "/thank-you.html") && sess.get("custom_text[submit][message]") === L.kasaTekst && L.kasaTekst.includes("Песен по поръчка") && sess.get("adaptive_pricing[enabled]") === "false", e + " касата: език, „Благодарим“, обяснение, само евро", usp);
    const str = path.join(KOREN, e, "index.html"), bl = path.join(KOREN, e, "thank-you.html");
    const h = fs.existsSync(str) ? fs.readFileSync(str, "utf8") : "";
    proveri(h.includes('<html lang="' + langKod(e) + '"') && (h.includes('id="forma-ezik"') || h.includes('href="order.html?za=polovinka"')) && h.includes('hreflang="' + langKod(e) + '" href="https://pesenta.bg/' + e + '/"') && h.includes('"priceCurrency": "EUR"') && fs.existsSync(bl), e + " страницата: език, форма, hreflang, цена в евро");
    /* с плочки (22.12.2026): <код>/order.html; виж и tools/forma-proba.mjs */
    const porachka = path.join(KOREN, e, "order.html");
    if (fs.existsSync(porachka)) proveri(fs.readFileSync(porachka, "utf8").includes('name="language" value="' + bgIme + '"') && ezikOtVid("пълна форма (" + e.toUpperCase() + ") · иска откъс") === e, e + " формата с плочки праща песен на " + IME_NA_EZIK[e]);
    else proveri(new RegExp("[ \"]" + e + '"?: "' + bgIme.replace(/[()]/g, "\\$&") + '"').test(formaJs), e + " формата праща песен на " + IME_NA_EZIK[e]);
    proveri(!/на слух|by ear/i.test(h), e + " страницата не обещава проверка на слух");
  }
  proveri(ezikOtVid("пълна форма (XX)") === "bg" && ezikNaPesenta("Японски") === null && ezikNaPesenta("Български + Немски") === null, "непознат и смесен език остават както преди");
}

glava("касата");
{
  const K = { KASA_PRICE_PESEN: "price_1", KASA_USPEH_PESEN: "https://pesenta.bg/blagodarim.html", KASA_USPEH_PESEN_EN: "https://pesenta.bg/en/thank-you.html" };
  const s = (loc, k) => { const b = kasaParametri({ ...K, ...k }, "pesen", kasaVhod(new URLSearchParams("client_reference_id=PSN-261218-0001&locale=" + loc)), null); return [b.get("locale"), b.get("success_url")]; };
  proveri(s("ru")[0] === "ru" && s("el")[0] === "el" && s("xx")[0] === "auto", "Stripe се отваря на езика на клиента");
  proveri(s("ru")[1].startsWith("https://pesenta.bg/blagodarim.html") && s("ru", { KASA_USPEH_PESEN_RU: "https://pesenta.bg/ru/spasibo.html" })[1].startsWith("https://pesenta.bg/ru/spasibo.html"), "„Благодарим“ на неговия език, щом я има");
  /* Преведената каса (22.12.2026): име, продукт и описание на езика, без кирилица; само знакът. */
  const toml = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "../worker/wrangler.toml"), "utf8");
  const E = { ...K, KASA_PRICE_PESEN_EN: "price_2", KASA_SUMA_PESEN: "1990", KASA_ZNAK: "da" }, bez = (e, plan = "pesen", prevod = true) => kasaParametri(E, plan, kasaVhod(new URLSearchParams("locale=" + e)), null, prevod);
  proveri(/^KASA_SUMA_PESEN = "1990"/m.test(toml) && EZICI_PREVOD.every((e) => MARKA[e]) && Object.keys(MARKA).length === EZICI_PREVOD.length, "сумата е 19,90 € и всеки език има име");
  for (const e of EZICI_PREVOD) {
    const b = bez(e), ime = b.get("line_items[0][price_data][product_data][name]"), op = b.get("line_items[0][price_data][product_data][description]"), tk = b.get("custom_text[submit][message]");
    proveri(!b.has("line_items[0][price]") && b.get("line_items[0][price_data][unit_amount]") === "1990" && ime && op && !/undefined|pesenta/i.test(ime + op) && !/Песен по поръчка|\(|（/.test(tk) && tk.includes("pesenta.bg") && b.get("branding_settings[display_name]") === MARKA[e] && b.get("branding_settings[logo][url]").endsWith("/znak-kasa.png"), e + " касата: " + MARKA[e] + " · " + ime, tk);
    proveri(fs.existsSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "../assets/img/logo-" + e + ".svg")), e + " има лого");
  }
  proveri(bez("de", "pesen", false).get("line_items[0][price]") === "price_1" && bez("de", "pesen", false).get("custom_text[submit][message]").includes("Песен по поръчка"), "код само за стария продукт: старият вид с бележката");
  proveri(!/branding|price_data/.test(bez("bg").toString()) && bez("en", "pesenEn").get("branding_settings[display_name]") === "Pesenta" && bez("en", "pesenEn").get("line_items[0][price]") === "price_2", "българската каса е без промяна, английската е само със знака");
  proveri(s("en")[1].startsWith("https://pesenta.bg/blagodarim.html") && s("bg")[1].startsWith("https://pesenta.bg/blagodarim.html"), "за останалите нищо не се сменя");
}

glava("проверката на изпятото");
{
  const T = "[Intro]\n(μπουζούκι)\nκι εμείς τα τσίπουρα πίνουμε διπλά\n[Chorus]\nΝίκο μου, Νίκο, σαράντα κεριά\nσβήσε τα όλα με μια ανασιά";
  const a = sravni(T, ["κι εμείς τα τσιπουρά πίνουμε διπλά", "Νίκο μου Νίκο σαράντα κεριά σβήσε τα όλα με μια ανασιά"], "el");
  proveri(a.redove === 3 && a.razpoznati === 3 && a.udareniya.length === 1 && a.udareniya[0].duma === "τσίπουρα", "гръцки: грешното ударение е намерено", a);
  const b = sravni(T, ["κι εμείς τα τσίπουρα πίνουμε διπλά Νίκο μου", "Νίκο σαράντα κεριά"], "el");
  proveri(b.udareniya.length === 0 && b.razpoznati === 2 && b.neyasni[0].red.startsWith("σβήσε"), "гръцки: вярно ударение минава, липсващият ред е намерен", b);
  const c = sravni("Наташа, иди к столу!\nВ шесть утра на кухне свет горит", ["Наташа иди к столу в шесть утра на кухне свет горит"], "ru");
  proveri(c.razpoznati === 2 && /не се проверяват автоматично/.test(chetiProverka(c, "ru")), "руски: редовете и честната бележка за ударенията", c);
  proveri(sravni("В шесть утра на кухне свет горит", ["совсем другая песня про море и корабли"], "ru").razpoznati === 0, "чужд текст не минава");
  proveri(/превод/.test(hvarlya(() => chuzhdaPesen("ru", {}))) && /проверката на изпятото/.test(hvarlya(() => chuzhdaPesen("el", { prevod: "Нико" }))) && chuzhdaPesen("bg", {}) === "", "без превод или проверка нищо не тръгва; българската песен не се променя");
  const en = sravni("Happy birthday dear Anna\nForty candles on the cake", ["happy birthday dear anna forty candles on the cake"], "en");
  proveri(en.razpoznati === 2 && /не се проверяват автоматично/.test(chetiProverka(en, "drug")) && /превод/.test(hvarlya(() => chuzhdaPesen("drug", {}))), "друг език: редовете се броят, превод се иска, ударенията не се твърдят", en);
  proveri(/Превод/.test(chuzhdaPesen("drug", { prevod: "Честит рожден ден", proverka_izpyato: [en] }, [1])), "друг език: с превод и проверка минава");
}

glava("страницата на песента");
const obrazec = fs.readFileSync(new URL("../pesni/za-odnim-stolom.html", import.meta.url), "utf8");
for (const e of ["ru", "el"]) {
  const d = { ezik: e, slug: "proba-" + e, zaglavie: e === "ru" ? "Наташа, танцуем" : "Σαράντα κεριά", zaKogo: e === "ru" ? "Наташи" : "τον Νίκο", ot: e === "ru" ? "дочери" : "την παρέα", nomer: "PSN-991231-0001", trae: "2:34",
    kartinka: "../assets/img/pesen-za-odnim-stolom-hero.jpg", kartinka600: "../assets/img/pesen-za-odnim-stolom-hero-600.jpg", og: "https://pesenta.bg/assets/img/og-x.jpg", mp3: "../assets/audio/proba-" + e + ".mp3", alt: e === "ru" ? "Акварель: праздничный стол" : "Ακουαρέλα: γιορτινό τραπέζι",
    kraj: e === "ru" ? "С днём рождения, Наташа!" : "Χρόνια πολλά, Νίκο!", strofi: [{ k: "", r: ["<b>1</b>"] }, { k: "pripev", r: e === "ru" ? ["Наташа, Наташа, сегодня пятьдесят!"] : ["Νίκο μου, Νίκο, σαράντα κεριά,"] }] };
  const h = stranicaEzik({ ...d, alt: d.alt + "" }, obrazec);
  proveri(!chisto(h.replace(/za-odnim-stolom/g, ""), e) && h.includes('<html lang="' + e + '"') && h.includes('content="noindex, nofollow"') && h.includes("&lt;b&gt;1") && h.includes("logo-" + e + ".svg") && !h.includes("img/logo.svg"), e + " страница: език, скрита от търсачките, обезопасена", chisto(h, e));
  zapishi(e + "-stranica.html", h);
}
proveri(/образецът е сменен/.test(hvarlya(() => stranicaEzik({ ezik: "ru", slug: "a", zaglavie: "a", zaKogo: "a", nomer: "PSN-991231-0001", trae: "2:34", kartinka: "a", kartinka600: "a", og: "a", mp3: "a", alt: "a", strofi: [{ r: ["a"] }] }, "<html>"))), "сменен образец → спира, не прави счупена страница");

/* ---------- Част 2: истинският автомат ---------- */
let bazata = null;
glava("автоматът докрай, с измислена база и измислен Telegram");
const T = fs.mkdtempSync(path.join(os.tmpdir(), "ezici-proba-"));
try {
  const dom = path.join(T, "dom"), r2 = path.join(T, "r2"), dbf = path.join(T, "d1.sqlite"), dnevnik = path.join(T, "telegram.jsonl");
  fs.mkdirSync(dom); fs.mkdirSync(r2);
  fs.writeFileSync(path.join(dom, ".telegram-pesenta-bot"), "PROBA"); fs.writeFileSync(path.join(dom, ".telegram-pesenta-chat"), "42"); fs.writeFileSync(path.join(dom, ".pesenta-odobrenie-key"), "PROBA");
  fs.writeFileSync(path.join(T, "wrangler.cjs"), `const {DatabaseSync}=require("node:sqlite"),fs=require("fs"),path=require("path");const a=process.argv.slice(2);
if(a[0]==="d1"){const db=new DatabaseSync(${JSON.stringify(dbf)});const q=a[a.indexOf("--command")+1];const st=db.prepare(q);let r=[];if(/^\\s*(select|with)/i.test(q))r=st.all();else st.run();console.log(JSON.stringify([{results:r}]));}
else if(a[0]==="r2"&&a[2]==="put"){fs.copyFileSync(a[a.indexOf("--file")+1],path.join(${JSON.stringify(r2)},encodeURIComponent(a[3])));}
else{console.error("неочаквано: "+a.join(" "));process.exit(1);}`);
  fs.writeFileSync(path.join(T, "mreja.mjs"), `import fs from "node:fs";let id=100;globalThis.fetch=async(u,o)=>{u=String(u);
if(u.startsWith("https://api.telegram.org/")){let b=o.body;b=b instanceof FormData?Object.fromEntries([...b].filter(([,v])=>typeof v==="string")):JSON.parse(b);fs.appendFileSync(${JSON.stringify(dnevnik)},JSON.stringify({metod:u.split("/").pop(),...b})+"\\n");return new Response(JSON.stringify({ok:true,result:{message_id:++id}}));}
if(u.includes("/demo/")||u.endsWith("/odobrenie/gotova"))return new Response('{"ok":true}',{status:200});throw new Error("НЕОЧАКВАНА МРЕЖА: "+u);};`);
  const db = bazata = new DatabaseSync(dbf);
  db.exec(fs.readFileSync(new URL("../worker/schema.sql", import.meta.url), "utf8"));
  // На живо тези две колони са добавени отделно (ALTER TABLE); в schema.sql ги няма в таблицата.
  for (const k of ["delivered_at", "page_url"]) if (!db.prepare("PRAGMA table_info(sales)").all().some((c) => c.name === k)) db.exec("ALTER TABLE sales ADD COLUMN " + k + " TEXT");
  const predi = (m) => new Date(Date.now() - m * 60000).toISOString();
  const brif = (n, ezik, vid, min, email) => db.prepare("INSERT INTO briefs (order_no, created_at, vid, povod, stilove, ezik, razkaz, poleta) VALUES (?,?,?,?,?,?,?,?)").run(n, predi(min), vid, "рожден ден", "поп", ezik, "история", JSON.stringify({ email, razkaz: "история", plan: "pesen" }));
  let doc = 0;
  const prodazhba = (n, email, art) => db.prepare("INSERT INTO sales (doc_n, doc_date, order_no, order_date, customer_email, customer_name, art_name, art_price_st, total_st, total_eur_c, paym, stripe_event_key, created_at) VALUES (?,?,?,?,?,?,?,3892,3892,1990,4,?,?)").run(++doc, "2026-12-17", n, "2026-12-17", email, "Проба", art || "Песен по поръчка", "k" + doc, predi(60));
  const pusni = (...a) => { const r = spawnSync(process.execPath, ["--import", pathToFileURL(path.join(T, "mreja.mjs")).href, path.join(import.meta.dirname, "odobrenie.mjs"), ...a], { encoding: "utf8", env: { ...process.env, WRANGLER_JS: path.join(T, "wrangler.cjs"), USERPROFILE: dom, HOME: dom } }); let j = null; try { j = JSON.parse(r.stdout); } catch { j = null; } return { kod: r.status, j, gr: r.stderr, out: r.stdout }; };
  const tg = () => fs.existsSync(dnevnik) ? fs.readFileSync(dnevnik, "utf8").trim().split("\n").map((x) => JSON.parse(x)) : [];

  // Платени
  const PL = [["PSN-261217-0001", "Руски", "пълна форма (RU)", "avtomat"], ["PSN-261217-0002", "Гръцки", "пълна форма (EL)", "avtomat"], ["PSN-261217-0003", "Друг: руски", "пълна форма", "avtomat"],
    ["PSN-261217-0004", "Български", "пълна форма", "avtomat"], ["PSN-261217-0005", "Японски", "пълна форма", "rachna"], ["PSN-261217-0006", "Български + Гръцки", "пълна форма", "rachna"], ["PSN-261217-0007", "Английски", "пълна форма (EN)", "rachna"]];
  for (const [n, e, v] of PL) { brif(n, e, v, 70, "k" + n.slice(-1) + "@example.test"); prodazhba(n, "k" + n.slice(-1) + "@example.test"); }
  brif("PSN-261217-0008", "Руски", "пълна форма (RU)", 70, "k8@example.test"); prodazhba("PSN-261217-0008", "k8@example.test", "Песен по поръчка с персонализирано видео");
  const nv = pusni("novi"); const po = Object.fromEntries((nv.j || []).map((x) => [x.order_no, x]));
  for (const [n, e, , o] of PL) proveri(po[n] && po[n].reshenie === o, "платена, " + e + " → " + o, po[n] ? po[n].prichini : nv.gr);
  proveri(po["PSN-261217-0003"] && po["PSN-261217-0003"].ezik_pesen === "ru" && po["PSN-261217-0003"].ezik_klient === "bg", "руска песен от българската форма: писмата остават на български");
  proveri(po["PSN-261217-0008"] && po["PSN-261217-0008"].reshenie === "rachna", "видео към руска песен → ръчна");

  // Съобщение №1 за платена
  const png = path.join(T, "i.png"); fs.writeFileSync(png, "x");
  const v1 = path.join(T, "v1.json"), v2 = path.join(T, "v2.json");
  fs.writeFileSync(v1, JSON.stringify({ ezik: "ru", redove: 10, razpoznati: 10, neyasni: [], udareniya: [] }));
  fs.writeFileSync(v2, JSON.stringify({ ezik: "ru", redove: 10, razpoznati: 9, neyasni: [{ red: "Открывай огурцы!" }], udareniya: [] }));
  const suno = [1, 2].map((i) => ({ id: "kie:0000000" + i, url: "https://tempfile.aiquickdraw.com/r/0000000" + i + ".mp3", trae: "2:30" }));
  const d1 = { zaglavie: "Наташа, танцуем", opisanie: "весела", ilyustracia: png, suno, tekst: "Наташа, иди к столу!", kie_task: "t", kie_prompt: "prompt", krediti_suno: 12, krediti_kie: 18 };
  const dj = path.join(T, "d.json"), pish = (o) => fs.writeFileSync(dj, JSON.stringify(o));
  proveri(pusni("zapochni", "PSN-261217-0001").kod === 0, "поръчката се заключва");
  pish(d1); const bez = pusni("tg1", "PSN-261217-0001", dj);
  proveri(bez.kod === 1 && /превод/.test(bez.gr) && tg().length === 0, "без превод №1 не тръгва и нищо не е пратено", bez.gr);
  pish({ ...d1, prevod: "Наташа, ела на масата!", proverka_izpyato: [v1, v2] }); const s1 = pusni("tg1", "PSN-261217-0001", dj);
  const t1 = tg();
  proveri(s1.kod === 0 && t1.length === 2 && t1[0].text.includes("Наташа, ела на масата!") && t1[0].text.includes("Версия 2: разпознати 9 от 10 реда") && t1[1].caption.includes("писмото ще е на руски"), "№1: текст, превод, проверка, език на писмото", s1.gr || t1);
  if (IZH) zapishi("telegram-platena.txt", t1.map((x) => x.text || x.caption).join("\n\n=====\n\n"));

  // Писмото за доставка: българско към руски клиент спира, руско минава
  db.prepare("UPDATE odobrenia SET status='izbrana', izbrana=1 WHERE order_no='PSN-261217-0001'").run();
  const mp3 = path.join(T, "natasha.mp3"), ph = path.join(T, "p.html"); fs.writeFileSync(mp3, "x");
  const k = { tema: "Т", toName: "Н", html: ph, page_url: "https://pesenta.bg/pesni/natasha.html", mp3: [mp3] };
  fs.writeFileSync(ph, '<html lang="bg">'); pish(k); const kb = pusni("kachi", "PSN-261217-0001", dj);
  proveri(kb.kod === 1 && /писмото не е на руски/.test(kb.gr), "българско писмо към руски клиент → спира", kb.gr);
  const pm = pismoEzik({ ezik: "ru", ime: "Наталья", zaKogo: "Наташи", pesni: [{ zaglavie: "Наташа, танцуем", page_url: k.page_url }] });
  fs.writeFileSync(ph, pm.html); pish({ ...k, tema: pm.tema }); const kr = pusni("kachi", "PSN-261217-0001", dj);
  proveri(kr.kod === 0, "руското писмо минава", kr.gr);

  // Неплатени → демо
  const NE = [["PSN-261217-0101", "Руски", "пълна форма (RU)", "demo"], ["PSN-261217-0102", "Гръцки", "пълна форма (EL)", "demo"], ["PSN-261217-0103", "Руски", "пълна форма", "demo"], ["PSN-261217-0104", "Японски", "пълна форма", "demo"], ["PSN-261217-0105", "English", "пълна форма (EN)", "demo"]];
  for (const [n, e, v] of NE) brif(n, e, v, 40, "n" + n.slice(-1) + "@example.test");
  const ne = Object.fromEntries((pusni("neplateni").j || []).map((x) => [x.order_no, x]));
  for (const [n, e, , o] of NE) proveri(ne[n] && ne[n].reshenie === o, "неплатена, " + e + " → " + o, ne[n]);
  const demo = path.join(T, "demo.mp3"); execFileSync((process.env.FFMPEG_DIR || "D:/Tools/ffmpeg/bin") + "/ffmpeg.exe", ["-v", "error", "-f", "lavfi", "-i", "sine=d=20", "-y", demo]);
  const we = (e) => ({ PESNI: { get: async (kl) => { const f = path.join(r2, encodeURIComponent("pesenta-pesni/" + kl)); if (!fs.existsSync(f)) return null; const b = fs.readFileSync(f); return { text: async () => b.toString("utf8"), body: b, size: b.length }; }, head: async (kl) => { const f = path.join(r2, encodeURIComponent("pesenta-pesni/" + kl)); return fs.existsSync(f) ? { size: fs.statSync(f).size } : null; }, put: async (kl, t) => fs.writeFileSync(path.join(r2, encodeURIComponent("pesenta-pesni/" + kl)), t) },
    DB: { prepare: (q) => { const st = db.prepare(q); let a = []; const o = { bind: (...x) => { a = x; return o; }, all: async () => ({ results: st.all(...a) }), first: async () => st.get(...a) || null, run: async () => ({ meta: { changes: Number(st.run(...a).changes) } }) }; return o; } },
    BREVO_API_KEY: "k", AUDIT_TOKEN: "a", MAIL_SENDER: "sales@example.test", MAIL_SENDER_NAME: "Песента", PUBLIC_BASE: "https://pesenta-nap.pesenta-nap.workers.dev", NOTIFY_EMAILS: "nie@example.test" });
  const W = we(), pisma = [], f0 = globalThis.fetch;
  globalThis.fetch = async (u, o) => { if (!String(u).includes("api.brevo.com")) throw new Error("НЕОЧАКВАНА МРЕЖА: " + u); pisma.push(JSON.parse(o.body)); return new Response('{"messageId":"<proba>"}', { status: 201 }); };
  for (const [n, e, za, tekst, prevod, kl] of [["PSN-261217-0101", "ru", "Наташи", "Наташа, танцуем", "Наташа, да танцуваме", "ru"], ["PSN-261217-0102", "el", "τον Νίκο", "Νίκο μου, Νίκο", "Мой Нико, Нико", "el"], ["PSN-261217-0103", "ru", "Наташа", "Наташа, танцуем", "Наташа, да танцуваме", "bg"], ["PSN-261217-0104", "tr", "Анна", "Anna, Anna, kırk mum", "Анна, Анна, четиресет свещи", "bg"], ["PSN-261217-0105", "en", "Anna", "Anna, Anna, forty candles", "Анна, Анна, четиресет свещи", "en"]]) {
    for (const f of [v1, v2]) { const p = JSON.parse(fs.readFileSync(f)); fs.writeFileSync(f, JSON.stringify({ ...p, ezik: e })); }
    proveri(pusni("demo-zapochni", n).kod === 0, n + " се заключва за демо");
    const pr = tg().length;
    pish({ zaglavie: tekst, slug: "proba-" + e, ime: kl === "el" ? "Μαρία" : kl === "ru" ? "Наталья" : kl === "en" ? "Emma" : "Петя", zaKogo: za, tekst, prevod, proverka_izpyato: [v1], suno, izbrana: 1, demo, krediti_suno: 12 });
    const s = pusni("demo-tg", n, dj), nov = tg().slice(pr);
    proveri(s.kod === 0 && nov.length === 2 && nov[0].text.includes(prevod) && nov[0].text.includes("Версия 1: ") && !nov[0].text.includes("Версия 2: ") && nov[1].caption.includes("писмото е на " + { ru: "руски", el: "гръцки", bg: "български", en: "английски" }[kl]) && (e !== "tr" || nov[1].caption.includes("Песента е на „Японски“")), n + ": демото е в Telegram с превод", s.gr || nov);
    if (s.kod) continue;
    zapishi("telegram-demo-" + e + "-" + kl + ".txt", nov.map((x) => x.text || x.caption).join("\n\n=====\n\n"));
    const r = await pratiDemo(W, n, 10), m = pisma.at(-1);
    proveri(r.ok && m.to[0].email === "n" + n.slice(-1) + "@example.test" && m.sender.name === (kl === "bg" ? "Песента" : podatelMarka(kl)), n + ": бутонът „Прати“ праща от правилното име", r);
    proveri(kl === "bg" ? /Песента за (Наташа|Анна) вече звучи/.test(m.htmlContent) : !chisto(m.subject + " " + m.htmlContent, kl) && m.htmlContent.includes("locale=" + kl), n + ": писмото е на езика на клиента", kl === "bg" ? m.subject : chisto(m.subject + " " + m.htmlContent, kl));
    const url = new URL("https://w/demo/" + s.j.token), st = await (await handleDemo(new Request(url), W, demoMatch(url.pathname))).text();
    proveri(kl === "bg" ? st.includes("Ето припева — пусни го:") : !chisto(st, kl) && st.includes('<html lang="' + kl + '"'), n + ": страницата на демото е на езика на клиента", kl === "bg" ? "" : chisto(st, kl));
    if (kl !== "bg") { zapishi(kl + "-demo-pismo.html", m.htmlContent); zapishi(kl + "-demo-stranica.html", st); }
  }
  // Доставката през Worker-а
  db.prepare("UPDATE odobrenia SET status='chaka_izprashtane' WHERE order_no='PSN-261217-0001'").run();
  const dr = await pratiNaKlienta(W, "PSN-261217-0001", { signedToken: async () => "t" }), dm = pisma.at(-1);
  proveri(dr.ok && dm.sender.name === podatelMarka("ru") && dm.htmlContent.includes('<html lang="ru"') && dm.to[0].email === "k1@example.test", "доставката тръгва на руски до правилния адрес", dr);
  globalThis.fetch = f0;
} catch (e) { gr++; console.log("    ✗ пробата спря: " + (e.stack || e)); }
finally { try { bazata && bazata.close(); } catch { /* вече е затворена */ } fs.rmSync(T, { recursive: true, force: true }); }

console.log(gr ? "FAIL: " + gr + " (минаха " + ok + ")" : "OK: " + ok + " проверки");
process.exit(gr ? 1 : 0);
