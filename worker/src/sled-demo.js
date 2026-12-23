/* Едно писмо на другия ден след откъса, ако песента не е платена (22.12.2026).
   ─────────────────────────────────────────────────────────────────────
   Защо: от 62 души с откъс 08–22.12 купиха 4, а след откъса автоматът млъкваше. И четиримата
   платиха между 3 и 42 часа след него и бяха дали разказ над 150 знака — затова писмото
   пуска пак припева, показва офертата и пита за още една случка. Без нова отстъпка: цената е тази от откъса.

   Праща се веднъж на поръчка и веднъж на имейл за NAP_DNI дни, 24–72 часа след откъса,
   между 9:00 и 21:00. На езика на формата; чуждите езици от 24.12.2026 (ezici/sled.js).

   КЛЮЧЪТ е таблицата napomnyania3 (migracii/2026-12-22-sled-demo.sql): няма ли я, не тръгва
   нищо. Спиране: DROP TABLE napomnyania3. Редът се записва ПРЕДИ пращането — при срив
   клиентът остава без писмо, но никога не получава две. */

import { ezikOtVid, imaPrevod, tekstove, podatelNa } from "./ezici.js";
import { SLED } from "./ezici/sled.js";
import { OTKAS } from "./ezici/otkas.js";
import { kamKasata } from "./kasa.js";
import { demoPlatena } from "./telegram.js";
import { toploPismo, malakPleyar, toploOferta, toploAbzac as A, toploVrazka, tekstOt } from "./pismo-toplo.js";
import { vrazkaNastroyki } from "./nastroyki.js";
import { esc } from "./vaucher.js";
import { bezPismaTekst } from "./bez-pisma.js";
import { NAP_DNI, NAP_NA_DEN, napomnyaniaDnes } from "./brif.js";

/* Откъсите преди този час не се закачат: 76 от хората получиха на 22.12 сутринта писмо с 20 %. */
export const SLED_DEMO_OT = "2026-12-22T07:00:00.000Z";
const OT_CH = 24, DO_CH = 72;
const KASA = /^https:\/\/(buy\.stripe\.com\/|pesenta-nap\.pesenta-nap\.workers\.dev\/kasa\/)/;

const BEZ_PISMA = "mailto:sales@pesenta.bg?subject=";
const mss = (sek) => { const n = Math.round(Number(sek)); return n > 0 ? Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0") : ""; };

/* Видът е от pismo-toplo.js, еднакъв с писмото с откъса: припевът, после офертата, после поканата за случка. */
export function sledDemoPismo(d) {
  const en = d.ezik === "en", L = imaPrevod(d.ezik) && SLED[d.ezik] ? tekstove(d.ezik) : null;
  const za = String(d.zaKogo || "").trim(), zaH = esc(za), ime = d.ime ? esc(d.ime) : "", kod = d.kod ? esc(d.kod) : "";
  const T = L ? {
    subject: SLED[d.ezik][0], pleyar: L.demo.zaglavie(""), pripev: L.demo.pripev, pusni: L.demo.pusni, nad: L.podzaglavie,
    zdravey: L.zdravey(ime), uvod: SLED[d.ezik][1], ostava: L.demo.samoPripev,
    nadpis: OTKAS[d.ezik][6], buton: OTKAS[d.ezik][0], belezhka: OTKAS[d.ezik][2], dolu: L.garanciya, sluchka: L.demo.poveche,
    zashto: SLED[d.ezik][2] + " " + toploVrazka(d.bez || BEZ_PISMA + encodeURIComponent(bezPismaTekst(d.ezik)[0]), bezPismaTekst(d.ezik)[0])
  } : en ? {
    subject: za ? "Shall we finish the song for " + za + "?" : "Shall we finish your song?",
    pleyar: za ? "The song for " + zaH : "Your song", pripev: "Chorus", pusni: "Play the chorus", nad: "Your offer",
    zdravey: "Hi" + (ime ? " " + ime : "") + "!",
    uvod: "The chorus of your song is ready:", ostava: "All that's left is the rest, with verses from your story.",
    nadpis: "The whole song", buton: "Order the whole song",
    belezhka: "Already applied to this song, and it works for other songs too.",
    nastr: "See or change the song settings",
    dolu: "With you within 24 hours, or you get your money back.",
    sluchka: '<b style="color:#F4F2FF;">Want to add something?</b> Reply with a sentence or two: a funny moment, a favourite saying, something only the two of you know. We\'ll put it in the verses.',
    zashto: "We're writing because you started a song with us. " + toploVrazka(d.bez || BEZ_PISMA + "No%20emails", bezPismaTekst("en")[0])
  } : {
    subject: za ? "Да довършим ли песента за " + za + "?" : "Да довършим ли песента ти?",
    pleyar: za ? "Песента за " + zaH : "Твоята песен", pripev: "Припев", pusni: "Пусни припева", nad: "Оферта за теб",
    zdravey: "Здравей" + (ime ? ", " + ime : "") + "!",
    uvod: "Припевът вече е готов:", ostava: "Остава цялата песен, с куплети от вашата история.",
    nadpis: d.video ? "Цялата песен с видео" : "Цялата песен", buton: "Поръчай цялата песен",
    belezhka: "Вече е приложен за тази песен." + (d.video ? "" : " Важи и за други песни."),
    nastr: "Виж или промени настройките на песента",
    dolu: "При теб до 24 часа след плащането — или ти връщаме парите.",
    sluchka: '<b style="color:#F4F2FF;">Искаш да добавиш нещо?</b> Отговори с едно-две изречения: смешна случка, любима дума, нещо, което само вие си знаете. Ще го сложим в куплетите.',
    zashto: "Пишем ти, защото започна поръчка на песен при нас. " + toploVrazka(d.bez || BEZ_PISMA + encodeURIComponent("Без писма"), bezPismaTekst("bg")[0])
  };
  return { subject: T.subject, html: toploPismo({
    lang: L ? d.ezik : en ? "en" : "bg", subject: T.subject, nadzaglavie: T.nad, zaglavie: esc(T.subject), zashto: T.zashto, predi: T.ostava,
    redove: [A(T.zdravey), A(T.uvod), '<div style="margin:10px 0 24px 0;">' + malakPleyar({ url: d.stranica, zaglavie: T.pleyar, pripev: T.pripev, dalzh: mss(d.sek), pusni: T.pusni }) + "</div>", A(T.ostava),
      toploOferta({ nadpis: T.nadpis, pct: d.pct, stara: d.stara, nova: d.cena, kod: d.kod, belezhka: T.belezhka, url: d.plashtane, buton: T.buton, dolu: T.dolu }),
      ...(d.nastroyki ? [A(toploVrazka(d.nastroyki, T.nastr))] : []),
      A(T.sluchka)]
  }) };
}

/* Отстъпката от страницата с откъса — само ако има и двете цени и новата е различна. */
function otstapka(meta, plashtane) {
  if (!meta.staraCena || !meta.novaCena || meta.staraCena === meta.novaCena) return {};
  let kod = "";
  try { kod = new URL(plashtane).searchParams.get("prefilled_promo_code") || ""; } catch (e) { kod = ""; }
  return /^[A-Z0-9-]{2,20}$/.test(kod) ? { kod, stara: meta.staraCena, pct: Number(meta.pct) || 10 } : {};
}

/* pom = { napomnyaneIme, sofiaParts, bezPisma, brevo, VATRESHNI } от index.js */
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
         AND b.created_at < d.izprateno_at   /* сменил е настройките след откъса → чака новия */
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
    else if (ezik !== "bg" && ezik !== "en" && !SLED[ezik]) prichina = "няма текст на " + ezik;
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
    const m = sledDemoPismo({
      bez: pom.vrazkaBezPisma ? await pom.vrazkaBezPisma(env, r.order_no) : "",
      ezik, ime: pom.napomnyaneIme(p), zaKogo: meta.ime, stranica: env.PUBLIC_BASE + "/demo/" + r.token,
      plashtane: plashtane + (plashtane.includes("?") ? "&" : "?") + "prefilled_email=" + encodeURIComponent(email) + "&ot=sled",
      cena: meta.novaCena || meta.staraCena || (String(p.plan) === "pesenVideo" ? "24,90 €" : "19,90 €"),
      ...otstapka(meta, plashtane), sek: meta.sek,
      nastroyki: ezik === "bg" ? await vrazkaNastroyki(env, r.token, meta) : "",
      video: String(p.plan || "") === "pesenVideo"
    });
    const rez = await pom.brevo(env, {
      sender: { name: ezik === "en" ? "Pesenta" : ezik !== "bg" ? podatelNa(ezik) : (env.MAIL_SENDER_NAME || "Песента"), email: env.MAIL_SENDER },
      replyTo: { email: env.MAIL_SENDER }, to: [{ email }], subject: m.subject, htmlContent: m.html, textContent: tekstOt(m.html), tags: ["sled-demo"]
    });
    await env.DB.prepare("UPDATE napomnyania3 SET ok = ?, error = ? WHERE order_no = ?")
      .bind(rez.ok ? 1 : 0, rez.ok ? null : String(rez.error).slice(0, 300), r.order_no).run();
    if (rez.ok) prateni++;
  }
  return { prateni };
}
