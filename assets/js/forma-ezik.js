/* Формата на /ru/ и /el/ (17.12.2026). Отделна от text-order.js и forma.js: те работят за български
   и английски и не се пипат.

   Едно изпращане = един запис в briefs на Worker-а (/brief). Оттам идват писмото до нас,
   демото и напомнянията. Езикът на КЛИЕНТА е във vid: „(RU)“ / „(EL)“, а езикът на ПЕСЕНТА в ezik.
   Имената на полетата и стойностите са на български, защото ги чете автоматът.

   Два бутона:
     · „към плащането“ — записва и отваря касата на същия език;
     · „първо откъс“   — записва без плащане; автоматът прави демо до 30 секунди. */
(function () {
  "use strict";
  var f = document.getElementById("forma-ezik");
  if (!f) return;
  var WORKER = "https://pesenta-nap.pesenta-nap.workers.dev";
  var EZ = document.documentElement.lang.toLowerCase().replace("zh-hant", "zh");                       /* ru | el | de | lt | et | lv | sk | hr */
  var PESEN = { ru: "Руски", el: "Гръцки", de: "Немски", lt: "Литовски", et: "Естонски", lv: "Латвийски", sk: "Словашки", hr: "Хърватски",
    ro: "Румънски", hu: "Унгарски", pl: "Полски", cs: "Чешки", sl: "Словенски", fi: "Фински", pt: "Португалски",
    it: "Италиански", es: "Испански", fr: "Френски", nl: "Нидерландски", sv: "Шведски", da: "Датски",
    tr: "Турски", uk: "Украински", ar: "Арабски", zh: "Китайски", "pt-br": "Португалски (Бразилия)" }[EZ];
  if (!PESEN) return;
  var el = function (id) { return document.getElementById(id); };
  var T = JSON.parse(el("forma-tekst").textContent);
  var err = el("f-err"), plati = el("f-plati"), otkas = el("f-otkas"), gotovo = el("f-gotovo");
  var platiTekst = plati.textContent, otkasTekst = otkas.textContent;
  var nomer = null;

  /* 21.12.2026, както order.js от 20.12: „назад“ от касата и презареждането не губят поръчката.
     Номерът остава за раздела (вторият опит презаписва същия бриф), а написаното — в черновата.
     Чисти ги thank-you.html след плащане. */
  var K_NO = "psn_ez_no_" + EZ, K_CH = "pesenta_draft_" + EZ;
  var POLETA = ["f-razkaz", "f-za", "f-data", "f-povod", "f-stil", "f-ime", "f-email"];
  try { nomer = sessionStorage.getItem(K_NO) || null; } catch (e) { /* без достъп до паметта */ }
  function pazi() {
    try {
      var o = {};
      POLETA.forEach(function (id) { if (el(id)) o[id] = el(id).value; });
      localStorage.setItem(K_CH, JSON.stringify(o));
    } catch (e) { /* без запис */ }
  }
  try {
    var ch = JSON.parse(localStorage.getItem(K_CH) || "null");
    if (ch) POLETA.forEach(function (id) { if (el(id) && !el(id).value && ch[id]) el(id).value = ch[id]; });
  } catch (e) { /* без чернова */ }
  f.addEventListener("input", pazi);
  f.addEventListener("change", pazi);

  function greshka(t, pole) {
    err.textContent = t; err.classList.add("show");
    if (pole) { pole.classList.add("invalid"); pole.setAttribute("aria-invalid", "true"); pole.focus(); }
  }
  function chisto() {
    err.textContent = ""; err.classList.remove("show");
    f.querySelectorAll(".invalid").forEach(function (p) { p.classList.remove("invalid"); p.removeAttribute("aria-invalid"); });
  }
  function novNomer() {
    var d = new Date(), dve = function (n) { return String(n).padStart(2, "0"); };
    return "PSN-" + String(d.getFullYear()).slice(2) + dve(d.getMonth() + 1) + dve(d.getDate()) + "-" +
      String(Math.floor(1000 + Math.random() * 9000));
  }
  function atr(k) { try { return sessionStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function v(id) { return (el(id).value || "").trim(); }

  function telo(demo) {
    return {
      order_no: nomer,
      vid: "бърза текстова (" + EZ.toUpperCase() + ")" + (demo ? " · иска откъс" : ""),
      povod: v("f-povod") || "— не е избран, виж разказа",
      event_date: v("f-data"),
      recipient: v("f-za").slice(0, 120),
      stilove: v("f-stil") || "— не са избрани, виж разказа",
      ezik: PESEN,
      ime: v("f-ime").slice(0, 80),
      razkaz: v("f-razkaz").slice(0, 7500),
      email: v("f-email"),
      landing: atr("psn_landing"),
      ref_parvi: atr("psn_ref"),
      ref_posleden: document.referrer || ""
    };
  }

  /* Чака отговор до 8 секунди. true = Worker-ът потвърди записа. */
  function zapishi(t) {
    var ctl = window.AbortController ? new AbortController() : null;
    var chas = setTimeout(function () { if (ctl) ctl.abort(); }, 8000);
    return fetch(WORKER + "/brief", {
      method: "POST", keepalive: true, signal: ctl ? ctl.signal : undefined,
      headers: { "Content-Type": "text/plain;charset=UTF-8" },   /* без preflight */
      body: JSON.stringify(t)
    }).then(function (r) { clearTimeout(chas); return r.ok; })
      .catch(function () { clearTimeout(chas); return false; });
  }

  function kasa(email) {
    return WORKER + "/kasa/pesen?client_reference_id=" + encodeURIComponent(nomer) +
      "&prefilled_email=" + encodeURIComponent(email) + "&locale=" + EZ;
  }

  function zaeti(da, koy) {
    plati.disabled = otkas.disabled = da;
    plati.textContent = da && koy === plati ? T.otvaryam : platiTekst;
    otkas.textContent = da && koy === otkas ? T.prashtam : otkasTekst;
  }

  function izprati(demo) {
    chisto();
    if (v("f-razkaz").length < (EZ === "zh" ? 10 : 20)) return greshka(T.razkaz, el("f-razkaz"));
    var email = v("f-email");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return greshka(T.email, el("f-email"));
    /* Отказът от 14-те дни се дава само при плащане; за безплатния откъс не се иска. */
    if (!demo && !el("f-saglasie").checked) return greshka(T.saglasie, el("f-saglasie"));
    if (!nomer) nomer = novNomer();
    try { sessionStorage.setItem(K_NO, nomer); } catch (e) { /* без запис */ }
    zaeti(true, demo ? otkas : plati);
    zapishi(telo(demo)).then(function (ok) {
      if (demo) {
        zaeti(false);
        if (!ok) return greshka(T.mrezha);
        if (window.psnSabitie) window.psnSabitie("Order Submitted", "откъс · " + EZ);
        f.hidden = true; gotovo.hidden = false;
        el("f-gotovo-email").textContent = email;
        el("f-gotovo-kasa").href = kasa(email);
        gotovo.focus({ preventScroll: true });
        el("order").scrollIntoView({ block: "start" });
        return;
      }
      /* Без потвърден разказ не пращаме към касата: писмото за поръчката идва само от този запис. */
      if (!ok) { zaeti(false); return greshka(T.mrezha); }
      if (window.psnSabitie) window.psnSabitie("Order Submitted", "бърза · " + EZ);
      location.href = kasa(email);
    });
  }

  f.addEventListener("submit", function (e) { e.preventDefault(); izprati(false); });
  otkas.addEventListener("click", function () { izprati(true); });
  /* Назад от Stripe: браузърът връща страницата от паметта с изключени бутони. */
  window.addEventListener("pageshow", function (e) { if (e.persisted) zaeti(false); });
})();
