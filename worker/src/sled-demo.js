/* Едно писмо на другия ден след откъса, ако песента не е платена (22.12.2026).
   ─────────────────────────────────────────────────────────────────────
   Защо: от 62 души с откъс 08–22.12 купиха 4, а след откъса автоматът млъкваше. И четиримата
   платиха между 3 и 42 часа след него и бяха дали разказ над 150 знака — затова писмото
   напомня за припева и пита за още една случка. Без нова отстъпка: цената е тази от откъса.

   Праща се веднъж на поръчка и веднъж на имейл за NAP_DNI дни, 24–72 часа след откъса,
   между 9:00 и 21:00. Само на клиенти от българската и английската форма.

   КЛЮЧЪТ е таблицата napomnyania3 (migracii/2026-12-22-sled-demo.sql): няма ли я, не тръгва
   нищо. Спиране: DROP TABLE napomnyania3. Редът се записва ПРЕДИ пращането — при срив
   клиентът остава без писмо, но никога не получава две. */

import { ezikOtVid } from "./ezici.js";
import { kamKasata } from "./kasa.js";
import { demoPlatena } from "./telegram.js";
import { NAP_DNI, NAP_NA_DEN, napomnyaniaDnes } from "./brif.js";

/* Откъсите преди този час не се закачат: 76 от хората получиха на 22.12 сутринта писмо с 20 %. */
export const SLED_DEMO_OT = "2026-12-22T07:00:00.000Z";
const OT_CH = 24, DO_CH = 72;
const KASA = /^https:\/\/(buy\.stripe\.com\/|pesenta-nap\.pesenta-nap\.workers\.dev\/kasa\/)/;

/* pom = { brandPismo, pismoAbzac, pismoButon, napomnyaneIme, esc, sofiaParts, bezPisma, VATRESHNI } от index.js */
export function sledDemoPismo(pom, d) {
  const { brandPismo, pismoAbzac: A, pismoButon, esc } = pom;
  const en = d.ezik === "en";
  const za = String(d.zaKogo || "").trim(), ime = d.ime ? esc(d.ime) : "";
  const vrazka = (t) => '<a href="' + esc(d.plashtane) + '" style="color:#F4F2FF;">' + t + "</a>";
  const malko = "font-size:13px;color:#A9A4C9;";
  if (en) {
    const subject = za ? "What should we add to the song for " + za + "?" : "What should we add to your song?";
    return { subject, html: brandPismo(subject, "Hi" + (ime ? " " + ime : "") + ",", [
      A("We sent you the chorus of " + (za ? "the song for " + esc(za) : "your song") + ". Here it is again:"),
      pismoButon(d.stranica, "Play the chorus"),
      A("The chorus is only the start. The verses are about your story: one funny moment, a favourite saying, something only the two of you know."),
      A("<strong>Reply to this email with a sentence or two</strong> and we'll put it in the song. If you'd like something changed, tell us that too."),
      A("Happy with it already? " + vrazka("Order the whole song here") + " for " + esc(d.cena) + ". It is with you within 24 hours after payment, or you get your money back."),
      A("If you no longer need the song, there is nothing you need to do. We won't write about this order again.", malko)
    ], "en") };
  }
  const subject = za ? "Какво да добавим в песента за " + za + "?" : "Какво да добавим в песента ти?";
  return { subject, html: brandPismo(subject, "Здравей" + (ime ? ", " + ime : "") + ",", [
    A("Пратихме ти припева на песента" + (za ? " за " + esc(za) : " ти") + ". Ето го пак:"),
    pismoButon(d.stranica, "Пусни припева"),
    A("Припевът е само началото. Куплетите са за вашата история: смешна случка, любима дума, нещо, което само вие си знаете."),
    A("<strong>Отговори на това писмо с едно-две изречения</strong> и ще ги сложим в песента. Ако искаш нещо да е различно, кажи ни и това."),
    A("Харесва ти и така? " + vrazka("Поръчай цялата песен" + (d.video ? " с видеото" : "")) + " за " + esc(d.cena) + ". " +
      (d.video ? "Песента и видеото са" : "Тя е") + " при теб до 24 часа след плащането — или ти връщаме парите."),
    A("Ако вече не ти трябва, не е нужно да правиш нищо. Повече няма да ти пишем за тази поръчка.", malko)
  ], "bg") };
}

export async function sledDemoCron(env, pom, sega) {
  sega = sega || new Date();
  const nishto = (prichina) => ({ prateni: 0, prichina });
  if (!env.BREVO_API_KEY || !env.MAIL_SENDER || !env.PUBLIC_BASE || !env.PESNI) return nishto("липсва настройка");
  const sofia = pom.sofiaParts(sega), chas = Number(sofia.time.slice(0, 2));
  if (chas < 9 || chas >= 21) return nishto("нощ");
  const predi = (ch) => new Date(sega.getTime() - ch * 3600e3).toISOString();
  const ot = predi(DO_CH) > SLED_DEMO_OT ? predi(DO_CH) : SLED_DEMO_OT;
  let redove;
  try {
    redove = (await env.DB.prepare(`SELECT d.order_no, d.token, d.izprateno_at, b.created_at, b.vid, b.poleta
       FROM demota d JOIN briefs b ON b.order_no = d.order_no
       LEFT JOIN napomnyania3 n ON n.order_no = d.order_no
       WHERE d.status = 'izprateno' AND d.izprateno_at >= ? AND d.izprateno_at <= ? AND n.order_no IS NULL
       ORDER BY d.izprateno_at DESC`).bind(ot, predi(OT_CH)).all()).results || [];
  } catch (e) {
    if (/no such table/i.test(String(e && e.message || e))) return nishto("изключено: няма napomnyania3");
    throw e;
  }
  if (!redove.length) return { prateni: 0 };

  let dnes = await napomnyaniaDnes(env.DB, sega), prateni = 0;
  for (const r of redove) {
    let p = {};
    try { p = JSON.parse(r.poleta || "{}") || {}; } catch (e) { p = {}; }
    const email = String(p.email || "").trim().toLowerCase(), ezik = ezikOtVid(r.vid);
    let meta = null, prichina = "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) prichina = "без имейл";
    else if (pom.VATRESHNI.test(email)) prichina = "вътрешен адрес";
    else if (ezik !== "bg" && ezik !== "en") prichina = "няма текст на " + ezik;
    else if (await pom.bezPisma(env.DB, email)) prichina = "без писма";
    else if (/^\d{4}-\d{2}-\d{2}$/.test(String(p.event_date || "")) && p.event_date < sofia.date) prichina = "поводът мина";
    else if (await env.DB.prepare("SELECT 1 FROM napomnyania3 WHERE email = ? AND created_at >= ? LIMIT 1")
      .bind(email, predi(NAP_DNI * 24)).first()) prichina = "писано му е за друга поръчка";
    else prichina = await demoPlatena(env.DB, r.order_no, email, r.created_at);
    if (!prichina) {
      try {
        const o = /^[0-9a-f]{16}$/.test(r.token || "") ? await env.PESNI.get("demo/" + r.token + ".json") : null;
        meta = o ? JSON.parse(await o.text()) : null;
      } catch (e) { meta = null; }
      if (!meta || meta.porachka !== r.order_no || !KASA.test(meta.plashtane || "")) prichina = "няма страница с откъса";
    }
    if (!prichina && dnes + prateni >= NAP_NA_DEN) break;   /* утре пак, без записано решение */

    /* Редът първо; ако друго пускане го е записало, не пращаме. */
    const z = await env.DB.prepare("INSERT OR IGNORE INTO napomnyania3 (order_no, created_at, email, ok, error) VALUES (?,?,?,0,?)")
      .bind(r.order_no, sega.toISOString(), prichina ? null : email, prichina || "праща се").run();
    if (prichina || !(z.meta && z.meta.changes > 0)) continue;

    const plashtane = kamKasata(env, meta.plashtane);
    const m = sledDemoPismo(pom, {
      ezik, ime: pom.napomnyaneIme(p), zaKogo: meta.ime, stranica: env.PUBLIC_BASE + "/demo/" + r.token,
      plashtane: plashtane + (plashtane.includes("?") ? "&" : "?") + "prefilled_email=" + encodeURIComponent(email),
      cena: meta.novaCena || meta.staraCena || (String(p.plan) === "pesenVideo" ? "24,90 €" : "19,90 €"),
      video: String(p.plan || "") === "pesenVideo"
    });
    const rez = await pom.brevo(env, {
      sender: { name: ezik === "en" ? "Pesenta" : (env.MAIL_SENDER_NAME || "Песента"), email: env.MAIL_SENDER },
      replyTo: { email: env.MAIL_SENDER }, to: [{ email }], subject: m.subject, htmlContent: m.html, tags: ["sled-demo"]
    });
    await env.DB.prepare("UPDATE napomnyania3 SET ok = ?, error = ? WHERE order_no = ?")
      .bind(rez.ok ? 1 : 0, rez.ok ? null : String(rez.error).slice(0, 300), r.order_no).run();
    if (rez.ok) prateni++;
  }
  return { prateni };
}
