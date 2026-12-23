/* Песента — поръчков wizard: стъпки, валидация, промо кодове, изпращане на заявка */
(function () {
  "use strict";

  /* ---------- Plausible: помощник за custom events ----------
     Само добавя събития успоредно на съществуващото поведение — не блокира
     и не променя нищо, ако скриптът не се е заредил (adblock, бавна мрежа). */
  function trackPlausible(name, props) {
    if (window.plausible) window.plausible(name, props ? { props: props } : undefined);
    /* До 10.11.2026 изпращането от тази страница не стигаше до таблицата sabitiya:
       Plausible го няма от 18.08, а psnSabitie не се викаше. */
    if (window.psnSabitie) window.psnSabitie(name, (props && props.method) || "");
  }

  /* ---------- Фунията на формата (10.11.2026) ----------
     Къде се отказват хората: първо докосване на формата, всяка стъпка напред
     и полето, което спира изпращането. Само номер на стъпка или име на поле,
     без текст от формата. По веднъж на страница, за да не броим едно и също. */
  var pratenoFuniya = {};
  function funiya(ime, detail) {
    var k = ime + "|" + detail;
    if (pratenoFuniya[k] || !window.psnSabitie) return;
    pratenoFuniya[k] = true;
    window.psnSabitie(ime, detail);
  }

  /* ============ Конфигурация (редактирай тук) ============ */

  /* Един и същ (вече активиран) адрес в два вида ендпойнт:
     AJAX — за заявки без прикачен файл, остава на страницата;
     нативен POST — когато има аудио, защото FormSubmit приема прикачени
     файлове само през multipart форма, не през AJAX.
     Щом намериш случайния низ от активационния имейл, сложи него в
     FORM_TARGET — пощата ти изчезва от публичния JS, ендпойнтите не се
     променят. */
  var FORM_TARGET = "rusev.miro@gmail.com";
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/" + FORM_TARGET;
  var FORM_ENDPOINT_NATIVE = "https://formsubmit.co/" + FORM_TARGET;
  var THANKS_URL = "https://pesenta.bg/blagodarim.html";
  /* Брифът към worker-а (D1): дотук го пращаше само бързата форма (text-order.js),
     затова пълните поръчки стояха в админа като „без разказ“, а картичката
     нямаше откъде да вземе името на получателя. Същият beacon, същото text/plain. */
  var BRIEF_ENDPOINT = "https://pesenta-nap.pesenta-nap.workers.dev/brief";
  var SNIMKI_ENDPOINT = "https://pesenta-nap.pesenta-nap.workers.dev/snimki";
  function atr(k) { try { return sessionStorage.getItem(k) || ""; } catch (e) { return ""; } }
  var ORDER_EMAIL = "sales@pesenta.bg";

  var PLANS = {
    pesen: { label: "Песен по поръчка", price: 19.9, desc: "авторски текст, безплатна корекция, MP3 + текст" },
    pesenVideo: { label: "Песен + персонализирано видео", price: 24.9, desc: "песента плюс видео със снимките на клиента" }
  };
  /* Срокът е до 24 часа за всички (21.09.2026); платената експресна изработка (+9,90 €)
     отпадна. За същия ден — имейл или телефон, при възможност. */
  var ORDER_PHONE = "+359 899 456 326";

  /* Повод от URL (?povod=...) → чип във формата */
  var POVOD_MAP = {
    "rojden-den": "Рожден ден",
    "svatba": "Сватба",
    "ergensko": "Ергенско",
    "godishnina": "Годишнина",
    "bebe": "Бебе",
    "firmeno": "Фирмено събитие",
    /* Псевдоними за SEO страниците pesen-za-*.html — сочат към същите
       чипове, само с ключ, който съвпада с името на съответната страница.
       07.09.2026: „Ергенско / Моминско“ и „Бебе / Кръщене“ са вече по два чипа. */
    "mominsko": "Моминско",
    "jubilej": "Юбилей",
    "bebeski": "Бебе",
    /* Вълна А по pesenta-flags/povodi-razshirenie.md (07.09.2026): ключът е
       slug-ът на страницата podarak-pesen-za-<slug>.html. */
    "krashtene": "Кръщене",
    "pensionirane": "Пенсиониране",
    "godej": "Годеж",
    "abiturientski-bal": "Абитуриентски бал",
    "imen-den": "Имен ден",
    "mama": "За мама",
    "palnoletie": "Пълнолетие",
    /* Вълна Б */
    "diplomirane": "Дипломиране",
    "nov-dom": "Нов дом",
    "uchitel": "За учител",
    "kumove": "За кумовете",
    "lovec": "За ловец",
    /* Картата "Шега / Изненада" в "Има повод? Има песен." няма собствена
       SEO страница — сочи направо към формата с този повод. */
    "shega": "Шега / Изненада",
    /* Сезонните страници podarak-za-<slug>.html (21.09.2026) — дотогава бутоните им
       водеха към формата без повод. */
    "koleda": "Коледа",
    "nova-godina": "Нова година",
    "sveti-valentin": "Свети Валентин"
  };

  /* Човекът от URL (?za=<slug>) → опция в „Какъв ти е този човек?“. Идва от страниците
     podarak-za-<slug>.html: там поводът не се знае, но човекът — да (21.09.2026). */
  var ZA_MAP = {
    "tatko": "Майка / Баща", "baba": "Баба / Дядо", "dyado": "Баба / Дядо",
    "saprug": "Половинка / Партньор", "sapruga": "Половинка / Партньор", "gadzhe": "Половинка / Партньор",
    "sestra": "Брат / Сестра", "brat": "Брат / Сестра", "priyatelka": "Приятел / Приятелка",
    "shef": "Шеф", "krastnik": "Кръстник / Кръстница", "trenyor": "Треньор",
    "uchitel": "Учител", "kumove": "Кумове", "lovec": "Ловец",
    /* плочките „За кого е песента?“ на началната (04.12.2026) */
    "polovinka": "Половинка / Партньор", "roditel": "Майка / Баща", "priyatel": "Приятел / Приятелка",
    "dete": "Син / Дъщеря", "kolega": "Колега", "men": "Песента е за мен"
  };

  /* Промо кодове: код → процент отстъпка. Същият списък стои и в payments.js (promos) —
     plati.html смята цената по него. Сменят се на двете места и в Stripe. Има ли кодът край в
     Stripe, същият час влиза и в promosDo (payments.js). */
  var PROMOS = {
    "PESEN10": 10,
    "SONG10": 10,
    "PRIYATELI20": 20,
    "KOLEDA50": 50
  };
  /* Кодовете, които важат и за песен с видео (22.12.2026): купонът на PRIYATELI20 в Stripe
     вече не е вързан за продукт. Копие на promosVideo в payments.js. */
  var PROMOS_VIDEO = ["PRIYATELI20", "SONG10"];
  function promoVazhi() {
    return !!state.promoPct && (state.plan === "pesen" || PROMOS_VIDEO.indexOf(state.promoCode) !== -1);
  }
  /* Код с краен срок (23.12.2026). Срокът е само в payments.js (promosDo). Връща деня, на който е
     изтекъл („23.12“), или "", докато важи. */
  function promoIzteche(code) {
    var c = window.PESENTA_PAYMENTS;
    return (c && c.promoIzteche && c.promoIzteche(code)) || "";
  }

  /* ============ Състояние ============ */

  var state = {
    step: 1,
    plan: "pesen",
    promoCode: null,
    promoPct: 0,
    promoIztekal: null   /* въведен, но вече изтекъл код — цената е редовната и пише защо */
  };
  /* Броят на стъпките идва от страницата (13.11.2026): poruchka.html има три,
     poruchay.html — пет, по един въпрос на екран. Кодът е общ за двете. */
  var TOTAL_STEPS = document.querySelectorAll(".wizard-step").length || 3;
  /* poruchay.html: след изпращането човек отива право на касата, както при бързата
     форма на началната. В poruchka.html остава междинният екран „Остана плащането“. */
  var NAPRAVO_KASA = !!(document.getElementById("order-form") && document.getElementById("order-form").hasAttribute("data-napravo-kasa"));
  /* Английската форма (en/order.html, 04.12.2026) ползва същия файл. На английски е само
     това, което вижда клиентът; брифът и писмото до нас остават на български — стойностите
     на плочките (data-value) са българските и там. */
  var EN = document.documentElement.lang === "en";
  /* Другите езици (22.12.2026): <код>/order.html се прави от en/order.html с tools/ezici/forma.mjs.
     Преводът е в #forma-tekst и се търси по АНГЛИЙСКИЯ надпис; числата в него са „#“ и се връщат
     по ред. Липсва ли превод, остава английският — генераторът обаче спира, ако има такъв. */
  var EZ = document.documentElement.lang.toLowerCase().replace("zh-hant", "zh");
  var DRUG = EZ !== "bg" && EZ !== "en";
  var RECHNIK = {}, OT_STR = {};
  if (DRUG) try {
    var paket = JSON.parse(document.getElementById("forma-tekst").textContent);
    RECHNIK = paket.t; OT_STR = paket;
  } catch (e) { /* остава английски */ }
  function t2(bg, en) {
    if (!DRUG) return EN ? en : bg;
    if (RECHNIK[en]) return RECHNIK[en];
    var ch = [], v = RECHNIK[en.replace(/\d+/g, function (n) { ch.push(n); return "#"; })];
    return v ? v.replace(/#/g, function () { return ch.shift(); }) : en;
  }
  window.PSN_T = t2;   /* forma.js се зарежда след този файл */
  /* Касата на същия език е на Worker-а, както във forma-ezik.js. */
  function kasaDrug(orderNo, email) {
    return "https://pesenta-nap.pesenta-nap.workers.dev/kasa/pesen?client_reference_id=" + encodeURIComponent(orderNo) +
      (email ? "&prefilled_email=" + encodeURIComponent(email) : "") + "&locale=" + EZ;
  }
  var VID = "пълна форма" + (EN || DRUG ? " (" + EZ.toUpperCase() + ")" : "");   /* по наставката Worker-ът пише на езика на клиента */
  var ZA_EZIK = DRUG ? " · " + EZ : "";
  /* Другите езици пазят своя чернова и номер — чисти ги <код>/thank-you.html след плащане. */
  var K_CHERNOVA = DRUG ? "pesenta_draft_" + EZ : "pesenta_draft";
  var K_NOMER = DRUG ? "psn_ez_no_" + EZ : "psn_ranno_no";
  var PLAN_EN = { pesen: "Custom song", pesenVideo: "Song + personalised video" };
  function planNadpis() { return EN || DRUG ? t2("", PLAN_EN[state.plan]) : PLANS[state.plan].label; }
  function posledenNadpis() { return NAPRAVO_KASA ? t2("Продължи към плащане", "Continue to payment") : "Изпрати заявката"; }

  /* Записано гласово съобщение (Blob) — прикача се към заявката */
  var voiceBlob = null;
  /* Снимки за обложката: [{ blob, name, url }] — смалени копия, не оригиналите (23.09.2026). */
  var snimki = [];
  var SNIMKI_MAX = 30, SNIMKI_PX = 1600, SNIMKI_MB = 6;
  var SNIMKI_GRUPA = 5, SNIMKI_GRUPA_BAJTA = 3.5 * 1048576; // една заявка към Worker-а = едно писмо

  var form = document.getElementById("order-form");
  var errBox = document.getElementById("form-error");
  var btnNext = document.getElementById("btn-next");
  var btnBack = document.getElementById("btn-back");
  /* Първото докосване на формата е „отворена форма“: самото зареждане на
     страницата още не е намерение (всеки клик от реклама води тук). */
  var orderForm = document.getElementById("order-form");
  if (orderForm) {
    ["focusin", "change"].forEach(function (ev) {
      orderForm.addEventListener(ev, function () { funiya("Order Form Open", "poruchka" + ZA_EZIK); }, true);
    });
  }

  /* ============ Помощни ============ */

  function eur(n) {
    if (DRUG) return (OT_STR.cena || "# €").replace("#", n.toFixed(2).replace(".", OT_STR.tochka ? "." : ","));
    return "€" + (EN ? n.toFixed(2) : n.toFixed(2).replace(".", ","));
  }
  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }
  function chipValues(containerId) {
    return Array.prototype.map.call(
      document.querySelectorAll("#" + containerId + " .chip.selected"),
      function (c) { return c.getAttribute("data-value"); }
    );
  }
  /* Грешката се съобщава на две места, защото само едното не стига:
     в #form-error (role="alert" — екранният четец я прочита веднага) И
     върху самото поле (aria-invalid + фокус). Без второто потребителят
     чува „въведи валиден имейл", но не е отведен до полето и трябва да
     го търси сам из три стъпки. */
  function showError(msg, fieldId) {
    errBox.textContent = msg;
    errBox.classList.add("show");
    if (!fieldId) return;
    var el = document.getElementById(fieldId);
    if (!el) return;
    el.setAttribute("aria-invalid", "true");
    /* 12.12.2026 (modern-web-guidance, accessible-error-announcement): текстът на грешката
       е описание на полето, докато се вижда — фокусът на полето го прочита пак. */
    vrazhiGreshka(el, true);
    el.focus();
  }
  function vrazhiGreshka(el, da) {
    if (!errBox.id) return;
    var ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter(function (id) {
      return id && id !== errBox.id;
    });
    if (da) ids.push(errBox.id);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  }
  function clearError() {
    errBox.textContent = "";
    errBox.classList.remove("show");
    document.querySelectorAll("[aria-invalid]").forEach(function (el) {
      el.removeAttribute("aria-invalid");
      vrazhiGreshka(el, false);
    });
  }

  /* ============ Чипове ============ */

  document.querySelectorAll(".chips").forEach(function (group) {
    var single = group.hasAttribute("data-single");
    group.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      if (single) {
        group.querySelectorAll(".chip.selected").forEach(function (c) {
          if (c !== chip) c.classList.remove("selected");
        });
      }
      chip.classList.toggle("selected");
      /* свитият списък (дошъл с ?povod=) се разгъва, щом изборът бъде махнат —
         иначе остава ред само с „Друг повод“ */
      if (group.classList.contains("svito") && !group.querySelector(".chip.selected")) razganiPovodite();
      if (group.id === "style-chips") updateStyleCount();
      saveDraft();
    });
  });

  /* „Друг повод“: показва всички чипове; избраният остава първи. */
  function razganiPovodite() {
    var g = document.getElementById("occasion-chips"), b = document.getElementById("occasion-oshte");
    if (g) g.classList.remove("svito");
    if (b) b.hidden = true;
  }

  function updateStyleCount() {
    var n = chipValues("style-chips").length;
    var el = document.getElementById("style-count");
    if (el) el.textContent = "Избрани стилове: " + n;
  }

  /* ============ Продукт: един — „Песен по поръчка“ ============ */

  /* ============ Кога е събитието → кога е готова ============
     „До 24 часа“ е общото обещание навсякъде по сайта (до 21.09.2026 беше 48, с платен
     вариант за 24). Тук, където човек решава, то става личен факт: „при теб до четвъртък,
     17 септември — 3 дни преди събитието“. Срокът е плосък — 24 часа от сега, не работни
     дни. Датите са по българско време, както в rojdendni.js.
     text-order.js носи собствено копие на същите функции — файловете нарочно
     не си споделят код (виж главата му). */
  function dostavkaDo(sega) {
    return new Date(sega.getTime() + 24 * 3600 * 1000);
  }
  function denBG(d) {
    try {
      return d.toLocaleDateString("bg-BG", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Sofia" });
    } catch (e) {
      return d.toLocaleDateString("bg-BG", { weekday: "long", day: "numeric", month: "long" });
    }
  }
  /* Календарният ден в София като число — за да броим дни, не часове:
     готова в 23:50 на 6-и е „6-и“, а не „почти 7-и“. */
  function denNomer(d) {
    var s;
    try {
      s = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Sofia", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
    } catch (e) {
      s = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    }
    return Math.round(Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 86400000);
  }
  function dataOtPole(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
    return m ? Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 86400000) : null;
  }
  var dostavkaRed = document.getElementById("dostavka-red");
  var eventDateEl = document.getElementById("event-date");

  /* Когато 24-те часа не стигат до датата, редът кани на имейл или телефон — при
     възможност песента става още същия ден. Платена бърза лента вече няма. */
  function presmetniDostavka() {
    if (!dostavkaRed) return;
    var sega = new Date();
    var sabitie = dataOtPole(eventDateEl ? eventDateEl.value : "");
    var gotova = dostavkaDo(sega);
    var html, blizo = false;
    if (sabitie === null) {
      html = "Готова до <strong>" + denBG(gotova) + "</strong>.";
    } else {
      var n = sabitie - denNomer(gotova);
      if (n >= 0) {
        var koga = n === 0 ? "в деня на събитието" : (n === 1 ? "ден преди събитието" : n + " дни преди събитието");
        html = "Поръчаш ли сега, песента е при теб до <strong>" + denBG(gotova) + "</strong> — " + koga + ".";
      } else {
        blizo = true;
        html = "Датата е близо. Пиши ни на <a href=\"mailto:" + ORDER_EMAIL + "\">" + ORDER_EMAIL + "</a> или се обади на <a href=\"tel:+359899456326\">" + ORDER_PHONE + "</a>, преди да платиш — при възможност е готова още същия ден.";
      }
    }
    dostavkaRed.innerHTML = html;
    dostavkaRed.classList.toggle("blizo", blizo);
  }
  if (eventDateEl) eventDateEl.addEventListener("change", function () { presmetniDostavka(); });

  /* ============ Промо код ============ */

  var promoMsg = document.getElementById("promo-msg");

  document.getElementById("promo-apply").addEventListener("click", applyPromo);
  document.getElementById("promo").addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); applyPromo(); }
  });

  function iztekalTekst() {
    return t2("Кодът " + state.promoIztekal + " изтече на " + promoIzteche(state.promoIztekal), "Promo code " + state.promoIztekal + " has expired");
  }
  function promoSpri(code) {
    state.promoCode = null;
    state.promoPct = 0;
    state.promoIztekal = code;
    promoMsg.textContent = "✖ " + iztekalTekst();
    promoMsg.className = "promo-msg err";
  }
  /* Формата може да е отворена преди края на кода и довършена след него. Затова проверяваме пак при
     всяко „Напред“ и щом човекът се върне в раздела. true = сумата току-що се е сменила: това
     натискане не продължава към касата, докато човекът не види новата цена. */
  function promoProveri() {
    if (!state.promoCode || !promoIzteche(state.promoCode)) return false;
    var predi = calcTotal().total;
    promoSpri(state.promoCode);
    renderSummary();
    if (state.step === TOTAL_STEPS) renderReview();
    return calcTotal().total !== predi;
  }
  function promoGreshka() {
    showError(t2(iztekalTekst() + " и цената вече е редовната. Натисни пак, за да продължиш.", "Promo code " + state.promoIztekal + " has expired, so the regular price applies. Tap again to continue."));
    errBox.scrollIntoView({ block: "center" });   /* бутонът е най-долу, а съобщението може да е над екрана */
  }

  function applyPromo() {
    var code = val("promo").toUpperCase();
    state.promoIztekal = null;
    if (!code) {
      state.promoCode = null;
      state.promoPct = 0;
      promoMsg.textContent = "";
      promoMsg.className = "promo-msg";
      renderSummary();
      return;
    }
    if (PROMOS[code] && promoIzteche(code)) {
      promoSpri(code);
    } else if (PROMOS[code]) {
      state.promoCode = code;
      state.promoPct = PROMOS[code];
      promoMsg.textContent = t2("✔ Кодът е приложен: −" + state.promoPct + "% отстъпка", "✔ Code applied: −" + state.promoPct + "%");
      promoMsg.className = "promo-msg ok";
    } else {
      state.promoCode = null;
      state.promoPct = 0;
      promoMsg.textContent = t2("✖ Невалиден промо код", "✖ We don't know this code");
      promoMsg.className = "promo-msg err";
    }
    renderSummary();
    saveDraft();
  }

  /* ============ Обобщение на цената ============ */

  function calcTotal() {
    var base = PLANS[state.plan].price;
    var sub = base;
    /* PESEN10 в Stripe е само за „Песен по поръчка“ — с видео отстъпка не се смята.
       PRIYATELI20 важи за всичко (PROMOS_VIDEO). */
    var discount = promoVazhi() ? sub * (state.promoPct / 100) : 0;
    return { base: base, sub: sub, discount: discount, total: sub - discount };
  }

  function renderSummary() {
    var box = document.getElementById("order-summary");
    var t = calcTotal();
    var html = "";
    html += '<div class="row"><span>' + planNadpis() + "</span><span>" + eur(t.base) + "</span></div>";
    if (t.discount > 0) {
      html += '<div class="row discount"><span>' + t2("Промо код ", "Promo code ") + state.promoCode + " (−" + state.promoPct + "%)</span><span>−" + eur(t.discount) + "</span></div>";
    }
    if (state.promoPct && !promoVazhi()) {
      html += '<div class="row" style="font-size:0.85rem;"><span>' + t2("Код " + state.promoCode + " важи само за песента без видео", "Code " + state.promoCode + " applies to the song without video only") + "</span><span></span></div>";
    }
    /* .iztekal: оттук forma.js взима реда и за лентата с цената под бутона */
    if (state.promoIztekal) {
      html += '<div class="row iztekal" style="font-size:0.85rem;"><span>' + iztekalTekst() + "</span><span></span></div>";
    }
    html += '<div class="row total"><span>' + t2("Общо", "Total") + "</span><span>" + eur(t.total) + "</span></div>";
    html += '<div class="row" style="font-size:0.85rem;"><span>' + t2("Плаща се при поръчката — фактура веднага", "Paid when you order — receipt by email right away") + "</span><span></span></div>";
    box.innerHTML = html;
  }

  /* ============ Навигация между стъпките ============ */

  function goTo(step) {
    state.step = step;
    /* 20.12.2026: стъпката се помни за този раздел — при презареждане и при „назад“ от
       касата формата се отваря, където е бил човекът, а не на първия въпрос. */
    try { sessionStorage.setItem("psn_stapka", String(step)); } catch (e) { /* без запис */ }
    document.querySelectorAll(".wizard-step").forEach(function (s) {
      s.classList.toggle("current", Number(s.getAttribute("data-step")) === step);
    });
    document.querySelectorAll(".wizard-progress .seg").forEach(function (seg) {
      seg.classList.toggle("active", Number(seg.getAttribute("data-seg")) <= step);
    });
    btnBack.style.visibility = step === 1 ? "hidden" : "visible";
    btnNext.textContent = step === TOTAL_STEPS ? posledenNadpis() : t2("Напред →", "Next →");
    var bo = document.getElementById("btn-otkas");
    if (bo) bo.hidden = step !== TOTAL_STEPS;
    pokazhiSledKasa();
    if (step === TOTAL_STEPS && razkazKraj) { razkazKraj.hidden = !bezRazkaz(); storyKraj.value = document.getElementById("story").value; }
    clearError();
    if (step === TOTAL_STEPS) {
      renderSummary();
      renderReview();
    }
    /* Фокусът тръгва заедно със стъпката. Без това клавиатурният потребител
       остава върху „Напред →“, а съдържанието зад бутона се сменя безшумно —
       екранният четец не съобщава нищо и трябва да табва назад, за да намери
       новата стъпка. goTo() се вика само от двата бутона, никога при
       зареждане, така че фокус тук не отмъква вниманието на никого.
       preventScroll: скролът към върха отдолу върши тази работа плавно. */
    var title = document.querySelector('.wizard-step[data-step="' + step + '"] .step-title');
    if (title) title.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* Задължителни са само име, имейл и съгласие — всичко останало е по желание.
     Връща { msg, field } вместо голо съобщение, за да знае showError кое поле
     да маркира и фокусира. */
  /* 22.12.2026 (само poruchay.html): разказът се иска и на последния екран, ако е останал празен.
     За откъса е задължителен — без него няма какво да изпеем. Плащането само го напомня веднъж:
     второ натискане минава, за да не спираме човек, който ще ни пише разказа после. */
  var razkazKraj = document.getElementById("razkaz-kraj"), storyKraj = document.getElementById("story-kraj");
  var razkazNapomnen = false;
  function bezRazkaz() { return !!razkazKraj && val("story").length < 20 && !voiceBlob; }
  if (storyKraj) {
    storyKraj.addEventListener("input", function () {
      var s = document.getElementById("story");
      s.value = storyKraj.value;
      s.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }
  function razkazGreshka(zaOtkas) {
    /* 22.12.2026, Мирослав: късият разказ не спира и откъса. Напомняме веднъж, второто натискане минава;
       в писмото с откъса пише, че с повече подробности песента става по-хубава. */
    if (!bezRazkaz() || razkazNapomnen) return null;
    razkazNapomnen = true;
    razkazKraj.hidden = false;
    return { msg: zaOtkas ? t2("Песните стават най-хубави с повече подробности. Добави изречение-две или натисни пак за откъса.", "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.")
                          : t2("Напиши поне едно изречение за човека. Ако предпочиташ да ни го пратиш после, натисни пак „Плати“.", "Write at least one sentence about them. If you'd rather send it later, tap the payment button again."), field: "story-kraj" };
  }

  function validateStep(step, zaOtkas) {
    if (step === TOTAL_STEPS) {
      /* 10.12.2026: името е по желание. Документът за продажбата взима името от касата
         (Stripe, customer_details.name), не оттук — а празното поле спря бутона 12 пъти
         за пет дни (sabitiya, „спира: cust-name“). Важи само за poruchay.html (там полето
         казва „по желание“ и стои редът #ranno-red); английската форма и старият съветник
         още го искат, както пише на тях. */
      if (!DRUG && !document.getElementById("ranno-red") && !val("cust-name")) {
        return { msg: t2("Напиши името си — трябва ни за фактурата.", "Add your name — we need it for the receipt."), field: "cust-name" };
      }
      var email = val("cust-email");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        return { msg: t2("Въведи валиден имейл — там ще получиш песента.", "Enter a valid email — that's where the song arrives."), field: "cust-email" };
      }
      /* poruchay.html няма отметка от 16.11.2026 (решение на Мирослав): там съгласието е с изпращането. */
      var otmetka = document.getElementById("consent");
      /* Другите езици: отказът от 14-те дни се дава само при плащане, за безплатния откъс не се иска. */
      if (otmetka && !otmetka.checked && !(DRUG && zaOtkas)) {
        return { msg: t2("Моля, потвърди съгласието с Общите условия, за да изпратим заявката.", "Please tick the box to agree to the Terms — we can't start without it."), field: "consent" };
      }
    }
    return null;
  }

  btnNext.addEventListener("click", function () {
    /* Чистим преди всяка проверка, иначе маркерите се трупат: поправяш
       името, но то остава aria-invalid="true" и четецът продължава да го
       обявява за грешно. clearError() иначе се вика само при смяна на стъпка. */
    clearError();
    var novaCena = promoProveri();
    var err = validateStep(state.step) || (state.step === TOTAL_STEPS ? razkazGreshka(false) : null);
    if (err) { funiya("Order Step", "спира: " + err.field); showError(err.msg, err.field); return; }
    if (state.step < TOTAL_STEPS) {
      funiya("Order Step", "стъпка " + (state.step + 1));
      goTo(state.step + 1);
    } else if (novaCena) {
      promoGreshka();
    } else {
      submitOrder();
    }
  });

  btnBack.addEventListener("click", function () {
    if (state.step > 1) goTo(state.step - 1);
  });

  /* ============ Преглед преди изпращане ============ */

  function collectData() {
    return {
      occasion: chipValues("occasion-chips")[0] || "",
      recipient: val("recipient"),
      relation: val("relation"),
      event_date: val("event-date"),
      story: val("story"),
      qualities: val("qualities"),
      jokes: val("jokes"),
      must_have: val("must-have"),
      avoid: val("avoid"),
      styles: chipValues("style-chips"),
      mood: chipValues("mood-chips")[0] || "",
      tempo: chipValues("tempo-chips")[0] || "",
      voice: chipValues("voice-chips")[0] || "",
      language: val("language"),
      reference: val("reference"),
      explicit: document.getElementById("explicit").checked,
      name: val("cust-name"),
      email: val("cust-email"),
      phone: val("cust-phone"),
      notes: val("notes")
    };
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function renderReview() {
    var d = collectData();
    var t = calcTotal();
    var rows = [
      ["Повод", d.occasion || "—"],
      ["За", (d.recipient || "—") + (d.relation ? " (" + d.relation + ")" : "")],
      ["Събитие", d.event_date || "—"],
      ["Стилове", d.styles.join(", ") || "по препоръка на продуцента"],
      ["Настроение", d.mood || "—"],
      ["Вокал", d.voice || "—"],
      ["Нецензурни изрази", d.explicit ? "разрешени (18+)" : "не"],
      ["Гласово съобщение", voiceBlob ? "приложено ✓" : "не"],
      ["Снимки за обложката", snimki.length ? snimki.length + " ✓" : "не"],
      ["Пакет", PLANS[state.plan].label],
      ["Общо", eur(t.total) + (state.promoCode ? " с код " + state.promoCode : "")]
    ];
    var html = "<h3>Преглед на заявката</h3><dl>";
    rows.forEach(function (r) {
      html += "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>";
    });
    html += "</dl>";
    document.getElementById("review-box").innerHTML = html;
  }

  /* ============ Гласово въвеждане на историята ============ */
  /* Диктовка на български (Web Speech API) + запис на гласа (MediaRecorder).
     Текстът се появява в полето „История“, а самият запис пътува със заявката. */
  (function initVoice() {
    var recBtn = document.getElementById("voice-rec");
    if (!recBtn) return;
    var label = document.getElementById("voice-btn-label");
    var statusEl = document.getElementById("voice-status");
    var playWrap = document.getElementById("voice-play");
    var audioEl = document.getElementById("voice-audio");
    var delBtn = document.getElementById("voice-del");
    var storyEl = document.getElementById("story");

    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var recognition = null;
    var mediaRecorder = null;
    var chunks = [];
    var stream = null;
    var recording = false;
    var storyBase = "";
    var finalText = "";

    if (!navigator.mediaDevices || !window.MediaRecorder) {
      /* съвсем стар браузър — скрий бутона, полето за писане остава */
      document.getElementById("voice-box").style.display = "none";
      return;
    }

    function setStatus(msg, cls) {
      statusEl.textContent = msg;
      statusEl.className = "voice-status" + (cls ? " " + cls : "");
    }

    function stopEverything() {
      recording = false;
      recBtn.classList.remove("recording");
      label.textContent = voiceBlob ? t2("Запиши наново", "Record again") : t2("Разкажи с гласово", "Say it out loud");
      if (recognition) { try { recognition.stop(); } catch (e) {} }
      if (mediaRecorder && mediaRecorder.state !== "inactive") { try { mediaRecorder.stop(); } catch (e) {} }
      if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
      if (recording === false && statusEl.classList.contains("rec")) {
        setStatus(t2("Готово. Прегледай текста горе — можеш да го дописваш свободно.", "Done. Check the text above — you can keep editing it."), null);
      }
    }

    function startRecording() {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
        stream = s;
        chunks = [];
        try {
          mediaRecorder = new MediaRecorder(stream);
        } catch (e) { mediaRecorder = null; }

        if (mediaRecorder) {
          mediaRecorder.ondataavailable = function (ev) { if (ev.data && ev.data.size) chunks.push(ev.data); };
          mediaRecorder.onstop = function () {
            if (!chunks.length) return;
            var type = chunks[0].type || "audio/webm";
            voiceBlob = new Blob(chunks, { type: type });
            if (audioEl.src) URL.revokeObjectURL(audioEl.src);
            audioEl.src = URL.createObjectURL(voiceBlob);
            playWrap.hidden = false;
            var kb = Math.round(voiceBlob.size / 1024);
            setStatus(t2("Записът е готов (" + kb + " KB) и ще пристигне със заявката.", "The recording is ready (" + kb + " KB) and travels with your order."), null);
          };
          mediaRecorder.start();
        }

        /* диктовка */
        storyBase = storyEl.value ? storyEl.value.replace(/\s+$/, "") + " " : "";
        finalText = "";
        if (SR) {
          recognition = new SR();
          recognition.lang = DRUG ? (OT_STR.locale || EZ) : EN ? (navigator.language && /^en/i.test(navigator.language) ? navigator.language : "en-US") : "bg-BG";
          recognition.continuous = true;
          recognition.interimResults = true;
          recognition.onresult = function (ev) {
            var interim = "";
            for (var i = ev.resultIndex; i < ev.results.length; i++) {
              var tr = ev.results[i][0].transcript;
              if (ev.results[i].isFinal) finalText += tr + " ";
              else interim += tr;
            }
            storyEl.value = (storyBase + finalText + interim).replace(/[ \t]+/g, " ");
            saveDraft();
          };
          recognition.onerror = function (ev) {
            if (ev.error === "not-allowed" || ev.error === "service-not-allowed") {
              setStatus(t2("Диктовката не е разрешена, но записът се прави. Или пиши ръчно.", "Dictation isn't allowed, but we are recording. Or just type it."), "err");
            }
          };
          recognition.onend = function () {
            if (recording) { try { recognition.start(); } catch (e) {} }
          };
          try { recognition.start(); } catch (e) {}
          setStatus(t2("Слушам… говори спокойно на български. Натисни „Спри записа“, щом свършиш.", "Listening… take your time. Tap “Stop recording” when you're done."), "rec");
        } else {
          setStatus(t2("Записвам гласа ти. За автоматичен текст използвай Chrome — или напиши историята ръчно.", "Recording your voice. For automatic text use Chrome — or type the story."), "rec");
        }

        recording = true;
        recBtn.classList.add("recording");
        label.textContent = t2("Спри записа", "Stop recording");
      }).catch(function () {
        setStatus(t2("Няма достъп до микрофона. Разреши го от браузъра или напиши историята ръчно.", "No access to the microphone. Allow it in your browser or type the story."), "err");
      });
    }

    recBtn.addEventListener("click", function () {
      if (recording) stopEverything();
      else startRecording();
    });

    delBtn.addEventListener("click", function () {
      voiceBlob = null;
      if (audioEl.src) { URL.revokeObjectURL(audioEl.src); audioEl.removeAttribute("src"); }
      playWrap.hidden = true;
      label.textContent = t2("Разкажи с гласово", "Say it out loud");
      setStatus(t2("Записът е изтрит. Можеш да запишеш наново или да пишеш ръчно.", "Recording deleted. Record again or type the story."), null);
    });
  })();

  /* Гласовата бърза поръчка (voice-order.js, секцията #glas) отпадна на
     14.09.2026 по решение на Мирослав. Гласът остана само като „Разкажи с
     гласово“ в полето за историята — кодът е по-горе, самостоятелен. */

  /* ============ Claude бриф (за композиране на текста и стила) ============ */

  function buildBrief(d, orderNo) {
    var t = calcTotal();
    return [
      "# Бриф за песен — " + orderNo +
        (EN ? "\n\n(!) КЛИЕНТЪТ Е ОТ АНГЛИЙСКИЯ САЙТ (en/order.html) — писмото и страницата на песента на английски." : "") +
        (DRUG ? "\n\n(!) КЛИЕНТЪТ Е ОТ СТРАНИЦАТА НА " + String(OT_STR.ezik).toUpperCase() + " (" + EZ + "/order.html) — писмото и страницата на песента са на този език." : ""),
      "",
      "## Повод и получател",
      "- Повод: " + (d.occasion || "не е посочен"),
      "- Получател: " + (d.recipient || "не е посочен") + (d.relation ? " (" + d.relation + " на клиента)" : ""),
      "- Дата на събитието: " + (d.event_date || "не е посочена"),
      "",
      "## Историята",
      d.story || "—",
      (voiceBlob ? "\n(!) Клиентът е приложил и ГЛАСОВ запис на историята — виж прикачения файл glasovo-" + orderNo + "." : ""),
      (snimki.length ? "\n(!) Клиентът е приложил " + snimki.length + " снимки за обложката — файловете snimka-" + orderNo + "-N.jpg (в писмата „Снимки за обложката — " + orderNo + "“ или прикачени тук). Ползвай ги за корицата и за личната страница." : ""),
      "",
      "## Качества и навици",
      d.qualities || "—",
      "",
      "## Смешни случки и вътрешни шеги",
      d.jokes || "—",
      "",
      "## Задължителни думи/имена",
      d.must_have || "—",
      "",
      "## Да се избягва",
      d.avoid || "—",
      "",
      "## Музикални указания",
      "- Стилове: " + (d.styles.join(", ") || "по преценка на продуцента"),
      "- Настроение: " + (d.mood || "по преценка"),
      "- Темпо: " + (d.tempo || "по преценка"),
      "- Вокал: " + (d.voice || "по преценка"),
      "- Език: " + d.language,
      "- Референция: " + (d.reference || "—"),
      "- Нецензурни изрази: " + (d.explicit ? "РАЗРЕШЕНИ (клиентът е дал изрично съгласие, 18+)" : "НЕ — текстът да е напълно цензурен"),
      "",
      "## Пакет",
      "- " + PLANS[state.plan].label + " (" + PLANS[state.plan].desc + ")",
      (state.plan === "pesenVideo" ? "(!) ИСКА ВИДЕО — от снимките му; ако не е пратил снимки, генерираме подходящи за песента. Срок до 24 часа." : ""),
      "- Обща цена: " + eur(t.total) + (state.promoCode ? " (промо код " + state.promoCode + ", −" + state.promoPct + "%)" : ""),
      "",
      "## Бележки от клиента",
      d.notes || "—"
    ].join("\n");
  }

  /* ============ Изпращане ============ */

  function genOrderNo() {
    var now = new Date();
    var y = String(now.getFullYear()).slice(2);
    var m = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    var rand = String(Math.floor(1000 + Math.random() * 9000));
    return "PSN-" + y + m + day + "-" + rand;
  }

  function audioExt(blob) {
    var t = blob && blob.type ? blob.type : "";
    if (t.indexOf("ogg") > -1) return "ogg";
    if (t.indexOf("mp4") > -1 || t.indexOf("m4a") > -1) return "mp4";
    if (t.indexOf("mpeg") > -1) return "mp3";
    return "webm";
  }

  /* Може ли браузърът да сглоби файл за <input type="file">?
     Safari под 14.1 няма DataTransfer конструктор — тогава падаме към AJAX
     без прикачен файл, но с транскрипцията, и даваме линк за сваляне. */
  /* ============ Снимки за обложката ============
     Смаляване в браузъра: телефонна снимка е 3–8 MB, а писмото през FormSubmit трябва да
     остане малко. До 1600 px по дългата страна, JPEG 0.85 → обикновено 200–500 KB. Ако
     браузърът не може да декодира файла (стар формат), оригиналът минава, ако е до SNIMKI_MB. */
  function smaliSnimka(file) {
    return new Promise(function (res) {
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () {
        try {
          var k = Math.min(1, SNIMKI_PX / Math.max(img.naturalWidth, img.naturalHeight));
          var c = document.createElement("canvas");
          c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          c.toBlob(function (b) { URL.revokeObjectURL(url); res(b || null); }, "image/jpeg", 0.85);
        } catch (e) { URL.revokeObjectURL(url); res(null); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); res(null); };
      img.src = url;
    });
  }
  function renderSnimki() {
    var box = document.getElementById("snimki-preview"), st = document.getElementById("snimki-status");
    if (!box) return;
    box.innerHTML = "";
    var kb = 0;
    snimki.forEach(function (s, i) {
      kb += s.blob.size / 1024;
      var d = document.createElement("div"); d.className = "snimki-thumb";
      var im = document.createElement("img"); im.src = s.url; im.alt = t2("Снимка ", "Photo ") + (i + 1);
      var x = document.createElement("button"); x.type = "button"; x.className = "snimki-x"; x.setAttribute("aria-label", t2("Махни снимка ", "Remove photo ") + (i + 1)); x.textContent = "×";
      x.addEventListener("click", function () { URL.revokeObjectURL(s.url); snimki.splice(i, 1); renderSnimki(); });
      d.appendChild(im); d.appendChild(x); box.appendChild(d);
    });
    if (st) {
      st.classList.remove("err");
      st.textContent = snimki.length
        ? t2(snimki.length + (snimki.length === 1 ? " снимка" : " снимки") + ", " + Math.round(kb) + " KB — пътуват с поръчката.",
             snimki.length + (snimki.length === 1 ? " photo" : " photos") + ", " + Math.round(kb) + " KB — they travel with your order.")
        : t2("JPG или PNG от телефона — смаляваме ги сами.", "JPG or PNG from your phone — we resize them for you.");
    }
    var add = document.getElementById("snimki-add");
    if (add) add.textContent = snimki.length ? t2("Добави още", "Add more") : t2("Добави снимки", "Add photos");
    if (add) add.hidden = snimki.length >= SNIMKI_MAX;
  }
  (function () {
    var inp = document.getElementById("snimki"), add = document.getElementById("snimki-add"), st = document.getElementById("snimki-status");
    if (!inp || !add) return;
    add.addEventListener("click", function () { inp.click(); });
    inp.addEventListener("change", function () {
      var files = Array.prototype.slice.call(inp.files || []);
      inp.value = "";
      var mesta = SNIMKI_MAX - snimki.length, predupr = null;
      if (files.length > mesta) { files = files.slice(0, mesta); predupr = t2("До " + SNIMKI_MAX + " снимки — взехме първите " + mesta + ".", "Up to " + SNIMKI_MAX + " photos — we took the first " + mesta + "."); }
      if (!files.length) return;
      add.disabled = true;
      Promise.all(files.map(function (f) {
        return smaliSnimka(f).then(function (b) {
          if (!b && f.size <= SNIMKI_MB * 1048576) b = f;
          if (!b) { if (st) { st.textContent = t2("„{f}“ не се отваря или е над " + SNIMKI_MB + " MB — пробвай друга.", "“{f}” won't open or is over " + SNIMKI_MB + " MB — try another one.").replace("{f}", function () { return f.name; }); st.classList.add("err"); } return; }
          snimki.push({ blob: b, name: f.name, url: URL.createObjectURL(b) });
        });
      })).then(function () {
        add.disabled = false; renderSnimki();
        /* предупреждението за тавана остава пред броя — renderSnimki иначе го затрива */
        if (predupr && st) { st.textContent = predupr + " " + st.textContent; st.classList.add("err"); }
      });
    });
  })();

  function canAttach() {
    try { return !!new DataTransfer(); } catch (e) { return false; }
  }

  /* Нативен multipart POST — единственият път, по който FormSubmit приема
     прикачени файлове. Страницата се сменя с THANKS_URL, затова всичко,
     което трябва да остане на устройството, се записва ПРЕДИ това. */
  /* files: [{ blob, name, pole }] — гласовият запис и снимките. FormSubmit пази по ЕДИН файл
     на име на поле (проба 23.09.2026: две „attachment“ → стигна само второто), затова всеки
     файл е в свой <input type="file"> със свое име: „attachment“ за гласа, snimka_1..3. */
  /* 17.11.2026: формата вече не сменя страницата — тръгва в скрит iframe, а клиентът
     продължава към касата. gotovo() се вика веднъж: когато iframe-ът зареди (файловете
     са качени) или след 20 s, каквото дойде първо. Брифът вече е в базата през beacon. */
  function postWithAttachment(fields, files, gotovo) {
    var imeRamka = "psn-prikacheni-" + Date.now();
    var ramka = document.createElement("iframe");
    ramka.name = imeRamka;
    ramka.title = "изпращане";
    ramka.style.display = "none";
    document.body.appendChild(ramka);
    var veche = false;
    function kraj() { if (veche) return; veche = true; if (gotovo) gotovo(); }
    /* празният iframe зарежда about:blank веднага — броим само зареждане СЛЕД submit() */
    var poslano = false;
    ramka.addEventListener("load", function () { if (poslano) kraj(); });
    setTimeout(kraj, 20000);

    var f = document.createElement("form");
    f.method = "POST";
    f.target = imeRamka;
    f.action = FORM_ENDPOINT_NATIVE;
    f.enctype = "multipart/form-data";
    f.acceptCharset = "UTF-8";
    f.style.display = "none";

    Object.keys(fields).forEach(function (k) {
      var v = String(fields[k] == null ? "" : fields[k]);
      /* многоредовите стойности (брифът) минават през textarea —
         <input> нормализира новите редове и ги губи */
      var el = v.indexOf("\n") > -1 ? document.createElement("textarea") : document.createElement("input");
      if (el.tagName === "INPUT") el.type = "hidden";
      el.name = k;
      el.value = v;
      f.appendChild(el);
    });

    (files || []).forEach(function (x) {
      var fi = document.createElement("input");
      fi.type = "file";
      fi.name = x.pole;
      var dt = new DataTransfer();
      dt.items.add(new File([x.blob], x.name, { type: x.blob.type || "application/octet-stream" }));
      fi.files = dt.files;
      f.appendChild(fi);
    });

    document.body.appendChild(f);
    f.submit();
    poslano = true;
  }

  function rememberOrder(orderNo, planLabel, totalStr) {
    try {
      var orders = JSON.parse(localStorage.getItem("pesenta_orders") || "[]");
      orders.unshift({
        no: orderNo,
        date: new Date().toISOString().slice(0, 10),
        plan: planLabel,
        total: totalStr,
        status: "Приета"
      });
      localStorage.setItem("pesenta_orders", JSON.stringify(orders));
    } catch (e) { /* localStorage недостъпен — не е фатално */ }
  }

  function submitOrder() {
    var err = validateStep(TOTAL_STEPS);
    if (err) { showError(err); return; }

    var d = collectData();
    var t = calcTotal();
    /* Същият номер като на започнатата поръчка (ако има) — записът в базата се презаписва,
       а не се трупа втори. */
    var orderNo = rannoNo || genOrderNo();
    var brief = buildBrief(d, orderNo);

    pratiBrifa(d, orderNo, VID, brief);
    /* Следващата поръчка от същия раздел е нова — не бива да презапише тази. Контактът се
       помни, за да не тръгне „започната“ поръчка за човек, който току-що е изпратил тази. */
    if (rannoChasovnik) { clearTimeout(rannoChasovnik); rannoChasovnik = null; }
    rannoNo = null; rannoPrateno = kontaktOtpechatak(d);
    try {
      sessionStorage.removeItem(K_NOMER);
      sessionStorage.setItem("psn_ranno_prateno", rannoPrateno);
    } catch (e) { /* без запис */ }
    /* 20.12.2026: при право на касата номерът остава. Който натисне „назад“ в Stripe и
       плати втори път, презаписва същата поръчка, вместо да отвори втора със същия разказ.
       blagodarim.html го чисти след плащане — следващата поръчка там вече е нова. */
    if (imaDirektnaKasa()) {
      rannoNo = orderNo;
      try { sessionStorage.setItem(K_NOMER, orderNo); } catch (e) { /* без запис */ }
    }

    var payload = podgotviPismo(d, orderNo, t, brief);
    izpratiSled(orderNo, t, d, brief, payload);
  }

  /* Брифът към нашата база (Worker /brief). Вика се два пъти: при започната поръчка
     (ranoZapishi) и при изпращането — със същия номер, второто презаписва първото. */
  /* 20.12.2026: brief е готовият CLAUDE BRIEF — същият текст като в писмото от FormSubmit, което
     не стига при около една от пет поръчки. Worker-ът го показва в своите писма. Тялото на /brief
     е до 20 000 знака: ако с брифа не се побира, тръгва без него (разказът е по-важен). */
  function brifTyalo(d, orderNo, vid, brief) {
    var telo = brifTyaloBez(d, orderNo, vid);
    if (brief) {
      telo.claude_brief = brief;
      if (JSON.stringify(telo).length > 19000) delete telo.claude_brief;
    }
    return telo;
  }
  function brifTyaloBez(d, orderNo, vid) {
    return {
          order_no: orderNo,
          vid: vid,
          povod: d.occasion || "",
          event_date: d.event_date || "",
          stilove: d.styles.join(", "),
          ezik: d.language || "",
          razkaz: d.story || "",
          recipient: d.recipient || "",
          relation: d.relation || "",
          qualities: d.qualities || "",
          jokes: d.jokes || "",
          must_have: d.must_have || "",
          avoid: d.avoid || "",
          /* 15.11.2026: имейлът — без него напомнянето до неплатилите (napomniNeplateni
             в Worker-а) пропуска всяка пълна форма с „без имейл“. text-order.js го праща. */
          email: d.email || "",
          /* 18.11.2026: телефонът по желание — досега стигаше само до писмото от FormSubmit. */
          phone: d.phone || "",
          /* 18.11.2026: името — за личното обръщение в напомнянето („Здравей, Петя,“). */
          ime: d.name || "",
          plan: state.plan,
          izbor: (document.getElementById("h-pod") || { getAttribute: function () {} }).getAttribute("data-izbor") || "",
          snimki: snimki.length,
          landing: atr("psn_landing"),
          ref_parvi: atr("psn_ref"),
          ref_posleden: document.referrer || ""
    };
  }
  function pratiBrifa(d, orderNo, vid, brief) {
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon(BRIEF_ENDPOINT, new Blob([JSON.stringify(brifTyalo(d, orderNo, vid, brief))], { type: "text/plain;charset=UTF-8" }));
      }
    } catch (e) { /* брифът към worker-а е допълнителен път; писмото през FormSubmit остава */ }
  }

  /* ---------- Безплатен откъс без каса (18.12.2026) ----------
     Вторият бутон на последния екран (#btn-otkas, en/order.html, от 22.12 и poruchay.html). Същите проверки
     като за плащане; брифът отива в /brief с „· иска откъс“ и чакаме отговора (fetch, не
     beacon), защото после обещаваме писмо. Автоматът прави откъса за всеки неплатен бриф
     с имейл. Снимките и писмото до нас тръгват във фон. Пътят към касата не е пипан. */
  var btnOtkas = document.getElementById("btn-otkas"), otkasGotovo = document.getElementById("otkas-gotovo");
  /* ---------- Върнал се от касата, без да плати (22.12.2026) ----------
     Последният екран му предлага откъса на видно място, а сивият бутон долу се скрива, за да
     не са два. Който още не е ходил до касата, не вижда нищо ново. Познава се без нов запис:
     номерът в раздела вече стои в „Моите заявки“ (onSuccess), а след плащане или поискан откъс
     номерът се трие. Само на български и английски; другите езици пазят стария бутон. */
  function vurnalSe() {
    if (DRUG || !btnOtkas) return false;
    try {
      var no = sessionStorage.getItem(K_NOMER);
      return !!no && JSON.parse(localStorage.getItem("pesenta_orders") || "[]").some(function (o) { return o && o.no === no; });
    } catch (e) { return false; }
  }
  var sledKasa = null;
  function pokazhiSledKasa() {
    var da = state.step === TOTAL_STEPS && vurnalSe();
    if (da && !sledKasa) {
      sledKasa = document.createElement("div");
      sledKasa.className = "sled-kasa";
      sledKasa.id = "sled-kasa";
      sledKasa.innerHTML = "<p><strong>" + (EN ? "Not sure yet? Hear the chorus first." : "Не си сигурен? Първо чуй припева.") + "</strong> " +
        (EN ? "We’ll email you up to 30 seconds of your song, free. Pay only if you like it."
            : "Пращаме ти до 30 секунди от твоята песен на имейла, безплатно. Плащаш само ако ти хареса.") + "</p>";
      var b = document.createElement("button");
      b.type = "button"; b.className = "napred tih"; b.id = "sled-kasa-btn"; b.textContent = EN ? "Send me a free sample" : "Искам безплатен откъс";
      b.addEventListener("click", function () { btnOtkas.click(); });
      sledKasa.appendChild(b);
      var ekran = document.querySelector('.wizard-step[data-step="' + TOTAL_STEPS + '"]');
      ekran.insertBefore(sledKasa, ekran.firstChild);
      funiya("Order Step", "върна се от касата");
    }
    if (sledKasa) sledKasa.hidden = !da;
    if (btnOtkas) btnOtkas.hidden = da || state.step !== TOTAL_STEPS;
  }
  function otkasIzprati() {
    var d = collectData(), t = calcTotal();
    var orderNo = rannoNo || genOrderNo();
    var brief = buildBrief(d, orderNo);
    var etiket = btnOtkas.textContent;
    btnNext.disabled = true; btnOtkas.disabled = true;
    btnOtkas.textContent = t2("Изпращане…", "Sending…");
    var otKasa = vurnalSe(), sb = document.getElementById("sled-kasa-btn");
    if (sb) { sb.disabled = true; sb.textContent = btnOtkas.textContent; }
    var chas = null, ac = window.AbortController ? new AbortController() : null;
    if (ac) chas = setTimeout(function () { ac.abort(); }, 15000);
    fetch(BRIEF_ENDPOINT, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify(brifTyalo(d, orderNo, VID + " · иска откъс" + (otKasa ? " · след касата" : ""), brief)),
      signal: ac ? ac.signal : undefined
    }).then(function (r) { clearTimeout(chas); if (!r.ok) throw new Error("HTTP " + r.status); })
      .then(function () {
        trackPlausible("Sample Requested", { plan: planNadpis(), method: "wizard" + ZA_EZIK });
        if (rannoChasovnik) { clearTimeout(rannoChasovnik); rannoChasovnik = null; }
        rannoNo = null; rannoPrateno = kontaktOtpechatak(d);
        try {
          sessionStorage.removeItem(K_NOMER);
          sessionStorage.setItem("psn_ranno_prateno", rannoPrateno);
          if (!DRUG) localStorage.setItem("pesenta_lang", EN ? "en" : "bg");
          localStorage.removeItem(K_CHERNOVA);
        } catch (e) { /* без запис */ }
        try {
          var payload = podgotviPismo(d, orderNo, t, brief);
          payload["Иска"] = "безплатен откъс преди плащане (не е стигнал до касата)";
          snimkiKamWorker(orderNo).catch(function () {});
          fetch(FORM_ENDPOINT, { method: "POST", keepalive: true, headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload) }).catch(function () {});
        } catch (e) { /* писмото до нас е удобство */ }
        var c = window.PESENTA_PAYMENTS, pl = c && c.enabled && c.paymentLinks;
        var link = pl && (state.plan === "pesenVideo" ? pl.pesenVideo : ((EN && pl.pesenEn) || pl.pesen));
        var em = document.getElementById("otkas-email"), ka = document.getElementById("otkas-kasa");
        if (em) em.textContent = d.email || "";
        if (ka) {
          if (DRUG) ka.href = kasaDrug(orderNo, d.email);
          else if (link) ka.href = link + (link.indexOf("?") === -1 ? "?" : "&") + "client_reference_id=" + encodeURIComponent(orderNo) +
            (d.email ? "&prefilled_email=" + encodeURIComponent(d.email) : "") +
            (state.promoCode && (EN || promoVazhi()) ? "&prefilled_promo_code=" + encodeURIComponent(state.promoCode) : "") +
            "&locale=" + (EN ? "auto" : "bg");
          else ka.hidden = true;
        }
        form.hidden = true;
        otkasGotovo.hidden = false;
        otkasGotovo.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      })
      .catch(function () {
        clearTimeout(chas);
        btnNext.disabled = false; btnOtkas.disabled = false; btnOtkas.textContent = etiket;
        if (sb) { sb.disabled = false; sb.textContent = EN ? "Send me a free sample" : "Искам безплатен откъс"; }
        showError(t2("Не успяхме да изпратим заявката. Опитай пак след малко или ни пиши на " + ORDER_EMAIL + ".", "We couldn't send your request. Please try again in a moment, or email " + ORDER_EMAIL + "."));
      });
  }
  if (btnOtkas && otkasGotovo) btnOtkas.addEventListener("click", function () {
    clearError();
    var novaCena = promoProveri();
    var err = validateStep(TOTAL_STEPS, true) || razkazGreshka(true);
    if (err) { funiya("Order Step", "откъс спира: " + err.field); showError(err.msg, err.field); return; }
    if (novaCena) { promoGreshka(); return; }
    otkasIzprati();
  });

  /* ---------- Започната поръчка (10.12.2026) ----------
     От 72 стигнали до последния екран 62 си тръгваха, без да натиснат бутона — и от тях
     не оставаше нищо. Щом човек напише валиден имейл и излезе от полето, брифът с
     избраното дотук отива в базата с вид „… · започната“. Оттам нататък важи същото
     като за неплатена поръчка (известие до нас, напомняне, демо). Работи само където
     под полето стои редът #ranno-red, който казва това на човека — без него не записваме
     (английската форма и старият съветник са със съгласие с отметка и нямат такъв ред). */
  var rannoNo = null, rannoPrateno = "", rannoChasovnik = null;
  function kontaktOtpechatak(d) { return d.email + "|" + d.phone + "|" + d.name; }
  function ranoZapishi() {
    if (rannoChasovnik) { clearTimeout(rannoChasovnik); rannoChasovnik = null; }
    if (!document.getElementById("ranno-red")) return;
    /* Само на последния екран: имейл, върнат от черновата на по-ранен екран, не е „написан сега“. */
    if (state.step !== TOTAL_STEPS) return;
    var d = collectData();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return;
    var otpechatak = kontaktOtpechatak(d);
    if (otpechatak === rannoPrateno) return;
    rannoPrateno = otpechatak;
    /* След изпратена поръчка сменен контакт открива НОВА започната поръчка (нов номер).
       Нарочно не обновяваме изпратената: тя може вече да е платена, а формата да се пълни
       за втора песен — разказът на платена поръчка не бива да се презапише. */
    if (!rannoNo) rannoNo = genOrderNo();
    /* Номерът се пази за раздела: презареди ли страницата и напише ли пак имейла, остава
       същата поръчка — иначе всяко презареждане е нов ред в базата, а с него второ известие,
       втори чифт напомняния и второ демо за същия човек. Трие се при изпращането (submitOrder). */
    try { sessionStorage.setItem(K_NOMER, rannoNo); } catch (e) { /* без запис */ }
    pratiBrifa(d, rannoNo, "пълна форма · започната");
  }
  try {
    var zapazenNo = sessionStorage.getItem(K_NOMER);
    if (/^PSN-\d{6}-\d{4}$/.test(zapazenNo || "")) rannoNo = zapazenNo;
    /* Контактът на вече изпратена поръчка: върне ли се от касата и мине ли пак през полето,
       без да го смени, втора (започната) поръчка за същия човек не се записва. */
    rannoPrateno = sessionStorage.getItem("psn_ranno_prateno") || "";
  } catch (e) { /* без запис */ }
  /* При излизане от полето — с половин секунда изчакване: който пише имейла и веднага
     натиска бутона, праща само пълната поръчка (submitOrder спира часовника), а не две
     заявки на 100 ms една от друга. При скриване на страницата (затворен раздел, друго
     приложение на телефона — там blur често не идва) записът тръгва веднага. */
  ["cust-email", "cust-phone", "cust-name"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("blur", function () {
      if (rannoChasovnik) clearTimeout(rannoChasovnik);
      rannoChasovnik = setTimeout(ranoZapishi, 500);
    });
  });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") ranoZapishi();
    else promoProveri();
  });

  function podgotviPismo(d, orderNo, t, brief) {
    return {
      _subject: "Нова заявка за песен — " + orderNo + (EN || DRUG ? " (" + EZ.toUpperCase() + ")" : ""),
      _template: "box",
      "Номер на заявка": orderNo,
      "Език на сайта": DRUG ? OT_STR.ezik + " — пиши на клиента на този език" : EN ? "английски — пиши на клиента на английски" : "български",
      "Клиент": d.name,
      "Имейл": d.email,
      "Телефон": d.phone || "—",
      "Повод": d.occasion || "—",
      "Получател": (d.recipient || "—") + (d.relation ? " (" + d.relation + ")" : ""),
      "Дата на събитието": d.event_date || "—",
      "Стилове": d.styles.join(", ") || "по преценка",
      "Настроение / Темпо / Вокал": (d.mood || "—") + " / " + (d.tempo || "—") + " / " + (d.voice || "—"),
      "Език": d.language,
      "Референция": d.reference || "—",
      "Нецензурни изрази (18+)": d.explicit ? "ДА — разрешени" : "не",
      "Гласово съобщение": voiceBlob ? "ДА — приложено като прикачен файл" : "не",
      "Снимки за обложката": snimki.length ? "ДА — " + snimki.length + " прикачени (snimka-" + orderNo + "-N.jpg)" : "не",
      "Съгласие чл. 57 ЗЗП (без право на отказ)": "потвърдено",
      /* 04.12.2026: с промо код връзката носи и него — plati.html показва цената с отстъпката
         и го подава на Stripe. Без това клиентът виждаше пълната цена и трябваше да го пише пак. */
      "Линк за плащане (изпрати веднага)": "https://pesenta.bg/plati.html?order=" + orderNo + "&plan=" + state.plan + (state.promoCode ? "&promo=" + state.promoCode : ""),
      "Пакет": PLANS[state.plan].label,
      "Промо код": state.promoCode ? state.promoCode + " (−" + state.promoPct + "%)" : "—",
      "Обща цена": eur(t.total),
      "Бележки": d.notes || "—",
      "CLAUDE BRIEF": brief
    };
  }

  function izpratiSled(orderNo, t, d, brief, payload) {
    /* blagodarim.html е една за двата езика (там връща Stripe) — по този запис праща
       английския клиент на en/thank-you.html. Същото прави text-order.js. */
    if (!DRUG) try { localStorage.setItem("pesenta_lang", EN ? "en" : "bg"); } catch (e) { /* без запис */ }

    btnNext.disabled = true;
    btnNext.textContent = snimki.length ? t2("Качваме снимките…", "Uploading photos…") : t2("Изпращане…", "Sending…");

    /* Снимките първо през нашия Worker (20.10.2026) — без Referer (вграденият браузър на
       ChatGPT) нативният POST към FormSubmit връща страница с грешка и губи ЦЯЛАТА заявка.
       Стигнат ли, без глас заявката тръгва по AJAX пътя, който не зависи от Referer. */
    snimkiKamWorker(orderNo).then(function (lipsvat) {
      btnNext.textContent = t2("Изпращане…", "Sending…");
      var stignali = snimki.length - lipsvat.length;
      /* Нестигналите — до 3 по стария път (FormSubmit, прикачени към поръчката), със своите номера. */
      var ostanali = lipsvat.slice(0, 3).map(function (n) { return { blob: snimki[n - 1].blob, n: n }; });
      if (snimki.length && !lipsvat.length) {
        payload["Снимки за обложката"] = "ДА — " + snimki.length + ", в отделни писма „Снимки за обложката — " + orderNo + "“";
      } else if (stignali) {
        payload["Снимки за обложката"] = "ДА — " + stignali + " от " + snimki.length + " в отделни писма; НЕ стигнаха № " + lipsvat.join(", ") +
          (lipsvat.length > 3 ? " (тук са прикачени № " + lipsvat.slice(0, 3).join(", ") + " — останалите поискай по имейл)" : " (прикачени тук)");
      } else if (lipsvat.length > 3) {
        payload["Снимки за обложката"] = "ДА — " + snimki.length + " избрани; Worker-ът не ги прие — тук са прикачени първите 3, останалите поискай по имейл";
      }
      izprati(orderNo, t, d, brief, payload, ostanali);
    });
  }

  /* До SNIMKI_MAX снимки (04.11.2026: 30 — и за видеа). Към Worker-а тръгват на групи до SNIMKI_GRUPA
     снимки и до SNIMKI_GRUPA_BAJTA — всяка група е отделно писмо „Снимки за обложката — PSN… (6–10 от 30)“:
     едно писмо с 30 снимки е твърде голямо, а Worker-ът на безплатния план има малко процесорно време.
     Полетата носят общия номер на снимката (snimka_7), за да не се бъркат имената между писмата.
     Две групи подред не минат ли (няма мрежа, Worker-ът отказва) — останалите не се пробват, за да не
     чака клиентът по 30 s на група. Връща номерата (от 1), които НЕ стигнаха; [] значи, че всичко е там. */
  function snimkiKamWorker(orderNo) {
    if (!snimki.length) return Promise.resolve([]);
    var grupi = [], g = [], bajta = 0;
    snimki.forEach(function (s, i) {
      if (g.length && (g.length >= SNIMKI_GRUPA || bajta + s.blob.size > SNIMKI_GRUPA_BAJTA)) { grupi.push(g); g = []; bajta = 0; }
      g.push(i); bajta += s.blob.size;
    });
    if (g.length) grupi.push(g);
    var lipsvat = [], podred = 0;
    return grupi.reduce(function (p, gr, k) {
      return p.then(function () {
        if (podred >= 2) { gr.forEach(function (i) { lipsvat.push(i + 1); }); return; }
        if (grupi.length > 1) btnNext.textContent = t2("Качваме снимките… ", "Uploading photos… ") + (k + 1) + "/" + grupi.length;
        var fd = new FormData();
        fd.append("order_no", orderNo);
        fd.append("tip", "пълна");
        fd.append("obshto", String(snimki.length));
        gr.forEach(function (i) { fd.append("snimka_" + (i + 1), snimki[i].blob, "snimka-" + orderNo + "-" + (i + 1) + ".jpg"); });
        var ac = window.AbortController ? new AbortController() : null;
        var spri = setTimeout(function () { if (ac) ac.abort(); }, 30000);
        return fetch(SNIMKI_ENDPOINT, { method: "POST", body: fd, signal: ac ? ac.signal : undefined })
          .then(function (r) { return r.ok ? r.json() : { ok: false }; })
          .then(function (j) { return !!(j && j.ok); })
          .catch(function () { return false; })
          .then(function (ok) {
            clearTimeout(spri);
            podred = ok ? 0 : podred + 1;
            if (!ok) gr.forEach(function (i) { lipsvat.push(i + 1); });
          });
      });
    }, Promise.resolve()).then(function () { return lipsvat; });
  }

  function izprati(orderNo, t, d, brief, payload, snimki) {
    /* Има гласов запис → нативен multipart POST: AJAX ендпойнтът на FormSubmit
       не пренася прикачени файлове. Страницата се сменя с THANKS_URL, затова
       заявката се записва предварително. */
    if ((voiceBlob || snimki.length) && canAttach()) {
      var files = [];
      if (voiceBlob) {
        var fileName = "glasovo-" + orderNo + "." + audioExt(voiceBlob);
        payload["Гласово съобщение"] = fileName + " (прикачен — историята горе е автоматичната транскрипция)";
        files.push({ blob: voiceBlob, name: fileName, pole: "attachment" });
      }
      snimki.forEach(function (s, i) { var n = s.n || i + 1; files.push({ blob: s.blob, name: "snimka-" + orderNo + "-" + n + ".jpg", pole: "snimka_" + n }); });
      payload["_captcha"] = "false";
      payload["_next"] = THANKS_URL;
      trackPlausible("Order Submitted", { plan: payload["Пакет"], method: (voiceBlob ? "voice-attachment" : "photo-attachment") + ZA_EZIK });
      /* 17.11.2026: преди тук страницата отиваше на blagodarim.html и клиентът
         не стигаше до касата. Сега писмото с файловете тръгва във фон, а след
         него (или след 20 s) — onSuccess → Stripe, като при обикновената форма. */
      btnNext.disabled = true;
      btnNext.textContent = voiceBlob ? t2("Качваме гласовото…", "Uploading your recording…") : t2("Качваме снимките…", "Uploading photos…");
      postWithAttachment(payload, files, function () { onSuccess(orderNo, t); });
      return;
    }

    if (voiceBlob) {
      /* без DataTransfer записът не може да се прикачи — текстът тръгва сам */
      payload["Гласово съобщение"] = "НЕ е прикачен — браузърът на клиента не го поддържа; поискай го по имейл";
    }
    if (snimki.length) {
      payload["Снимки за обложката"] = snimki.length + " избрани, но НЕ са прикачени — браузърът на клиента не го поддържа; поискай ги по имейл";
    }
    var fetchOpts = {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    };

    /* 17.11.2026: касата не чака FormSubmit повече от 6 s и не спира при грешка от него.
       Брифът вече е в базата (beacon в submitOrder), а номерът на поръчката пътува към
       Stripe — писмото е удобство, не условие за плащане. keepalive: заявката довършва и
       след като страницата се смени. Резервът с имейл остава само ако директна каса няма
       (промо код → plati.html). */
    var kasaIma = imaDirektnaKasa();
    var svarshi = false;
    function kamKasata(nachin) {
      if (svarshi) return; svarshi = true;
      trackPlausible("Order Submitted", { plan: payload["Пакет"], method: nachin + ZA_EZIK });
      onSuccess(orderNo, t);
    }
    fetchOpts.keepalive = true;
    /* 10.12.2026: касата не чака FormSubmit изобщо. Услугата отговаря за 9–18 s (мерено
       на 10.12) и от 07.12 девет от десет клиенти висяха до 6 s на изключен бутон точно
       преди плащането. Писмото тръгва във фон (keepalive го довършва след смяната на
       страницата); брифът вече е в базата. */
    if (kasaIma) {
      try { fetch(FORM_ENDPOINT, fetchOpts).catch(function () { /* писмото е удобство */ }); } catch (e) { /* без писмо */ }
      kamKasata("vednaga");
      return;
    }

    fetch(FORM_ENDPOINT, fetchOpts)
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function () { kamKasata("form"); })
      .catch(function () {
        if (svarshi) return;
        if (kasaIma) { kamKasata("form-greshka"); return; }
        /* Резервен вариант: имейл клиент с попълнен бриф */
        btnNext.disabled = false;
        btnNext.textContent = posledenNadpis();
        var mailto =
          "mailto:" + ORDER_EMAIL +
          "?subject=" + encodeURIComponent("Нова заявка за песен — " + orderNo) +
          "&body=" + encodeURIComponent(brief);
        showError(t2("Няма връзка със сървъра за заявки. Данните ти са запазени на това устройство — можеш да опиташ пак след минута.", "We can't reach the order server. Your answers are saved on this device — try again in a minute."));
        errBox.innerHTML +=
          ' <a href="' + mailto + '" style="color:#ffd36e;font-weight:700;">' + t2("Или изпрати заявката през имейл приложението си →", "Or send the order from your email app →") + "</a>";
        if (voiceBlob) {
          var vurl = URL.createObjectURL(voiceBlob);
          errBox.innerHTML +=
            '<br><a href="' + vurl + '" download="glasovo-' + orderNo +
            '.webm" style="color:#ffd36e;font-weight:700;">' + t2("Свали гласовото съобщение, за да го изпратиш ръчно →", "Download your recording to send it yourself →") + "</a>";
        }
      });
  }

  function imaDirektnaKasa() {
    var c = window.PESENTA_PAYMENTS;
    /* 20.12.2026: и с промо код — право на касата. Дотук българската форма с код чакаше
       отговора на FormSubmit (9–18 s, без горна граница) и после показваше междинен екран
       с още един бутон към plati.html. Касата на Worker-а (16.12) прилага кода сама. */
    return !!(NAPRAVO_KASA && c && c.enabled && c.paymentLinks &&
              (state.plan === "pesenVideo" ? c.paymentLinks.pesenVideo : c.paymentLinks.pesen));
  }

  function onSuccess(orderNo, t) {
    /* запази в „Моите заявки“ */
    try {
      var orders = JSON.parse(localStorage.getItem("pesenta_orders") || "[]");
      /* същият номер втори път (върнал се е от касата) — един ред, не два */
      orders = orders.filter(function (o) { return o && o.no !== orderNo; });
      orders.unshift({
        no: orderNo,
        date: new Date().toISOString().slice(0, 10),
        plan: planNadpis(),
        total: eur(t.total),
        status: t2("Приета", "Received")
      });
      localStorage.setItem("pesenta_orders", JSON.stringify(orders));
      /* 20.12.2026: при право на касата черновата ОСТАВА — „назад“ от Stripe връщаше
         празна форма на първия въпрос. Трие я страницата „Благодарим“ след плащане. */
      if (!imaDirektnaKasa()) localStorage.removeItem(K_CHERNOVA);
    } catch (e) { /* localStorage недостъпен — не е фатално */ }

    /* Право на касата (poruchay.html). Само при пълна цена: връзката на Stripe е за
       точна сума, а промо кодът я сменя — тогава остава пътят през plati.html.
       Същият адрес като в text-order.js: номерът на поръчката свързва плащането
       с брифа, имейлът идва попълнен, касата е на български. */
    var kasaCfg = window.PESENTA_PAYMENTS;
    /* Английската форма: линкът pesenEn (по него Worker-ът пише на клиента на английски) и
       касата на езика на браузъра — както в text-order.js. С видео линкът е общият.
       12.12.2026: английският сайт няма plati.html и в en/order.html няма бутон за плащане,
       затова с промо код клиентът оставаше без каса („we'll email you a payment link“).
       На английски и с код — пак право на касата, кодът тръгва като prefilled_promo_code
       (както в text-order.js); отстъпката я прави Stripe. Българският път не е пипан. */
    /* 20.12.2026: същото и на български. Код, който не важи за плана (promoVazhi), не се подава. */
    var kasaKod = state.promoCode && (EN || promoVazhi()) ? state.promoCode : "";
    var kasaLink = NAPRAVO_KASA && kasaCfg && kasaCfg.enabled && kasaCfg.paymentLinks &&
                   (state.plan === "pesenVideo" ? kasaCfg.paymentLinks.pesenVideo
                     : ((EN && kasaCfg.paymentLinks.pesenEn) || kasaCfg.paymentLinks.pesen));
    if (DRUG) { window.location.href = kasaDrug(orderNo, val("cust-email")); return; }
    if (kasaLink) {
      var kasaEmail = val("cust-email");
      window.location.href = kasaLink + (kasaLink.indexOf("?") === -1 ? "?" : "&") +
        "client_reference_id=" + encodeURIComponent(orderNo) +
        (kasaEmail ? "&prefilled_email=" + encodeURIComponent(kasaEmail) : "") +
        (kasaKod ? "&prefilled_promo_code=" + encodeURIComponent(kasaKod) : "") + "&locale=" + (EN ? "auto" : "bg");
      return;
    }

    document.getElementById("success-no").textContent = orderNo;
    /* Датата вместо „24 часа“: същата сметка като в живия ред под датата на
       събитието — личен факт, не общо обещание. */
    document.getElementById("success-eta").textContent = denBG(dostavkaDo(new Date()));

    /* Бутонът за плащане носи поръчката и пакета — plati.html оттам разбира коя сума
       да покаже и кой Stripe линк да отвори. */
    var payBtn = document.getElementById("success-pay");
    if (payBtn) {
      payBtn.href = "plati.html?order=" + encodeURIComponent(orderNo) +
                    "&plan=" + encodeURIComponent(state.plan) +
                    (state.promoCode ? "&promo=" + encodeURIComponent(state.promoCode) : "");
      /* Имейлът не влиза в адреса на наша страница; plati.html го взима оттук и го
         подава на Stripe попълнен, както при пряката каса. Само за това посещение. */
      try { sessionStorage.setItem("psn_kasa_email", val("cust-email")); } catch (e) { /* без попълване */ }
    }
    form.hidden = true;
    document.querySelector(".wizard-progress").hidden = true;
    var glava = document.querySelector(".order-head");
    if (glava) glava.hidden = true;
    document.getElementById("success-box").hidden = false;
    renderMyOrders();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ============ Моите заявки ============ */

  function renderMyOrders() {
    var wrap = document.getElementById("my-orders");
    var list = document.getElementById("orders-list");
    var orders = [];
    try {
      orders = JSON.parse(localStorage.getItem("pesenta_orders") || "[]");
    } catch (e) { orders = []; }
    if (!orders.length) { wrap.hidden = true; return; }
    wrap.hidden = false;
    list.innerHTML = orders
      .map(function (o) {
        return (
          '<div class="order-item">' +
          '<span class="no">' + esc(o.no) + "</span>" +
          '<span class="meta">' + esc(o.date) + " · " + esc(o.plan) + " · " + esc(o.total) + "</span>" +
          '<span class="status-pill">' + esc(o.status) + "</span>" +
          "</div>"
        );
      })
      .join("");
  }

  /* ============ Чернова (autosave) ============ */

  var DRAFT_FIELDS = ["recipient", "relation", "event-date", "story", "qualities", "jokes", "must-have", "avoid", "language", "reference", "cust-name", "cust-email", "cust-phone", "notes", "promo"];
  var CHIP_GROUPS = ["occasion-chips", "style-chips", "mood-chips", "tempo-chips", "voice-chips"];

  function saveDraft() {
    try {
      var draft = { fields: {}, chips: {}, plan: state.plan, explicit: document.getElementById("explicit").checked };
      DRAFT_FIELDS.forEach(function (id) { draft.fields[id] = val(id); });
      CHIP_GROUPS.forEach(function (id) { draft.chips[id] = chipValues(id); });
      localStorage.setItem(K_CHERNOVA, JSON.stringify(draft));
    } catch (e) { /* ок */ }
  }

  function restoreDraft() {
    var raw;
    try { raw = localStorage.getItem(K_CHERNOVA); } catch (e) { return; }
    if (!raw) return;
    try {
      var draft = JSON.parse(raw);
      Object.keys(draft.fields || {}).forEach(function (id) {
        var el = document.getElementById(id);
        if (el && draft.fields[id]) el.value = draft.fields[id];
      });
      Object.keys(draft.chips || {}).forEach(function (gid) {
        (draft.chips[gid] || []).forEach(function (v) {
          var chip = document.querySelector("#" + gid + ' .chip[data-value="' + v.replace(/"/g, '\\"') + '"]');
          if (chip) chip.classList.add("selected");
          /* 21.12.2026: местните стилове (шлагер, лаико…) ги прави forma.js според езика и ги
             няма още на страницата — помним ги, за да ги избере той след презареждане. */
          else { window.PSN_CHERNOVA_LIPSI = window.PSN_CHERNOVA_LIPSI || {}; (window.PSN_CHERNOVA_LIPSI[gid] = window.PSN_CHERNOVA_LIPSI[gid] || []).push(v); }
        });
      });
      if (draft.plan && PLANS[draft.plan]) state.plan = draft.plan;
      if (draft.explicit) document.getElementById("explicit").checked = true;
      updateStyleCount();
    } catch (e) { /* повредена чернова — игнорирай */ }
  }

  form.addEventListener("input", saveDraft);

  /* ============ Инициализация ============ */

  /* предизбран повод от URL: poruchka.html?povod=svatba */
  var params = new URLSearchParams(window.location.search);
  var urlPovod = params.get("povod");

  restoreDraft();
  /* Редът под датата — и при празна дата казва „Готова до …“; при
     възстановена чернова с дата смята с нея. */
  presmetniDostavka();
  state.plan = "pesen";
  /* Видео към песента (+5 €, 09.11.2026). Редът е скрит, докато в payments.js няма
     линк за 24,90 €. Отметката не се възстановява от черновата, както и пакетът горе. */
  (function () {
    var red = document.getElementById("video-red"), chk = document.getElementById("s-video");
    var cfg = window.PESENTA_PAYMENTS;
    if (!red || !chk || !(cfg && cfg.enabled && cfg.paymentLinks && cfg.paymentLinks.pesenVideo)) return;
    red.hidden = false;
    chk.checked = false;
    chk.addEventListener("change", function () {
      state.plan = chk.checked ? "pesenVideo" : "pesen";
      renderSummary();
      saveDraft();
    });
  })();
  /* Поводът от връзката печели пред черновата (21.09.2026). Преди важеше само при
     празна чернова: който веднъж беше избрал „Рожден ден“, идваше после от страницата
     за бебе и пак виждаше „Рожден ден“. Връзката е по-новото намерение. Избраният чип
     отива първи, останалите се свиват зад „Друг повод“ — на телефон 28 чипа са цял
     екран преди първото поле. */
  var povodGroup = document.getElementById("occasion-chips");
  var oshteBtn = document.getElementById("occasion-oshte");
  /* От 04.12.2026 поводът идва и със самата стойност на чипа (?povod=Имен ден) — така го
     носят връзките към началната, а плочките там го предават насам. */
  var povodStoinost = urlPovod ? (POVOD_MAP[urlPovod] || urlPovod) : "";
  var povodChip = null;
  if (povodStoinost && povodGroup) {
    /* data-en: английското име на повода в en/order.html — така идва от en/ (?povod=Wedding). */
    povodGroup.querySelectorAll(".chip").forEach(function (c) {
      if (!povodChip && (c.getAttribute("data-value") === povodStoinost || c.getAttribute("data-en") === povodStoinost)) povodChip = c;
    });
    if (povodChip) {
      povodGroup.querySelectorAll(".chip.selected").forEach(function (c) { c.classList.remove("selected"); });
      povodChip.classList.add("selected");
      povodGroup.insertBefore(povodChip, povodGroup.firstChild);
      if (oshteBtn) { povodGroup.classList.add("svito"); oshteBtn.hidden = false; }
      saveDraft();
    }
  }
  if (oshteBtn) oshteBtn.addEventListener("click", razganiPovodite);
  /* 20.12.2026: „За мама“, „За учител“, „За кумовете“ и „За ловец“ вече не са поводи в
     poruchay.html — казват за кого е песента. Страниците podarak-pesen-za-<…>.html още
     водят с ?povod=mama и т.н.; щом такъв чип няма, връзката избира човека. Старият
     съветник и английската форма пазят чиповете си и минават по пътя горе. */
  var POVOD_KAM_ZA = { "mama": "Майка / Баща", "uchitel": "Учител", "kumove": "Кумове", "lovec": "Ловец",
    /* и по името на стария чип — така идват от началната и от en/ */
    "За мама": "Майка / Баща", "За учител": "Учител", "За кумовете": "Кумове", "За ловец": "Ловец", "За приятел": "Приятел / Приятелка",
    "For mom": "Майка / Баща", "For dad": "Майка / Баща", "For a teacher": "Учител", "For a hunter": "Ловец", "For a friend": "Приятел / Приятелка" };
  if (urlPovod && POVOD_KAM_ZA[urlPovod] && !povodChip && !params.get("za")) {
    var relOtPovod = document.getElementById("relation");
    if (relOtPovod) {
      relOtPovod.value = POVOD_KAM_ZA[urlPovod];
      if (relOtPovod.value === POVOD_KAM_ZA[urlPovod]) { window.PSN_ZA_OT_POVOD = true; saveDraft(); }
    }
  }
  /* Човекът от връзката: poruchka.html?za=baba → „Баба / Дядо“. И той печели пред черновата. */
  var urlZa = params.get("za");
  if (urlZa && ZA_MAP[urlZa]) {
    var relEl = document.getElementById("relation");
    if (relEl) { relEl.value = ZA_MAP[urlZa]; saveDraft(); }
  }
  /* ?express=1 (от страницата „В последния момент“, 11–21.09.2026) вече не значи нищо —
     стари връзки с него просто отварят формата. */
  /* Стил от URL: poruchka.html?stil=Рок
     Идва от чиповете в секция „19 стила" на началната страница — човек
     цъка стил и попада направо във формата, вместо да се лута.

     Групата #style-chips е multi-select, тоест предварителният избор НЕ
     пречи да се добавят още — точно каквото се иска.

     Стиловете обаче са на СТЪПКА 2, а съветникът отваря на стъпка 1.
     Затова и бележката: без нея маркираният чип се вижда чак след едно
     „Напред" и кликът изглежда безрезултатен. */
  var urlStil = params.get("stil");
  if (urlStil) {
    /* по стойност или по английското име (data-en в en/order.html: ?stil=Rock) */
    var stilChip = null;
    document.querySelectorAll("#style-chips .chip").forEach(function (c) {
      if (!stilChip && (c.getAttribute("data-value") === urlStil || c.getAttribute("data-en") === urlStil)) stilChip = c;
    });
    if (stilChip && !stilChip.classList.contains("selected")) {
      stilChip.classList.add("selected");
      updateStyleCount();
      saveDraft();
      var note = document.getElementById("preselect-note");
      if (note) {
        note.textContent = "✔ Стил „" + urlStil + "“ е избран — на стъпка 2 можеш да добавиш още.";
        note.hidden = false;
      }
    }
  }

  /* Промо код от URL: poruchka.html?promo=PRIYATELI20
     Идва от reveal страницата, където някой чува песента на приятел. Кодът
     не само се попълва, а се и ПРИЛАГА — иначе човекът вижда празно поле и
     отстъпката, която му обещахме, изглежда като недоразумение.
     Непознат код просто се игнорира; проверката е в applyPromo. */
  var urlPromo = (params.get("promo") || "").trim().toUpperCase();
  if (urlPromo && PROMOS[urlPromo]) {
    var promoField = document.getElementById("promo");
    if (promoField) {
      promoField.value = urlPromo;
      var applyBtn = document.getElementById("promo-apply");
      if (applyBtn) applyBtn.click();
    }
  }

  /* 20.12.2026: кодът от черновата. Досега след презареждане стоеше в полето, но не беше
     приложен — бутонът показваше пълната цена и касата не получаваше кода. */
  if (!state.promoCode) {
    var promoOtChernova = val("promo").toUpperCase();
    if (promoOtChernova && PROMOS[promoOtChernova]) applyPromo();
  }

  /* Презареждане или „назад“/„напред“ в браузъра: обратно на въпроса, до който е стигнал.
     Само тогава — който идва по връзка (плочка от началната, реклама), започва отначало. */
  try {
    var navVid = (performance.getEntriesByType("navigation")[0] || {}).type;
    var stapkaPredi = Number(sessionStorage.getItem("psn_stapka"));
    var imaChernova = !!localStorage.getItem(K_CHERNOVA);
    if ((navVid === "reload" || navVid === "back_forward") && imaChernova &&
        stapkaPredi > 1 && stapkaPredi <= TOTAL_STEPS && state.step === 1) goTo(stapkaPredi);
  } catch (e) { /* остава на първия въпрос */ }

  /* Safari връща страницата от кеша си (bfcache) точно както е била при тръгването към
     касата — с изключен бутон „Изпращане…“. Без това човек, върнал се от Stripe, не може
     да плати. Номерът на поръчката е същият (submitOrder го пази). */
  window.addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    btnNext.disabled = false;
    btnNext.textContent = state.step === TOTAL_STEPS ? posledenNadpis() : t2("Напред →", "Next →");
    var bo2 = document.getElementById("btn-otkas");
    if (bo2) bo2.disabled = false;
    pokazhiSledKasa();
    promoProveri();
    form.dispatchEvent(new Event("input", { bubbles: true }));   /* forma.js пише своя надпис */
  });

  renderSummary();
  renderMyOrders();

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
