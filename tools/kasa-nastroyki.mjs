#!/usr/bin/env node
// Чете настройките на Payment Link-овете на pesenta.bg в Stripe, за да ги повтори касата
// в евро (worker/src/kasa.js, 16.12.2026). Само чете — нищо в Stripe не се променя.
//
//   node tools/kasa-nastroyki.mjs            всички активни връзки + промо кодовете
//
// Ключът е в ~/.stripe-pesenta-kasa (restricted: Checkout Sessions Write, Payment Links Read,
// Promotion Codes Read). Не се печата. Репото е публично — тук ключ няма.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const f = path.join(os.homedir(), ".stripe-pesenta-kasa");
if (!fs.existsSync(f)) { console.error("липсва ~/.stripe-pesenta-kasa"); process.exit(2); }
const KEY = fs.readFileSync(f, "utf8").trim();
if (!/^rk_live_/.test(KEY)) { console.error("ключът не е restricted live (rk_live_…)"); process.exit(2); }

async function g(pat) {
  const r = await fetch("https://api.stripe.com/v1" + pat, {
    headers: { Authorization: "Bearer " + KEY, "Stripe-Version": "2026-06-24.dahlia" },
    signal: AbortSignal.timeout(30000)
  });
  const j = await r.json();
  if (!r.ok) throw new Error(pat + " → " + r.status + " " + ((j.error && (j.error.code || j.error.message)) || ""));
  return j;
}

const linkove = (await g("/payment_links?active=true&limit=100")).data;
const izhod = [];
for (const l of linkove) {
  const li = (await g("/payment_links/" + l.id + "/line_items?limit=10")).data;
  izhod.push({
    id: l.id, url: l.url, metadata: l.metadata,
    line_items: li.map((x) => ({ price: x.price && x.price.id, product: x.price && x.price.product, iznos: x.price && x.price.unit_amount, valuta: x.price && x.price.currency, kol: x.quantity, opisanie: x.description })),
    after_completion: l.after_completion,
    allow_promotion_codes: l.allow_promotion_codes,
    billing_address_collection: l.billing_address_collection,
    consent_collection: l.consent_collection,
    custom_fields: l.custom_fields,
    custom_text: l.custom_text,
    customer_creation: l.customer_creation,
    invoice_creation: l.invoice_creation && { enabled: l.invoice_creation.enabled },
    name_collection: l.name_collection,
    optional_items: l.optional_items,
    payment_method_collection: l.payment_method_collection,
    payment_method_types: l.payment_method_types,
    phone_number_collection: l.phone_number_collection,
    restrictions: l.restrictions,
    shipping_address_collection: l.shipping_address_collection,
    submit_type: l.submit_type,
    tax_id_collection: l.tax_id_collection,
    automatic_tax: l.automatic_tax,
    payment_intent_data: l.payment_intent_data,
    currency: l.currency
  });
}
const kodove = (await g("/promotion_codes?active=true&limit=100")).data.map((p) => ({ kod: p.code, id: p.id }));
console.log(JSON.stringify({ linkove: izhod, kodove }, null, 1));
