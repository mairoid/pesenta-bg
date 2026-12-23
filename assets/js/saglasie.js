/* Песента — прозорец за бисквитките и пикселът на Meta (08.11.2026)
   ─────────────────────────────────────────────────────────────────
   Рекламата във Facebook/Instagram има нужда да вижда кой поръчва, а това иска
   бисквитки. Затова: нищо от Meta не се зарежда преди „Приемам“, двата бутона са
   равностойни, а отказът се помни също като приемането.

   Докато PIXEL_ID е празен, този файл не прави нищо: няма прозорец, няма заявки. */
(function () {
  "use strict";

  var PIXEL_ID = "1134959228908052";
  var KLUCH = "pesenta_saglasie";
  var VERSIA = 1;
  var SROK_MS = 182 * 24 * 60 * 60 * 1000;
  var CENA = 19.9;

  /* Личните страници на песните носят имена и истории, а plati.html и otkaz.html —
     номер на поръчка в адреса. Meta не бива да вижда нито едно от тях. */
  /* /ru/ и /el/ (17.12.2026): там реклами не водят, затова няма пиксел и няма въпрос за бисквитки. */
  var IZKLUCHENI = /^\/(ru\/|el\/|pesni\/|pesen(\.html)?$|plati(\.html)?$|otkaz(\.html)?$)/;
  var STR_KUPUVANE = /^\/(blagodarim|vaucher-blagodarim|en\/thank-you)(\.html)?$/;

  if (!PIXEL_ID || IZKLUCHENI.test(location.pathname)) return;

  /* Чуждите страници (/ru/, /de/ …): бутоните на техния език, политиката е английската. */
  var EZ = (document.documentElement.lang || "bg").slice(0, 2).toLowerCase();
  var DRUGI = {
    ru: ["Принять", "Отклонить", "Рекламные cookie Meta", "Cookie"],
    el: ["Αποδοχή", "Απόρριψη", "Cookies διαφήμισης Meta", "Cookies"],
    de: ["Akzeptieren", "Ablehnen", "Meta-Werbe-Cookies", "Cookies"],
    lt: ["Sutinku", "Nesutinku", "„Meta“ reklamos slapukai", "Slapukai"],
    et: ["Nõustun", "Keeldun", "Meta reklaamiküpsised", "Küpsised"],
    lv: ["Piekrītu", "Noraidu", "Meta reklāmas sīkdatnes", "Sīkdatnes"],
    sk: ["Súhlasím", "Odmietam", "Reklamné cookies Meta", "Cookies"],
    hr: ["Prihvaćam", "Odbijam", "Meta oglasni kolačići", "Kolačići"],
    ro: ["Accept", "Refuz", "Cookie-uri de publicitate Meta", "Cookie-uri"],
    hu: ["Elfogadom", "Elutasítom", "Meta hirdetési sütik", "Sütik"],
    pl: ["Akceptuję", "Odrzucam", "Reklamowe pliki cookie Meta", "Pliki cookie"],
    cs: ["Souhlasím", "Odmítám", "Reklamní cookies Meta", "Cookies"],
    sl: ["Sprejmem", "Zavrnem", "Oglasni piškotki Meta", "Piškotki"],
    fi: ["Hyväksyn", "Hylkään", "Metan mainosevästeet", "Evästeet"],
    pt: ["Aceitar", "Recusar", "Cookies de publicidade da Meta", "Cookies"],
    it: ["Accetto", "Rifiuto", "Cookie pubblicitari di Meta", "Cookie"],
    es: ["Aceptar", "Rechazar", "Cookies publicitarias de Meta", "Cookies"],
    fr: ["Accepter", "Refuser", "Cookies publicitaires Meta", "Cookies"],
    nl: ["Accepteren", "Weigeren", "Advertentiecookies van Meta", "Cookies"],
    sv: ["Godkänn", "Neka", "Metas annonskakor", "Kakor"],
    da: ["Accepter", "Afvis", "Metas annoncecookies", "Cookies"],
    tr: ["Kabul et", "Reddet", "Meta reklam çerezleri", "Çerezler"],
    uk: ["Прийняти", "Відхилити", "Рекламні cookie Meta", "Cookie"],
    ar: ["موافقة", "رفض", "ملفات تعريف الارتباط الإعلانية من Meta", "ملفات تعريف الارتباط"],
    zh: ["接受", "拒絕", "Meta 廣告 Cookie", "Cookie"]
  }[EZ];
  var EN = EZ === "en";
  var T = DRUGI ? {
    tekst: "?",
    priemi: DRUGI[0], otkaji: DRUGI[1], poveche: DRUGI[2], etiket: DRUGI[3],
    politika: "/en/privacy.html#cookies"
  } : EN ? {
    tekst: "?",
    priemi: "Accept", otkaji: "Decline", poveche: "Meta ad cookies", etiket: "Cookies",
    politika: "/en/privacy.html#cookies"
  } : {
    tekst: "?",
    priemi: "Приемам", otkaji: "Отказвам", poveche: "Бисквитки за реклами", etiket: "Бисквитки",
    politika: "/poveritelnost.html#biskvitki"
  };

  /* В частен режим localStorage може да хвърли — тогава питаме при всяко посещение. */
  function chetene() {
    try {
      var z = JSON.parse(localStorage.getItem(KLUCH) || "null");
      if (z && z.v === VERSIA && Date.now() - z.d < SROK_MS) return z;
    } catch (e) { /* няма запис */ }
    return null;
  }
  function zapis(prie) {
    var star = chetene() || {};
    try {
      localStorage.setItem(KLUCH, JSON.stringify({ v: VERSIA, prie: prie, d: Date.now(), kupeno: star.kupeno }));
    } catch (e) { /* без запомняне */ }
  }

  var pusnat = false;

  function vrashtane(adres) {
    try { history.replaceState(history.state, "", adres); } catch (e) { /* адресът остава */ }
  }

  function pusni() {
    if (pusnat) return;
    pusnat = true;

    var q = new URLSearchParams(location.search);
    /* 23.12.2026: адресът се чисти на ВСЯКА страница със session_id (и /de/thank-you, /tr/thank-you …),
       не само на българските. Продажба за Meta се брои пак само на STR_KUPUVANE. */
    var tayna = q.get("session_id");
    var sid = STR_KUPUVANE.test(location.pathname) ? tayna : null;
    var adres = location.href;

    /* session_id отваря документа за продажбата, а Meta записва адреса на страницата.
       Затова адресът е без параметри, докато пикселът работи. Страницата вече е прочела
       номера си, а след това адресът се връща, за да не се счупи презареждането. */
    if (tayna) {
      vrashtane(location.pathname);
      /* Иначе следващата страница получава адреса с номера като „откъде идваш“, а пикселът го чете. */
      var ref = document.createElement("meta");
      ref.name = "referrer";
      ref.content = "no-referrer";
      document.head.appendChild(ref);
    }

    var n = window.fbq = function () {
      if (n.callMethod) n.callMethod.apply(n, arguments); else n.queue.push(arguments);
    };
    if (!window._fbq) window._fbq = n;
    n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    n.disablePushState = true;

    /* autoConfig събира сам бутони и съдържание от страницата, а във формата има
       разкази за истински хора. Трябва да е изключено преди init. */
    window.fbq("set", "autoConfig", false, PIXEL_ID);
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");

    if (sid) {
      var zap = chetene() || {};
      var belezhka = sid.slice(-12);
      /* Презареждане на страницата не бива да брои втора продажба. Видео, доплатено към
         готова песен (video=1, 5 €), не е нова поръчка и не се брои. */
      if (zap.kupeno !== belezhka && q.get("video") !== "1") {
        window.fbq("track", "Purchase", { value: CENA, currency: "EUR", content_type: "product" });
        try {
          zap.kupeno = belezhka;
          localStorage.setItem(KLUCH, JSON.stringify(zap));
        } catch (e) { /* без запомняне */ }
      }
    }

    var s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    function vurni() { if (tayna) setTimeout(function () { vrashtane(adres); }, 3000); }
    s.onload = vurni;
    s.onerror = vurni;
    document.head.appendChild(s);
  }

  /* Само имена на събития. Пояснението към тях (d) остава при нас. */
  var SABITIYA = { "Order Form Open": "InitiateCheckout", "Voucher Checkout": "InitiateCheckout", "Order Submitted": "Lead", "Magnet Lead": "Lead" };
  var pratili = {};
  function kamMeta(ime) {
    var s = SABITIYA[ime];
    /* Формата вика и psnSabitie, и plausible за една и съща поръчка, затова по веднъж на страница. */
    if (!pusnat || !window.fbq || !s || pratili[s]) return;
    pratili[s] = true;
    window.fbq("track", s);
  }

  var star = window.psnSabitie;
  window.psnSabitie = function (ime, detail) {
    try { kamMeta(ime); } catch (e) { /* без Meta */ }
    if (star) star(ime, detail);
  };
  /* Съветникът в poruchka.html (order.js) не вика psnSabitie, а само това име. */
  window.plausible = function (ime) {
    if (ime === "Order Submitted") { try { kamMeta(ime); } catch (e) { /* без Meta */ } }
  };

  var prozorec = null;

  function skrii() {
    if (prozorec) prozorec.remove();
    prozorec = null;
  }

  function iztrii() {
    ["_fbp", "_fbc"].forEach(function (b) {
      document.cookie = b + "=; Max-Age=0; path=/";
      document.cookie = b + "=; Max-Age=0; path=/; domain=." + location.hostname;
    });
  }

  function stil() {
    if (document.getElementById("saglasie-stil")) return;
    var s = document.createElement("style");
    s.id = "saglasie-stil";
    s.textContent =
      ".saglasie{position:fixed;left:8px;right:8px;bottom:8px;z-index:1000;width:fit-content;max-width:calc(100% - 16px);margin:0 auto;padding:6px 6px 6px 12px;" +
      "display:flex;align-items:center;gap:8px;flex-wrap:wrap;" +
      "background:var(--bg-soft,#14132b);color:var(--text,#f4f2ff);border:1px solid var(--border,rgba(255,255,255,.1));" +
      "border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.35);font-size:.78rem;line-height:1.3}" +
      ".saglasie p{margin:0;flex:1 1 auto}" +
      /* Цели за пръст (23.11.2026, преглед по HIG): бутоните бяха 32 px, връзката 17.
         Бутоните стават 44; връзката получава поле отгоре и отдолу, което с
         отрицателния margin не мести реда. */
      ".saglasie a{color:var(--orange,#ffa14d);text-decoration:underline;display:inline-block;padding:13px 0;margin:-13px 0}" +
      ".saglasie-btn{display:flex;gap:6px;flex:0 0 auto}" +
      /* виж „psn-pishe“ най-долу: лентата стои скрита и миг след излизане от поле */
      "html.psn-pishe .saglasie{display:none!important}" +
      ".saglasie-btn button{min-height:44px;padding:0 12px;font:inherit;font-weight:700;cursor:pointer;" +
      "color:var(--text,#f4f2ff);background:var(--surface-strong,rgba(255,255,255,.08));" +
      "border:1px solid var(--border,rgba(255,255,255,.1));border-radius:8px}" +
      /* Докато лентата е на екрана, краят на страницата не бива да остава под нея —
         иначе закриваше „Бисквитки“ в подвала. 72 px = лентата (≈58) + 8 отдолу + малко въздух. */
      "body:has(.saglasie){padding-bottom:72px}";
    document.head.appendChild(s);
  }

  function pokaji() {
    if (prozorec) return;
    stil();
    var d = document.createElement("div");
    d.className = "saglasie";
    d.setAttribute("role", "region");
    d.setAttribute("aria-label", T.etiket);

    var p = document.createElement("p");
    var a = document.createElement("a");
    a.href = T.politika;
    a.textContent = T.poveche;
    p.appendChild(a);
    p.appendChild(document.createTextNode(T.tekst));

    var b = document.createElement("div");
    b.className = "saglasie-btn";
    function buton(tekst, fn) {
      var x = document.createElement("button");
      x.type = "button";
      x.textContent = tekst;
      x.addEventListener("click", fn);
      b.appendChild(x);
    }
    buton(T.priemi, function () { zapis(true); skrii(); pusni(); });
    buton(T.otkaji, function () {
      var beshe = pusnat;
      zapis(false);
      skrii();
      iztrii();
      /* Вече зареденият пиксел не може да се махне иначе. */
      if (beshe) location.reload();
    });

    d.appendChild(p);
    d.appendChild(b);
    document.body.appendChild(d);
    prozorec = d;
  }

  /* 20.12.2026: style.css крие лентата, докато се пише в поле. Натиснеш ли бутон, полето губи
     фокуса още преди натискането да се отчете — лентата изскачаше обратно точно под пръста и
     „Напред“ в най-долните 72 px не хващаше от първия път (poruchka.html). Затова държим
     лентата скрита още 400 ms след излизане от полето. */
  var pisheTm;
  document.addEventListener("focusin", function (e) {
    if (e.target && e.target.matches && e.target.matches("input, textarea, select")) { clearTimeout(pisheTm); document.documentElement.classList.add("psn-pishe"); }
  });
  document.addEventListener("focusout", function () {
    clearTimeout(pisheTm);
    pisheTm = setTimeout(function () { document.documentElement.classList.remove("psn-pishe"); }, 400);
  });

  /* Оттеглянето трябва да е толкова лесно, колкото приемането: бутон в политиката. */
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-saglasie-promeni]");
    if (t) { e.preventDefault(); pokaji(); }
  });

  var izbor = chetene();
  /* Одит 01.12 (П2): на телефон при първо идване лентата заемаше 58 от 812 px заедно с коледната
     лента и главата и покриваше реда под заглавието. Сега излиза при първото превъртане или
     докосване, или след 6 s — до тогава нищо не се зарежда (пикселът чака съгласие). */
  if (!izbor) {
    var izlez = function (e) {
      window.removeEventListener("scroll", izlez); window.removeEventListener("pointerdown", izlez); window.removeEventListener("keydown", izlez);
      clearTimeout(tm);
      /* 20.12.2026: при докосване лентата излиза чак след самото натискане. Тя свива формата
         за поръчка със 72 px и бутонът долу се местеше между „пръстът долу“ и „пръстът горе“ —
         първото натискане на „Плати“ след презареждане не хващаше нищо. */
      if (e && e.type === "pointerdown") setTimeout(pokaji, 400); else pokaji();
    };
    var tm = setTimeout(izlez, 6000);
    window.addEventListener("scroll", izlez, { passive: true }); window.addEventListener("pointerdown", izlez); window.addEventListener("keydown", izlez);
  }
  else if (izbor.prie) pusni();
})();
