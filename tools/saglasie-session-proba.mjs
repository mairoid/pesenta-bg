/* Проба (23.12.2026): пикселът на Meta не бива да вижда session_id в адреса на НИТО ЕДНА
   страница „Благодарим“ (bg, en и чуждите езици), а Purchase се брои само където и преди.
   Пуска assets/js/saglasie.js в node:vm с измислен браузър и съгласие „Приемам“ от по-рано. */
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KOD = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "../assets/js/saglasie.js"), "utf8");
let mina = 0, padna = 0;
const ok = (u, t) => { if (u) mina++; else { padna++; console.log("  ✗ " + t); } };

function pusni(adres) {
  const u = new URL("https://pesenta.bg" + adres);
  const loc = { get pathname() { return u.pathname; }, get search() { return u.search; }, get href() { return u.href; } };
  const pri_pageview = [], sabitiya = [];
  const elem = () => ({ style: {}, appendChild() {}, setAttribute() {}, addEventListener() {} });
  const sandbox = {
    location: loc,
    history: { state: null, replaceState(_s, _t, a) { const n = new URL(a, u.href); u.pathname = n.pathname; u.search = n.search; } },
    localStorage: { getItem: () => JSON.stringify({ v: 1, prie: true, d: Date.now() }), setItem() {} },
    document: { documentElement: { lang: "tr" }, head: { appendChild() {} }, body: { appendChild() {} }, createElement: elem, addEventListener() {}, readyState: "complete" },
    setTimeout() {}, URLSearchParams, Date, JSON,
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(KOD, sandbox);
  /* fbq пази опашката, докато fbevents.js не дойде: PageView е вътре, а адресът е какъвто е СЕГА. */
  for (const a of sandbox.fbq.queue) { if (a[0] === "track") { sabitiya.push(a[1]); if (a[1] === "PageView") pri_pageview.push(loc.href); } }
  return { adres: loc.href, sabitiya };
}

for (const p of ["/tr/thank-you.html", "/de/thank-you.html", "/pt-br/thank-you.html", "/blagodarim.html", "/en/thank-you.html", "/vaucher-blagodarim.html"]) {
  const r = pusni(p + "?session_id=cs_live_TAYNA123456789");
  ok(!/session_id|TAYNA/.test(r.adres), p + ": адресът, докато пикселът тръгва, още носи session_id → " + r.adres);
}
const bg = pusni("/blagodarim.html?session_id=cs_live_TAYNA123456789");
ok(bg.sabitiya.includes("Purchase"), "/blagodarim: Purchase вече не се брои");
const tr = pusni("/tr/thank-you.html?session_id=cs_live_TAYNA123456789");
ok(!tr.sabitiya.includes("Purchase"), "/tr/thank-you: Purchase се брои там, където преди не се броеше");
const obik = pusni("/index.html?utm_source=x");
ok(/utm_source=x/.test(obik.adres), "обикновена страница: адресът е пипнат без нужда");

console.log(padna ? `${mina} минаха, ${padna} паднаха` : `${mina} минаха, 0 паднаха`);
process.exit(padna ? 1 : 0);
