/* Един стил за всички писма до клиенти (22.12.2026, Мирослав: „Да имат сравнително сходни дизайни
   в определен стил, който искаме да спазваме“). Пада, ако някое писмо излезе от него. Нищо не се праща.
     node tools/stil-pisma-proba.mjs [папка за HTML-ите]
   Ново писмо: направи го с toploPismo (worker/src/pismo-toplo.js) и го добави в списъка долу. */
import fs from "node:fs";
import { napomnyanePismo, beleshkaPismo, sendRefundEmail, vaucherPismoHtml } from "../worker/src/index.js";
import { potvarzhdenieHtml } from "../worker/src/otkaz.js";
import { sledDemoPismo } from "../worker/src/sled-demo.js";
import { tekstOt } from "../worker/src/pismo-toplo.js";
import { demoPismo } from "./demo.mjs";
import { gotovaPismo } from "./pismo-gotova.mjs";
import { videoPismo } from "./video-pismo.mjs";
import { pismoEzik } from "./pismo-ezik.mjs";

const env = { PAYMENT_LINK: "https://buy.stripe.com/proba", BGN_RATE: "1.95583", BREVO_API_KEY: "x", MAIL_SENDER: "sales@pesenta.bg", AUDIT_TOKEN: "proba" };
const N = "PSN-991231-0001", sega = new Date("2026-12-22T12:00:00Z"), P = { ime: "Миро", recipient: "Мария", event_date: "2027-01-05" };
const nap = (k, vid = "пълна форма") => napomnyanePismo(env, { order_no: N, vid, povod: "Рожден ден" }, P, "proba@example.test", sega, k, "https://pesenta.bg/bez-pisma/x").html;
const sale = { doc_n: 7, order_no: N, customer_name: "Миро", customer_email: "proba@example.test", total_eur_c: 1990 };
const pari = async (vid) => {
  const f0 = globalThis.fetch; let m; globalThis.fetch = async (u, o) => { m = JSON.parse(o.body); return new Response("{}", { status: 201 }); };
  try { await sendRefundEmail({ ...env, DB: { prepare: () => ({ bind: () => ({ first: async () => ({ vid }) }) }) } }, sale, 1990, 1990); } finally { globalThis.fetch = f0; }
  return m.htmlContent;
};
const D = { orderNo: N, token: "0".repeat(16), slug: "miro-tira", zaglavie: "Миро Тира", ime: "Миро", zaKogo: "Мария", sek: 24, plan: "pesen", email: "proba@example.test", links: { pesen: env.PAYMENT_LINK, video: env.PAYMENT_LINK }, base: "https://proba.example" };
const demo = await demoPismo(D);
const V = { kod: "MARIYA-PESEN-7K3QX", za_kogo: "Мария", ot_kogo: "Миро", poslanie: "Честит рожден ден!\nДа пееш всеки ден." };
const beleshka = (ezik) => beleshkaPismo({ ...sale, ezik }, "https://pesenta.bg/b", null).html;

export const PISMA = {
  "otkas": demo.html,
  "sled-otkas": sledDemoPismo({ ezik: "bg", sek: 24, pct: 10, kod: "PESEN10", stara: "19,90 €", cena: "17,91 €", ime: "Миро", zaKogo: "Мария", stranica: demo.stranica, plashtane: env.PAYMENT_LINK, nastroyki: "https://pesenta.bg/n", bez: "https://pesenta.bg/bez-pisma/x" }).html,
  "napomnyane-1": nap(1), "napomnyane-2": nap(2),
  "dokument": beleshkaPismo(sale, "https://pesenta.bg/b", "https://pesenta.bg/k").html,
  "gotova-pesen": gotovaPismo({ ime: "Миро", zaKogo: "Мария", pesni: [{ zaglavie: "Миро Тира", slug: "miro-tira", sek: 159 }], pozhelanie: "Весели празници! 💛" }).html,
  "video": videoPismo({ ime: "Миро", zaKogo: "Мария", zaglavie: "Миро Тира", slug: "miro-tira" }),
  "vaucher": vaucherPismoHtml(sale, V, "https://pesenta.bg/b", true),
  "varnati-pari": await pari("пълна форма"),
  "otkaz": potvarzhdenieHtml({ ime: "Миро", nomer: V.kod, email: "proba@example.test" }, "OTK-261222-0001", sega.toISOString(), "otmenen"),
  "de-dokument": beleshka("de"), "en-dokument": beleshka("en"), "ar-dokument": beleshka("ar"), "ru-pari": await pari("пълна форма (RU)"),
  "de-napomnyane": nap(1, "пълна форма (DE)"),
  "ru-gotova": pismoEzik({ ezik: "ru", ime: "Анна", zaKogo: "Игоря", pesni: [{ zaglavie: "Ещё один круг", page_url: "https://pesenta.bg/pesni/x.html" }] }).html
};

/* Правилата на стила. Позволените цветове са изброени: нов цвят = проба, която пада, и решение. */
/* Последните два са на значката на Trustpilot. Арабският нарочно е с друг шрифт и без разредка (ezik-html.js). */
const CVETOVE = new Set(("#0B0A1A #12101F #1A1830 #4A3F2A #E8C27A #C9C5E2 #F4F2FF #8F8AB0 #FFFFFF #3E3B5E " +
  "#FF4D8D #FFA14D #FF6F6E #00B67A #191919").split(" "));
const lenti = /<div style="width:3px[\s\S]*?<\/div>/g;
let dobri = 0, losho = 0;
const t = (ime, ok, zashto) => { if (ok) dobri++; else { losho++; console.log("FAIL " + ime + (zashto ? " — " + zashto : "")); } };
for (const [k, h] of Object.entries(PISMA)) {
  t(k + ": тъмна карта със златна рамка", /max-width:560px;background-color:#12101F;border:1px solid #4A3F2A;border-radius:24px/.test(h));
  t(k + ": малкото лого, веднъж", (h.match(/logo-mail-v1-podpis\.png/g) || []).length === 1 && !/logo-mail-v1\.png/.test(h));
  t(k + ": едно заглавие с Georgia, 28", (h.match(/<h1 /g) || []).length === 1 && (k.startsWith("ar-") || /<h1 style="[^"]*Georgia[^"]*font-size:28px/.test(h)));
  t(k + ": златният ред над заглавието", k.startsWith("ar-") || /letter-spacing:0\.18em;text-transform:uppercase;color:#E8C27A;/.test(h));
  t(k + ": златният подпис и телефонът", /Georgia[^"]*font-size:20px[^"]*color:#E8C27A/.test(h) && h.includes("tel:+359899456326"));
  t(k + ": първият ред за списъка", /<div style="display:none/.test(h));
  const cv = [...new Set((h.replace(lenti, "").match(/#[0-9A-Fa-f]{6}\b/g) || []).map((x) => x.toUpperCase()))].filter((x) => !CVETOVE.has(x));
  t(k + ": само нашите цветове", !cv.length, cv.join(" "));
  const mal = (h.match(/font-size:(\d+)px/g) || []).map((x) => parseInt(x.slice(10), 10)).filter((x) => x > 1 && x < 12);
  t(k + ": нищо под 12 px", !mal.length, mal.join(" "));
  const but = h.match(/<a [^>]*style="display:block;padding:18px[^"]*"/g) || [];
  t(k + ": главният бутон е един, с тъмен надпис", but.length <= 1 && but.every((x) => x.includes("color:#12101F")), String(but.length));
  const tx = tekstOt(h);
  t(k + ": текстов вариант", tx.length > 120 && !/[<>]|&(#\d+|[a-z]+);/.test(tx));
}
if (process.argv[2]) for (const [k, h] of Object.entries(PISMA)) fs.writeFileSync(process.argv[2] + "/" + k + ".html", h);
console.log(dobri + " минаха, " + losho + " паднаха (" + Object.keys(PISMA).length + " писма)");
process.exitCode = losho ? 1 : 0;
