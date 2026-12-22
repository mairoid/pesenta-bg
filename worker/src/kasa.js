/* Каса по поръчка: Checkout Session само в евро (16.12.2026).
   ─────────────────────────────────────────────────────────────────────
   Защо: Stripe Payment Link винаги показва и местната валута на купувача
   („Adaptive Pricing is always enabled for Payment Links“; от Украйна излиза
   UAH). Решение на Мирослав, 16.12.2026: „Само евро“. Затова бутонът „Плати“
   вече води тук, а Worker-ът отваря нова Checkout Session за всяко
   натискане, с adaptive_pricing[enabled]=false.

   Адресът е съвместим с Payment Link-а: /kasa/<план>?client_reference_id=…
   &prefilled_email=…&prefilled_promo_code=…&locale=bg. Затова сайтът,
   писмата и demo.js сменят само основата на адреса.

   Ако Stripe откаже или ключът липсва, купувачът отива на старата Payment
   Link със същите параметри: плащането не спира, само валутата пак може
   да е местна. Всеки такъв случай се пише в лога с „kasa:“.

   Тайна: STRIPE_API_KEY (restricted: Checkout Sessions Write, Promotion
   Codes Read). Настройки: KASA_* в wrangler.toml. */

import { EZICI_PREVOD, kasaTekstNa, tekstove } from "./ezici.js";
import { MARKA } from "./marka.js";
import { klyuchEzik, stripeEzik } from "./ezik-html.js";

const STRIPE = "https://api.stripe.com/v1";
/* Същата версия като webhook-а (we_1Tzd5c…), за да е ясно какво връщат обектите. */
const STRIPE_VERSION = "2026-06-24.dahlia";
const SAYT = "https://pesenta.bg";

/* план → откъде е цената, къде се връща след плащане, позволени ли са кодове.
   Резервната връзка е старата Payment Link (KASA_REZERVA_*, само buy.stripe.com), за случай,
   че Stripe API откаже. PAYMENT_LINK* вече сочат насам, затова не са резерва. */
const PLANOVE = {
  pesen:      { cena: "KASA_PRICE_PESEN",      uspeh: "KASA_USPEH_PESEN",      kodove: true,  rezerva: "KASA_REZERVA_PESEN" },
  pesenEn:    { cena: "KASA_PRICE_PESEN_EN",   uspeh: "KASA_USPEH_PESEN_EN",   kodove: true,  danak: true,  rezerva: "KASA_REZERVA_PESEN_EN" },
  pesenVideo: { cena: "KASA_PRICE_VIDEO",      uspeh: "KASA_USPEH_VIDEO",      kodove: true,  rezerva: "KASA_REZERVA_VIDEO" },
  /* 22.12.2026: и ваучерът, и доплатеното видео приемат кодове — PRIYATELI20 важи за всички
     услуги. PESEN10 и PESENVIDEO10 в Stripe остават само за своя продукт. */
  vaucher:    { cena: "KASA_PRICE_VAUCHER",    uspeh: "KASA_USPEH_VAUCHER",    kodove: true,  rezerva: "KASA_REZERVA_VAUCHER" },
  /* Видео, доплатено към готова песен (5 €, marketing/PISMO-VRACHVANE.md). */
  video:      { cena: "KASA_PRICE_VIDEO_DOPL", uspeh: "KASA_USPEH_VIDEO_DOPL", kodove: true,  rezerva: "KASA_REZERVA_VIDEO_DOPL" }
};

const KASA_RE = /^\/kasa\/([A-Za-z]+)\/?$/;
export function kasaMatch(pathname) {
  const m = KASA_RE.exec(pathname || "");
  return m && Object.prototype.hasOwnProperty.call(PLANOVE, m[1]) ? m[1] : null;
}

/* Входът идва от адреса, тоест от купувача. Пропуска се само познат вид. */
const REF_RE = /^[A-Z0-9][A-Z0-9-]{2,39}$/;
const KOD_RE = /^[A-Za-z0-9]{3,30}$/;
const EMAIL_RE = /^[^\s@<>"']{1,64}@[^\s@<>"']{1,190}\.[^\s@<>"']{2,}$/;

export function kasaVhod(searchParams) {
  const ref = String(searchParams.get("client_reference_id") || "").trim().toUpperCase();
  const email = String(searchParams.get("prefilled_email") || "").trim();
  const kod = String(searchParams.get("prefilled_promo_code") || "").trim().toUpperCase();
  const loc = String(searchParams.get("locale") || "").trim().toLowerCase();
  return {
    ref: REF_RE.test(ref) ? ref : "",
    email: email.length <= 254 && EMAIL_RE.test(email) ? email : "",
    kod: KOD_RE.test(kod) ? kod : "",
    locale: loc === "bg" || loc === "en" || EZICI_PREVOD.includes(loc) ? loc : "auto"
  };
}

/* Продуктът в Stripe е с българско име и описание. До бутона „Плати“ клиентът от /ru/ и /el/ чете
   на своя език какво купува (17.12.2026). Отделен продукт на тези езици би спрял PESEN10 — кодът е
   вързан за сегашния продукт. Само за песен: видеото има друг срок и друга цена. */
const TEKST_KASA = {
  ru: "Вы оплачиваете песню на заказ от pesenta.bg (в заказе она указана по-болгарски: «Песен по поръчка»). Песня придёт на ваш email в течение 24 часов, или мы вернём деньги. Одна правка бесплатно.",
  el: "Πληρώνετε ένα τραγούδι κατά παραγγελία από το pesenta.bg (στην παραγγελία γράφεται στα βουλγαρικά: «Песен по поръчка»). Θα έρθει στο email σας σε 24 ώρες, αλλιώς σας επιστρέφουμε τα χρήματα. Μία διόρθωση δωρεάν."
};

/* Касата на езика на клиента (22.12.2026, Мирослав): преведено име, само знакът без „Песента“, а
   продуктът и описанието са от текстовете на същия език. Така бележката „в поръчката пише
   „Песен по поръчка“ на български“ отпада. Сумата е KASA_SUMA_PESEN; без нея остава старият продукт.
   PESEN10 важи само за стария продукт: с такъв код handleKasa отваря него (prevod = false).
   Сметките не се променят: документът взима името от ART_NAME, а сумата — от плащането. */
const ZNAK = SAYT + "/assets/img/znak-kasa.png", IKONA = SAYT + "/assets/img/favicon-512.png";
const bezBelezhka = (t) => t.replace(/\s*[(（][^()（）]*Песен по поръчка[^()（）]*[)）]/, "");
const imaPrevedena = (env, plan, vhod) => plan === "pesen" && !!MARKA[vhod.locale] && /^[1-9]\d{2,5}$/.test(String(env.KASA_SUMA_PESEN || ""));

/* Параметрите на сесията — отделно, за да се проверяват без мрежа. */
export function kasaParametri(env, plan, vhod, promoId, prevod = true) {
  const p = PLANOVE[plan];
  const cena = String(env[p.cena] || "");
  if (!/^price_[A-Za-z0-9]+$/.test(cena)) throw new Error("няма цена за " + plan + " (" + p.cena + ")");
  /* Страница „Благодарим“ на езика на клиента, щом я има: KASA_USPEH_PESEN_RU / _EL (17.12.2026). */
  const uspeh = String((EZICI_PREVOD.includes(vhod.locale) && env[p.uspeh + "_" + klyuchEzik(vhod.locale)]) || env[p.uspeh] || "");
  if (!uspeh.startsWith(SAYT + "/")) throw new Error("няма адрес след плащане за " + plan + " (" + p.uspeh + ")");

  const b = new URLSearchParams();
  b.set("mode", "payment");
  const preveden = prevod && imaPrevedena(env, plan, vhod);
  if (preveden) {
    const L = tekstove(vhod.locale), pd = "line_items[0][price_data]";
    b.set(pd + "[currency]", "eur");
    b.set(pd + "[unit_amount]", String(env.KASA_SUMA_PESEN));
    b.set(pd + "[product_data][name]", L.stranica.znak.replace(" · pesenta.bg", ""));
    b.set(pd + "[product_data][description]", L.garanciya);
  } else b.set("line_items[0][price]", cena);
  /* Английската каса пази името „Pesenta“, но и там логото е без кирилица. */
  if (env.KASA_ZNAK === "da" && (MARKA[vhod.locale] || plan === "pesenEn")) {
    b.set("branding_settings[display_name]", MARKA[vhod.locale] || "Pesenta");
    b.set("branding_settings[logo][type]", "url");
    b.set("branding_settings[logo][url]", ZNAK);
    b.set("branding_settings[icon][type]", "url");
    b.set("branding_settings[icon][url]", IKONA);
  }
  b.set("line_items[0][quantity]", "1");
  /* Това е цялата промяна: само евро, без избор на валута. */
  b.set("adaptive_pricing[enabled]", "false");
  b.set("locale", stripeEzik(vhod.locale));
  b.set("success_url", uspeh + (uspeh.includes("?") ? "&" : "?") + "session_id={CHECKOUT_SESSION_ID}");
  b.set("metadata[pesenta_plan]", plan);
  const tk = TEKST_KASA[vhod.locale] || kasaTekstNa(vhod.locale);
  if (plan === "pesen" && tk) b.set("custom_text[submit][message]", preveden ? bezBelezhka(tk) : tk);
  if (vhod.ref) b.set("client_reference_id", vhod.ref);
  if (vhod.email) b.set("customer_email", vhod.email);
  /* Пълното име влиза в е-бележката (customer_details.name), както при Payment Link-а. */
  if (env.KASA_IME !== "ne") b.set("name_collection[individual][enabled]", "true");
  if (env.KASA_PMC) b.set("payment_method_configuration", env.KASA_PMC);
  /* Английската връзка е с автоматичен данък (Stripe Tax), затова и сесията. */
  if (p.danak) b.set("automatic_tax[enabled]", "true");
  /* Кодът от адреса се прилага сам. Без код купувачът може да въведе свой.
     Stripe не позволява двете заедно. */
  if (p.kodove && promoId) b.set("discounts[0][promotion_code]", promoId);
  else if (p.kodove) b.set("allow_promotion_codes", "true");
  return b;
}

/* Стар адрес buy.stripe.com/… (KASA_REZERVA_*) → същият план в касата в евро, със същите
   параметри. За демо страниците, направени преди 16.12.2026: файловете им в R2 не се пипат.
   Непознат адрес или план без цена в касата се връща както е. */
export function kamKasata(env, adres) {
  const [osnova, q] = String(adres || "").split("?");
  for (const plan of Object.keys(PLANOVE)) {
    const p = PLANOVE[plan];
    if (env[p.rezerva] && env[p.cena] && osnova === env[p.rezerva] && env.PUBLIC_BASE) {
      return env.PUBLIC_BASE + "/kasa/" + plan + (q ? "?" + q : "");
    }
  }
  return adres;
}

async function stripe(env, method, pat, body) {
  const res = await fetch(STRIPE + pat, {
    method,
    headers: {
      Authorization: "Bearer " + env.STRIPE_API_KEY,
      "Stripe-Version": STRIPE_VERSION,
      ...(body ? { "Content-Type": "application/x-www-form-urlencoded" } : {})
    },
    body: body ? body.toString() : undefined
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error("Stripe " + res.status + ": " + ((j.error && (j.error.code || j.error.message)) || "без описание"));
  return j;
}

async function promoKod(env, kod) {
  if (!kod) return null;
  const j = await stripe(env, "GET", "/promotion_codes?active=true&limit=1&code=" + encodeURIComponent(kod));
  return (j.data && j.data[0] && j.data[0].id) || null;
}

function rezervaUrl(env, plan, searchParams) {
  const base = String(env[PLANOVE[plan].rezerva] || "");
  if (!/^https:\/\/buy\.stripe\.com\//.test(base)) return null;
  const q = searchParams.toString();
  return base + (q ? (base.includes("?") ? "&" : "?") + q : "");
}

const nanyakade = (url) => new Response(null, { status: 303, headers: { Location: url, "Cache-Control": "no-store" } });

/* От кое писмо е дошъл купувачът (22.12.2026): ?ot= в бутона. В sabitiya влизат само видът на писмото
   и пакетът, без номер, имейл и IP. Проверяващите ботове на пощите също отварят връзки, затова
   числото е горна граница. Броенето никога не спира касата. */
const OT_RE = /^(nap1|nap2|sled|otkas)$/;
function broiPismo(env, plan, ot, ctx) {
  if (!OT_RE.test(ot) || !env.DB) return;
  const z = (async () => env.DB.prepare("INSERT INTO sabitiya (ts, ime, stranica, detail) VALUES (?,?,?,?)")
    .bind(new Date().toISOString(), "Letter Pay Click", "/kasa/" + plan, ot).run())().catch(() => {});
  if (ctx && ctx.waitUntil) ctx.waitUntil(z);
}

export async function handleKasa(request, env, plan, ctx) {
  const url = new URL(request.url);
  broiPismo(env, plan, url.searchParams.get("ot") || "", ctx);
  url.searchParams.delete("ot");   /* резервната връзка към Stripe да е без него */
  const vhod = kasaVhod(url.searchParams);
  try {
    if (!env.STRIPE_API_KEY) throw new Error("няма STRIPE_API_KEY");
    const promoId = PLANOVE[plan].kodove ? await promoKod(env, vhod.kod) : null;
    if (vhod.kod && PLANOVE[plan].kodove && !promoId) console.log("kasa: кодът " + vhod.kod + " не е активен в Stripe (" + plan + ")");
    let s;
    try {
      s = await stripe(env, "POST", "/checkout/sessions", kasaParametri(env, plan, vhod, promoId));
    } catch (e0) {
      let e = e0;
      /* Преведеният вид не мина (код само за стария продукт или отказан параметър): старият вид. */
      if (MARKA[vhod.locale] || plan === "pesenEn") {
        console.log("kasa: " + plan + " " + (vhod.ref || "-") + " без преведения вид: " + (e && e.message || e));
        s = await stripe(env, "POST", "/checkout/sessions", kasaParametri({ ...env, KASA_ZNAK: "" }, plan, vhod, promoId, false)).catch((x) => { e = x; });
        if (s && s.url) return nanyakade(s.url);
      }
      /* Код, който не важи за този продукт (PESEN10 при видео или английска песен): Stripe отказва
         цялата сесия. Отваряме я без него, пак само в евро, на пълна цена и с поле за код. */
      if (!promoId) throw e;
      console.log("kasa: " + plan + " " + (vhod.ref || "-") + " без код " + vhod.kod + ": " + (e && e.message || e));
      s = await stripe(env, "POST", "/checkout/sessions", kasaParametri(env, plan, vhod, null));
    }
    if (!s.url) throw new Error("Stripe не върна адрес на сесията");
    return nanyakade(s.url);
  } catch (e) {
    console.log("kasa: " + plan + " " + (vhod.ref || "-") + " → резервната връзка: " + (e && e.message || e));
    const r = rezervaUrl(env, plan, url.searchParams);
    if (r) return nanyakade(r);
    return new Response("Касата не се отвори. Моля, опитайте пак след минута или пишете на sales@pesenta.bg.",
      { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
  }
}
