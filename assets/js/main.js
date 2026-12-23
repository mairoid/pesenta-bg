/* Песента — обща логика: аудио плейър, навигация, scroll reveal */
(function () {
  "use strict";

  /* ---------- Откъде е дошъл човекът (17.09.2026) ----------
     Първата страница в посещението и първият външен източник, само за
     сесията — без бисквитки, без localStorage. Формите ги пращат с брифа,
     за да знаем коя от 60-те страници продава. В частен режим
     sessionStorage може да хвърли — тогава тихо нищо. */
  try {
    if (!sessionStorage.getItem("psn_landing")) sessionStorage.setItem("psn_landing", location.pathname + location.search);
    var ref = document.referrer || "";
    if (ref && !sessionStorage.getItem("psn_ref") && ref.indexOf(location.origin + "/") !== 0) sessionStorage.setItem("psn_ref", ref.slice(0, 300));
  } catch (e) { /* без запомняне */ }

  /* ---------- Събития: какво се натиска (14.10.2026) ----------
     Plausible е махнат на 18.08 (README) и до днес тези събития не стигаха
     никъде. Сега отиват в нашия Worker (/sabitie): само името, пътят без
     ?/# и кратко пояснение — без бисквитки, без номер на посетител, без IP
     (Worker-ът не го пази). sendBeacon, защото често следва смяна на
     страницата. Името трябва да е в SABITIYA в worker/src/index.js, иначе
     Worker-ът го отказва. Провал тук никога не спира действието.
     Броят се само посещенията на pesenta.bg (22.10.2026): локалният преглед
     (localhost:4173) пишеше в живата таблица — събитие от страница, която
     още не беше качена. */
  var SABITIE_URL = "https://pesenta-nap.pesenta-nap.workers.dev/sabitie";
  window.psnSabitie = function (ime, detail) {
    try {
      if (!navigator.sendBeacon || location.hostname !== "pesenta.bg") return;
      navigator.sendBeacon(SABITIE_URL, new Blob([JSON.stringify({
        e: ime, p: location.pathname, d: detail == null || detail === "" ? undefined : String(detail).slice(0, 80)
      })], { type: "text/plain;charset=UTF-8" }));
    } catch (e) { /* без броене */ }
  };
  /* Идването на двете страници, към които водят рекламите (16.11.2026): без него не се
     вижда колко от кликовете изобщо стигат до страницата. Записва се само пътят и кодът
     на рекламата (utm_content), нищо за човека. */
  if (/^\/(chuy|poruchay)\.html$/.test(location.pathname)) {
    var idvaOt = "";
    try { idvaOt = new URLSearchParams(location.search).get("utm_content") || ""; } catch (e) { /* стар браузър */ }
    window.psnSabitie("Page Arrive", idvaOt.replace(/[^\w\-]/g, "").slice(0, 20) || "bez-kod");
  }
  /* Прозорецът за бисквитките и пикселът на Meta (08.11.2026): отделен файл, зареден от
     тук, за да не се слага таг в 148 страници. Трябва да е след psnSabitie. */
  (function () {
    var s = document.createElement("script");
    s.src = "/assets/js/saglasie.js";
    document.head.appendChild(s);
  })();

  function trackPlausible(name, props) {
    if (window.plausible) window.plausible(name, props ? { props: props } : undefined);
    var p = props || {};
    window.psnSabitie(name, p.track || p.style || p.label || p.method || "");
  }

  /* ---------- Мобилна навигация ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var mainNav = document.querySelector(".main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mainNav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") mainNav.classList.remove("open");
    });
  }

  /* ---------- Таблиците в правните страници на телефон (14.10.2026) ----------
     Под 560 px всеки ред става карта (style.css, .karti), а всяка клетка носи
     името на колоната си — колоната „Политика“ иначе оставаше 37 px и думата се
     чупеше буква по буква. Две от таблиците ги пълни legal-config.js, затова
     етикетите се слагат след load, когато са готови. Без скрипт — старото пренасяне. */
  function etiketiTablici() {
    document.querySelectorAll(".legal table").forEach(function (t) {
      if (!t.rows.length) return;
      var glava = t.rows[0];
      var imena = [].map.call(glava.cells, function (c) { return c.textContent.trim(); });
      glava.classList.add("tablica-glava");
      [].slice.call(t.rows, 1).forEach(function (r) {
        [].forEach.call(r.cells, function (c, i) { if (imena[i]) c.setAttribute("data-label", imena[i]); });
      });
      t.classList.add("karti");
    });
  }
  if (document.querySelector(".legal table")) {
    if (document.readyState === "complete") etiketiTablici();
    else window.addEventListener("load", etiketiTablici);
  }

  /* ---------- Текуща година във футъра ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Плаващият плик и героят ----------
     На телефон 375×667 пликът (fixed, bottom 84px) лягаше върху „Поръчай
     песен“ — 37 px по y, мерено 06.09.2026. Докато героят пресича екрана,
     бутонът носи .float-contact--skrit (opacity 0 + pointer-events none,
     преходът е в CSS и при reduced-motion е изключен там); излиза, щом
     героят излезе. Позицията не се пипа. Първото състояние се слага
     синхронно по getBoundingClientRect, за да не мигне бутонът преди
     наблюдателят да се обади. Кой вариант се крие решава CSS-ът — тук се
     маркират и двата. */
  /* 14.10.2026 (повторната оценка): на страниците за повод бутонът стоеше върху
     текста, докато човек чете. Сега се крие и докато страницата се превърта
     НАДОЛУ (чете се), и се връща при превъртане нагоре — тогава човек търси нещо.
     Важи на всяка страница, не само там, където има герой. */
  var heroEl = document.querySelector(".hero");
  var plavashti = document.querySelectorAll(".float-contact");
  if (plavashti.length) {
    /* Без герой (страниците за повод, статиите) бутонът тръгва скрит: при отваряне
       човек започва да чете и бутонът стоеше върху текста (трета оценка, 14.10.2026).
       Показва се при превъртане нагоре или в края. Къса страница без превъртане — веднага. */
    /* scrollHeight принуждава браузъра да подреди цялата страница още докато
       се зарежда (Lighthouse: 110 ms, 29.10.2026) — затова се пита само когато
       няма герой; с герой „kasa“ не влияе на нищо. */
    var kasa = !heroEl && document.documentElement.scrollHeight - window.innerHeight < 120;
    var vHeroja = !!heroEl, chete = !heroEl && !kasa, posledenY = window.scrollY;
    var skriiPlika = function () { plavashti.forEach(function (b) { b.classList.toggle("float-contact--skrit", vHeroja || chete); }); };
    if (heroEl) {
      /* Героят е най-горе, значи в началото се вижда — без getBoundingClientRect,
         който също подрежда страницата. Ако страницата се отвори превъртяна,
         наблюдателят поправя състоянието още на първия кадър. */
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) { vHeroja = entries[0].isIntersecting; skriiPlika(); }).observe(heroEl);
      }
    }
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if (Math.abs(y - posledenY) < 12) return; /* трептене на пръста не е посока */
      var dolu = document.documentElement.scrollHeight - window.innerHeight - y < 120;
      chete = y > posledenY && y > 240 && !dolu; /* в края на страницата — пак се вижда */
      posledenY = y;
      skriiPlika();
    }, { passive: true });
    skriiPlika();
  }

  /* ---------- Hero видео ----------
     18.11.2026: херото е рекламата с елфите (вертикална, 2,4 MB, със звук).
     Вече се вижда и на телефон (под бутоните), затова „само на desktop“ го няма:
     постерът и видеото се дават от JS едва когато кадърът наближи екрана
     (IntersectionObserver), а видеото — и след load event, извън критичния път.
     Скрит кадър (display:none, напр. при отворена форма на телефон) не пресича
     екрана, тоест не тегли и спира. При prefers-reduced-motion остава постерът,
     докато човек сам не натисне „Пусни със звук“. */
  var heroVideo = document.querySelector(".hero-video[data-src]");
  if (heroVideo) {
    var tihoMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
    var videoZareden = false, videoVidimo = false, zvukPusnat = false;
    var dajPoster = function () {
      if (!heroVideo.poster) heroVideo.poster = heroVideo.getAttribute("data-poster");
    };
    var zarediVideo = function () {
      if (videoZareden) return;
      videoZareden = true;
      dajPoster();
      heroVideo.src = heroVideo.getAttribute("data-src");
    };
    var playHeroVideo = function () {
      var p = heroVideo.play();
      /* autoplay на muted видео е разрешено, но при отказ остава poster-ът */
      if (p && p.catch) p.catch(function () {});
    };
    var mozheDaVarvi = function () { return !tihoMQ.matches || zvukPusnat; };
    var startHeroVideo = function () {
      if (!videoVidimo || !mozheDaVarvi()) return;
      zarediVideo();
      playHeroVideo();
    };
    var sledLoad = function (fn) {
      if (document.readyState === "complete") fn();
      else window.addEventListener("load", fn, { once: true });
    };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (zapisi) {
        zapisi.forEach(function (z) {
          videoVidimo = z.isIntersecting;
          if (videoVidimo) { dajPoster(); sledLoad(startHeroVideo); }
          else if (!heroVideo.paused) heroVideo.pause();
        });
      }, { rootMargin: "200px 0px" }).observe(heroVideo);
    } else {
      videoVidimo = true;
      dajPoster();
      sledLoad(startHeroVideo);
    }
    /* Браузърът паузира видео в скрит таб — възобновяваме при връщане */
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && videoVidimo && videoZareden && heroVideo.paused && mozheDaVarvi()) playHeroVideo();
    });

    /* Бутонът за звука: първото натискане пуска рекламата от началото със звук.
       Текстовете на английската начална идват от data-tekst-zvuk / data-tekst-bez. */
    var zvukBtn = document.querySelector(".hero-zvuk");
    if (zvukBtn) {
      var zvukIkona = zvukBtn.querySelector(".hero-zvuk-ikona");
      var zvukTekst = zvukBtn.querySelector(".hero-zvuk-tekst");
      zvukBtn.addEventListener("click", function () {
        zarediVideo();
        if (heroVideo.muted) {
          heroVideo.muted = false;
          zvukPusnat = true;
          try { heroVideo.currentTime = 0; } catch (e) { /* още без метаданни */ }
          playHeroVideo();
          zvukBtn.setAttribute("aria-pressed", "true");
          if (zvukIkona) zvukIkona.textContent = "🔇";
          if (zvukTekst) zvukTekst.textContent = zvukBtn.getAttribute("data-tekst-bez") || "Без звук";
          if (window.psnSabitie) window.psnSabitie("Demo Play", "херо елфи · звук");
        } else {
          heroVideo.muted = true;
          zvukBtn.setAttribute("aria-pressed", "false");
          if (zvukIkona) zvukIkona.textContent = "🔊";
          if (zvukTekst) zvukTekst.textContent = zvukBtn.getAttribute("data-tekst-zvuk") || "Пусни със звук";
        }
      });
    }
  }

  /* ---------- Scroll reveal ----------
     Елементи в една група (8-те песни, 4-те стъпки, отзивите) се появяват
     последователно, а не наведнъж — един след друг, с таван, за да не се
     чака дълго при по-дълъг списък.
     Темпото: беше 45ms/таван 270ms при 400ms анимация — Мирослав каза, че
     се усеща рязко на телефон. Сега 80ms/таван 480ms при 600ms (--dur-slow
     в style.css). Двете вървят заедно: ако се пипа едното, и другото. */
  var revealEls = document.querySelectorAll(".reveal");
  var STAGGER_MS = 80, STAGGER_MAX = 480;
  /* Редът в <head> скрива .reveal само докато това е false след 4 s — тук казваме,
     че появяването е поето (style.css, .js .reveal). */
  window.__reveal = true;

  function staggerDelay(el) {
    var parent = el.parentElement;
    if (!parent) return 0;
    var group = Array.prototype.filter.call(parent.children, function (c) {
      return c.classList && c.classList.contains("reveal");
    });
    if (group.length < 2) return 0; /* самотен елемент — без закъснение */
    return Math.min(group.indexOf(el) * STAGGER_MS, STAGGER_MAX);
  }

  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var d = staggerDelay(entry.target);
            if (d) entry.target.style.transitionDelay = d + "ms";
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Аудио плейъри ---------- */
  var ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';

  function fmt(sec) {
    if (!isFinite(sec)) return "0:00";
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  var players = [];

  document.querySelectorAll(".player[data-src]").forEach(function (wrap, i) {
    var audio = new Audio();
    audio.preload = "none";
    var srcUrl = wrap.getAttribute("data-src");
    var srcAssigned = false;
    function ensureSrc() {
      if (srcAssigned) return;
      srcAssigned = true;
      audio.preload = "metadata";
      audio.src = srcUrl;
    }
    /* Нищо не се тегли преди докосване (17.09.2026). Дотук тук стоеше отложено
       ensureSrc за всеки ред „само за метаданните“ — но Chrome при preload="metadata"
       сваля по ~1,5 MB на песен от GitHub Pages: 4,3 MB на страница за повод (62 % от
       всички байтове), 11,8 MB на началната (77 %), без никой да е натиснал play.
       Времетраенето е в HTML-а (.time) за всеки ред и е сверено с файловете —
       loadedmetadata само го потвърждава, когато песента реално тръгне. */
    /* Изключение (23.12.2026): личната страница. Там човек идва заради една песен, затова
       началото ѝ се подготвя, щом страницата се зареди. Само първата, и не при пестене на данни. */
    if (wrap === document.querySelector(".podarak-player") && !(navigator.connection && navigator.connection.saveData)) {
      if (document.readyState === "complete") ensureSrc();
      else window.addEventListener("load", ensureSrc);
    }

    var btn = wrap.querySelector(".play-btn");
    var bar = wrap.querySelector(".progress");
    var fill = wrap.querySelector(".progress-fill");
    var time = wrap.querySelector(".time");
    var titleEl = wrap.querySelector(".track-info h3, .track-info h2");
    var trackTitle = titleEl ? titleEl.textContent.trim() : srcUrl.split("/").pop();

    var vlacha = false;   /* тегли ли се в момента лентата — вж. превъртането долу */
    var chaka = -1;       /* къде да скочи, щом дойдат данните на песента */
    /* Дължината от HTML-а („3:30“): лентата показва времето и преди да е свален звукът. */
    var chasti = (time.textContent.match(/^\s*(\d+):(\d\d)\s*$/) || []);
    var otHtml = chasti.length ? Number(chasti[1]) * 60 + Number(chasti[2]) : 0;
    function dalzhina() { return audio.duration || otHtml; }

    function pause() {
      audio.pause();
      btn.innerHTML = ICON_PLAY;
      wrap.classList.remove("playing");
    }

    function toggle() {
      if (audio.paused) {
        // спри всички останали (и музикалния поздрав)
        if (window.__pesentaIntroStop) window.__pesentaIntroStop();
        players.forEach(function (p) { if (p.audio !== audio) p.pause(); });
        audio.play();
        trackPlausible("Demo Play", { track: trackTitle });
        btn.innerHTML = ICON_PAUSE;
        wrap.classList.add("playing");
      } else {
        pause();
      }
    }

    players.push({ audio: audio, pause: pause });

    audio.addEventListener("loadedmetadata", function () {
      if (chaka >= 0) { audio.currentTime = chaka * audio.duration; chaka = -1; return; }
      time.textContent = fmt(audio.duration);
    });

    audio.addEventListener("timeupdate", function () {
      if (vlacha || chaka >= 0) return;   /* човекът тегли — не му отнемай лентата изпод пръста */
      if (audio.duration) {
        var pct = (audio.currentTime / audio.duration) * 100;
        fill.style.right = (100 - pct) + "%";
        time.textContent = fmt(audio.currentTime);
        kazhiStoinost(pct / 100);
      }
    });

    audio.addEventListener("ended", function () {
      pause();
      fill.style.right = "100%";
      time.textContent = fmt(audio.duration);
      kazhiStoinost(0);
    });

    /* целият ред е бутон: клик или Enter/Space пуска и спира песента */
    wrap.addEventListener("click", function (e) {
      if (e.target.closest(".progress")) return;
      ensureSrc();
      toggle();
    });
    wrap.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        ensureSrc();
        toggle();
      }
    });

    /* ---------- Превъртане ----------
       Досега беше само click върху лента, висока 4 пиксела, а под 560px тя
       изобщо не се показваше — тоест на телефон превъртане нямаше. Сега:

       ВЛАЧЕНЕ, не само щракане. Човек хваща лентата и я тегли; докато тегли,
       времето отгоре показва къде ще падне, но звукът не подскача на всяко
       движение — прескачането става на пускане. Затова pointermove само
       рисува, а currentTime се пише веднъж накрая.

       pointer capture, за да не се губи влаченето, ако пръстът излезе извън
       лентата — при 10 пиксела височина това се случва постоянно.

       touch-action: none в CSS-а, иначе браузърът приема движението за скрол
       на страницата и отнема събитията по средата. */
    function delOtDaleche(clientX) {
      var rect = bar.getBoundingClientRect();
      return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    }

    function risuvai(del) {
      fill.style.right = (100 - del * 100) + "%";
      if (dalzhina()) time.textContent = fmt(del * dalzhina());
      kazhiStoinost(del);
    }

    /* Плъзгачът казва на екранния четец къде е — role="slider" без
       aria-valuenow е грешка за достъпност (20.10.2026). */
    function kazhiStoinost(del) {
      if (!bar) return;
      bar.setAttribute("aria-valuenow", String(Math.round(del * 100)));
      if (audio.duration) {
        bar.setAttribute("aria-valuetext", fmt(del * audio.duration) + ({ en: " of ", ru: " из ", el: " από ", bg: " от " }[document.documentElement.lang] || " / ") + fmt(audio.duration));
      }
    }

    /* До 23.12.2026 лентата мълчеше, докато песента не тръгне. Сега докосването ѝ я пуска оттам. */
    bar.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      ensureSrc();
      vlacha = true;
      bar.classList.add("scrubbing");
      try { bar.setPointerCapture(e.pointerId); } catch (x) {}
      risuvai(delOtDaleche(e.clientX));
      e.preventDefault();
    });

    bar.addEventListener("pointermove", function (e) {
      if (!vlacha) return;
      risuvai(delOtDaleche(e.clientX));
    });

    function pusni(e) {
      if (!vlacha) return;
      vlacha = false;
      bar.classList.remove("scrubbing");
      try { bar.releasePointerCapture(e.pointerId); } catch (x) {}
      var del = delOtDaleche(e.clientX);
      if (audio.duration) audio.currentTime = del * audio.duration;
      else chaka = del;
      if (audio.paused && !audio.played.length) toggle();
    }
    bar.addEventListener("pointerup", pusni);
    bar.addEventListener("pointercancel", function (e) {
      vlacha = false;
      risuvai(audio.duration ? audio.currentTime / audio.duration : 0);
      bar.classList.remove("scrubbing");
      try { bar.releasePointerCapture(e.pointerId); } catch (x) {}
    });

    /* Клавиатура: лентата е плъзгач и трябва да се движи със стрелки.
       Пет секунди на натискане, трийсет с Shift. */
    bar.setAttribute("role", "slider");
    bar.setAttribute("tabindex", "0");
    /* В HTML-а лентата е aria-hidden (без скрипт е само украса). Щом стане плъзгач,
       скритото трябва да падне: фокусируем елемент под aria-hidden е грешка (20.10.2026). */
    bar.removeAttribute("aria-hidden");
    bar.setAttribute("aria-valuemin", "0");
    bar.setAttribute("aria-valuemax", "100");
    kazhiStoinost(0);
    bar.setAttribute("aria-label", ({"en":"Seek the song", "ru":"Перемотать песню", "el":"Μετακίνηση στο τραγούδι", "de":"Position im Lied", "fr":"Position dans la chanson", "it":"Posizione nella canzone", "es":"Posición en la canción", "pt":"Posição na canção", "pt-BR":"Posição na música", "nl":"Positie in het lied", "pl":"Pozycja w piosence", "cs":"Pozice v písničce", "sk":"Pozícia v piesni", "hu":"Pozíció a dalban", "ro":"Poziția în cântec", "hr":"Položaj u pjesmi", "sl":"Položaj v pesmi", "lt":"Vieta dainoje", "lv":"Vieta dziesmā", "et":"Asukoht laulus", "fi":"Kohta laulussa", "sv":"Plats i låten", "da":"Sted i sangen", "tr":"Şarkıdaki konum", "uk":"Перемотати пісню", "ar":"الموضع في الأغنية", "zh-Hant":"播放進度"})[document.documentElement.lang] || "Превърти песента");
    bar.addEventListener("keydown", function (e) {
      if (!audio.duration) return;
      var stapka = e.shiftKey ? 30 : 5;
      if (e.key === "ArrowRight") audio.currentTime = Math.min(audio.duration, audio.currentTime + stapka);
      else if (e.key === "ArrowLeft") audio.currentTime = Math.max(0, audio.currentTime - stapka);
      else if (e.key === "Home") audio.currentTime = 0;
      else return;
      e.preventDefault();
      e.stopPropagation();   /* иначе Space/стрелките стигат до реда и го спират */
    });
  });

  /* ---------- Страниците-подаръци: щракване по илюстрацията ----------
     Кадърът пуска и спира песента. Кликът се ПРЕПРАЩА към реда с плейъра,
     вместо логиката да се дублира — така „спри всички останали", зареждането
     на src и броенето остават на едно място. Понеже препращането тръгва от
     истински клик, ползвателският жест важи и браузърът пуска звука.

     Нарочно БЕЗ role="button" и tabindex: редът отдолу вече е достъпен от
     клавиатура и се обявява от екранните четци. Втора същата спирка би значела
     един и същ бутон, прочетен два пъти. Тук е удобство за мишка и за пръст,
     не втори орган за управление.

     Върху рисунката не се появява нищо — състоянието се чете в реда отдолу.

     Класът се слага оттук, а не в HTML-а: без скрипт няма и щракане,
     тоест показалец-ръка щеше да обещава нещо, което не работи. */
  var kadar = document.querySelector(".podarak-kadar");
  var kadarPlayer = document.querySelector(".podarak-player[data-src]");
  if (kadar && kadarPlayer) {
    kadar.classList.add("kadar-buton");
    kadar.addEventListener("click", function () { kadarPlayer.click(); });
  }

  /* ---------- Стиловете се чуват ----------
     Етикет .style-chip с data-demo има пред себе си кръгъл бутон .style-play.
     Свири STIL_SEK секунди от data-start с кратко затихване, после спира;
     втори клик спира веднага; клик на друг стил сменя. Влиза в players[],
     тоест „една песен наведнъж“ важи в двете посоки: пусне ли се стил, демо
     списъкът спира, и обратно. Няма лента и време — това е проба на звука,
     не плейър. Жетонът (zaqvka) различава старо от ново пускане: отхвърлен
     play() от предишен клик (спрян, докато файлът се зареждаше) не бива да
     спре новия.
     Превъртане до data-start иска сървър с Range — на живо GitHub Pages го
     дава; локално виж tools/server.js. */
  var STIL_SEK = 25, STIL_ZATIHVANE_MS = 600;
  document.querySelectorAll(".style-play").forEach(function (btn) {
    var chip = btn.parentNode ? btn.parentNode.querySelector(".style-chip[data-demo]") : null;
    if (!chip) { btn.hidden = true; return; }   /* бутон без данни няма какво да пусне */
    var src = chip.getAttribute("data-demo");
    var start = parseFloat(chip.getAttribute("data-start")) || 0;
    var ime = chip.textContent.trim();
    var audio = new Audio();
    audio.preload = "none";
    var timer = null, fade = null, zaqvka = 0;

    function chisto() { clearTimeout(timer); clearInterval(fade); timer = fade = null; }
    function spri() {
      zaqvka++;
      chisto();
      audio.pause();
      audio.volume = 1;
      btn.innerHTML = ICON_PLAY;
      btn.setAttribute("aria-pressed", "false");
    }
    function zatihni() {
      var i = 0, n = 12;
      clearInterval(fade);
      fade = setInterval(function () {
        i++;
        audio.volume = Math.max(0, 1 - i / n);
        if (i >= n) spri();
      }, STIL_ZATIHVANE_MS / n);
    }
    function pusni() {
      var moq = ++zaqvka;
      if (window.__pesentaIntroStop) window.__pesentaIntroStop();
      players.forEach(function (p) { if (p.audio !== audio) p.pause(); });
      btn.innerHTML = ICON_PAUSE;
      btn.setAttribute("aria-pressed", "true");
      /* preload="none" + src не тегли нищо (и loadedmetadata никога не идва) —
         както при демо редовете горе: първо preload, после src. */
      if (!audio.src) { audio.preload = "auto"; audio.src = src; }
      /* Преди метаданните това е „начална позиция“ и се прилага, щом се
         заредят; стари браузъри хвърлят — тогава от началото. */
      try { audio.currentTime = start; } catch (e) {}
      audio.volume = 1;
      chisto();
      /* play() е синхронно в клика — iOS брои жеста само тук, не след
         loadedmetadata. 25-те секунди тръгват от „playing“ (долу), не оттук:
         иначе бавна мрежа ги изяжда. */
      var p = audio.play();
      if (p && p.catch) p.catch(function () { if (moq === zaqvka) spri(); });
      trackPlausible("Style Play", { style: ime });
    }
    players.push({ audio: audio, pause: spri });
    btn.addEventListener("click", function () {
      if (btn.getAttribute("aria-pressed") === "true") spri(); else pusni();
    });
    audio.addEventListener("playing", function () {
      /* timer е зает и след като е изтекъл (id-то остава) — така „playing“ след
         прекъсване на мрежата не пуска втори отброяване по време на затихването */
      if (btn.getAttribute("aria-pressed") === "true" && !timer && !fade) timer = setTimeout(zatihni, STIL_SEK * 1000);
    });
    audio.addEventListener("ended", spri);
  });

  /* ---------- „Чуй 15 секунди“ в героя (14.10.2026) ----------
     На телефон първият екран нямаше нито снимка, нито звук — само обещание.
     Връзката .hero-proba (към #demo, ако скриптът не тръгне) пуска 15 секунди
     от припева (data-start; „Краси“ на български, „Rocco“ на en/) и спира със затихване; втори клик спира веднага.
     Същата механика като пробите на стиловете отгоре и също влиза в players[]. */
  var proba = document.querySelector(".hero-proba[data-proba-src]");
  if (proba) {
    var pAudio = new Audio();
    pAudio.preload = "none";
    var pSrc = proba.getAttribute("data-proba-src");
    var pStart = parseFloat(proba.getAttribute("data-start")) || 0;
    var pSek = parseFloat(proba.getAttribute("data-len")) || 15;
    var pIkona = proba.querySelector(".hero-proba-ikona");
    var pTimer = null, pFade = null, pZaqvka = 0;
    /* Сменящи се откъси (23.12.2026): само където има data-proba-spisak. Случаен при отваряне,
       следващият — щом този свърши. Спре ли го човекът, остава същият. */
    var pSpisak = (proba.getAttribute("data-proba-spisak") || "").split(";").filter(Boolean).map(function (r) { return r.split("|"); });
    var pNomer = Math.floor(Math.random() * pSpisak.length);
    function pPokazhi() {
      var r = pSpisak[pNomer], img = proba.querySelector("img"), za = proba.querySelector(".hero-proba-za");
      if (!r) return;
      pSrc = "assets/audio/" + r[0] + ".mp3";
      if (za) za.textContent = r[2];
      if (img) img.src = "assets/img/cover-" + r[1] + "-112.jpg";
    }
    pPokazhi();
    function pSvarshi() {
      pSpri();
      if (pSpisak.length < 2) return;
      pNomer = (pNomer + 1) % pSpisak.length;
      pPokazhi();
    }
    function pChisto() { clearTimeout(pTimer); clearInterval(pFade); pTimer = pFade = null; }
    function pSpri() {
      pZaqvka++;
      pChisto();
      pAudio.pause();
      pAudio.volume = 1;
      proba.classList.remove("playing");
      proba.setAttribute("aria-pressed", "false");
      if (pIkona) pIkona.innerHTML = ICON_PLAY;
    }
    function pZatihni() {
      var i = 0, n = 12;
      clearInterval(pFade);
      pFade = setInterval(function () {
        i++;
        pAudio.volume = Math.max(0, 1 - i / n);
        if (i >= n) pSvarshi();
      }, 900 / n);
    }
    function pPusni() {
      var moq = ++pZaqvka;
      if (window.__pesentaIntroStop) window.__pesentaIntroStop();
      players.forEach(function (p) { if (p.audio !== pAudio) p.pause(); });
      proba.classList.add("playing");
      proba.setAttribute("aria-pressed", "true");
      if (pIkona) pIkona.innerHTML = ICON_PAUSE;
      if (pAudio.getAttribute("src") !== pSrc) { pAudio.preload = "auto"; pAudio.src = pSrc; }
      try { pAudio.currentTime = pStart; } catch (e) {}
      pAudio.volume = 1;
      pChisto();
      var pr = pAudio.play();
      if (pr && pr.catch) pr.catch(function () { if (moq === pZaqvka) pSpri(); });
      trackPlausible("Hero Sample Play", { track: pSrc.split("/").pop() });
    }
    players.push({ audio: pAudio, pause: pSpri });
    proba.setAttribute("role", "button");
    proba.setAttribute("aria-pressed", "false");
    if (pIkona) pIkona.innerHTML = ICON_PLAY;
    proba.addEventListener("click", function (e) {
      e.preventDefault();
      if (proba.getAttribute("aria-pressed") === "true") pSpri(); else pPusni();
    });
    pAudio.addEventListener("playing", function () {
      if (proba.getAttribute("aria-pressed") === "true" && !pTimer && !pFade) pTimer = setTimeout(pZatihni, pSek * 1000);
    });
    pAudio.addEventListener("ended", pSvarshi);
  }

  /* ---------- Историята на основателя ----------
     На телефон е сгъната в <details> (първите два абзаца остават отвън);
     на десктоп стои отворена — summary-то там го крие CSS ([open]).
     Слуша се промяната на ширината, не само първото зареждане. */
  var founderMore = document.querySelector(".founder-more");
  if (founderMore) {
    var shirokoIst = window.matchMedia("(min-width: 769px)");
    var otvoriIst = function () { founderMore.open = shirokoIst.matches; };
    otvoriIst();
    if (shirokoIst.addEventListener) shirokoIst.addEventListener("change", otvoriIst);
    else if (shirokoIst.addListener) shirokoIst.addListener(otvoriIst);
  }

  /* ---------- Демо: филтър табове по категория ----------
     Не пипа плейър логиката отгоре — само показва/скрива готови .track-row
     елементи по вече зададения им data-category. Скриването е плавно:
     .track-hide пуска CSS прехода (max-height/padding/margin → 0, свива
     кутията реално, не само fade), .track-gone (display:none) идва чак
     след него — така остатъчните карти се "вдигат" на мястото ѝ.
     Нарочно НЕ ползваме елемент.hidden: .track-row си има собствен
     display:flex (по-специфично от [hidden] в user-agent таблицата, затова
     hidden не го крие) — вместо това display:none идва през собствен клас. */
  /* „Още N песни“ (06.09.2026): на телефон (max-width 768px) в изгледа
     „Всички“ се виждат първите VIDIMI_TEL реда, останалите носят
     .track-hide + .track-gone и излизат с бутона под списъка. Филтърът по
     категория гледа всичките девет — бутонът важи само за „Всички“ и при
     филтър е скрит. На десктоп всичко е видимо и без бутон; при смяна на
     ширината състоянието се преизчислява. */
  var filterBar = document.getElementById("demo-filters");
  if (filterBar) {
    var filterChips = filterBar.querySelectorAll(".chip");
    var trackRows = document.querySelectorAll(".tracks-list .track-row");
    var oshteBtn = document.getElementById("tracks-more");
    var tesenMQ = window.matchMedia("(max-width: 768px)");
    var VIDIMI_TEL = 4, natisnalOshte = false, tekushtFiltar = "all";
    var razgunato = function () { return natisnalOshte || !tesenMQ.matches; };

    var pokazhiRed = function (row, show, vednaga) {
      if (show) {
        row.classList.remove("track-gone");
        void row.offsetHeight; /* форсира reflow — без него преходът няма от какво "свито" състояние да тръгне */
        row.classList.remove("track-hide");
      } else if (vednaga) {
        row.classList.add("track-hide");
        row.classList.add("track-gone");   /* при зареждане — без преход */
      } else if (!row.classList.contains("track-hide")) {
        row.classList.add("track-hide");
        setTimeout(function () {
          /* ако междувременно е показан пак, не го гасим */
          if (row.classList.contains("track-hide")) row.classList.add("track-gone");
        }, 240);
      }
    };
    var prilozhiFiltar = function (vednaga) {
      var skriti = 0;
      trackRows.forEach(function (row, i) {
        var cats = (row.getAttribute("data-category") || "").split(" ");
        var show = tekushtFiltar === "all" ? (razgunato() || i < VIDIMI_TEL) : cats.indexOf(tekushtFiltar) > -1;
        if (tekushtFiltar === "all" && !show) skriti++;
        pokazhiRed(row, show, vednaga);
      });
      if (oshteBtn) {
        var s = tekushtFiltar === "all" && !razgunato() && skriti > 0;
        if (s) oshteBtn.textContent = document.documentElement.lang === "en"
          ? skriti + (skriti === 1 ? " more song" : " more songs")
          : "Още " + skriti + (skriti === 1 ? " песен" : " песни");
        oshteBtn.hidden = !s;
      }
    };

    filterBar.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      filterChips.forEach(function (c) { c.classList.remove("selected"); });
      chip.classList.add("selected");
      tekushtFiltar = chip.getAttribute("data-filter");
      prilozhiFiltar(false);
    });
    if (oshteBtn) {
      oshteBtn.addEventListener("click", function () {
        natisnalOshte = true;
        prilozhiFiltar(false);
      });
    }
    prilozhiFiltar(true);
    if (tesenMQ.addEventListener) tesenMQ.addEventListener("change", function () { prilozhiFiltar(false); });
    else if (tesenMQ.addListener) tesenMQ.addListener(function () { prilozhiFiltar(false); });
  }

  /* ---------- Plausible: клик на „Поръчай“ бутоните ----------
     Добавъчни слушатели — не пипат href/click дестинациите, само отчитат
     паралелно. Всеки елемент, чийто видим текст съдържа „Поръчай“ (навигация,
     цени, CTA-тата), плюс footer линкът към poruchka.html. */
  document.querySelectorAll("a, button").forEach(function (el) {
    var label = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (!/Поръчай|Order/.test(label)) return;
    el.addEventListener("click", function () {
      trackPlausible("Order CTA Click", { label: label.slice(0, 60) });
    });
  });
  /* „Искаш такава за твоя човек?“ под плейъра на песента — входът от втората
     най-посещавана страница. Текстът не съдържа „Поръчай“, затова отделно. */
  document.querySelectorAll(".pesen-vhod a").forEach(function (el) {
    el.addEventListener("click", function () { trackPlausible("Song Page CTA", { label: location.pathname.split("/").pop() }); });
  });

})();

/* ---------- Музикален поздрав: тих припев на началната страница ----------
   Браузърите блокират звук без взаимодействие — пробваме автоматично,
   а при отказ тръгва при първия клик/докосване. „✕“ го спира завинаги
   (запомня се в localStorage: pesenta_intro_off).                        */
(function () {
  "use strict";

  /* Плейлист за поздрава: при всяко отваряне се избира СЛУЧАЙНА песен.
     start = секундата, от която почва припевът — нагласи по ухо за всяка. */
  var INTRO_PLAYLIST = [
    { src: "assets/audio/za-teb-brate-vladi.mp3", title: "„За теб, брате Влади“",  start: 79,  duration: 26 },
    { src: "assets/audio/habibi-rusi.mp3",        title: "„Habibi Rusi“",          start: 35,  duration: 26 },
    { src: "assets/audio/rosen-abi.mp3",          title: "„Rosen Abi“",            start: 55,  duration: 26 },
    { src: "assets/audio/rocco-di-catania.mp3",   title: "„Rocco di Catania“",     start: 70,  duration: 26 },
    { src: "assets/audio/napipay-go-vladi.mp3",   title: "„Напипай го, Влади“",    start: 100, duration: 26 },
    { src: "assets/audio/api.mp3",                title: "„АПИ“",                  start: 0,   duration: 26 },
    { src: "assets/audio/za-teb-brate-tutso.mp3", title: "„За теб, брате Туцо“",   start: 46,  duration: 26 },
    { src: "assets/audio/veche-nyama-koy.mp3",    title: "„Вече няма кой…“",       start: 24,  duration: 26 }
  ];

  var INTRO = {
    enabled: true,
    volume: 0.18,   // тихо: 0–1
    delayMs: 3500   // пауза след отваряне на страницата
  };

  if (!INTRO.enabled) return;
  if (!document.querySelector(".hero")) return; // само на началната страница
  /* Поздравът са български песни — на страниците на друг език (en, ru, el) не тръгва. */
  if (document.documentElement.lang !== "bg") return;
  try { if (localStorage.getItem("pesenta_intro_off") === "1") return; } catch (e) {}

  var track = INTRO_PLAYLIST[Math.floor(Math.random() * INTRO_PLAYLIST.length)];
  window.__pesentaIntroTrack = track.title; // за диагностика

  /* Без src при създаването: preload="auto" + src веднага сваляше половин песен
     още при отваряне на страницата (замерено: ~5MB, извън критичния път на зареждане).
     src се присвоява едва в go(), точно когато реално ще пуснем звука. */
  var audio = new Audio();
  audio.preload = "none";
  var pill = null;
  var fadeTimer = null;
  var stopTimer = null;
  var started = false;
  var ended = false;

  function fadeTo(target, ms, done) {
    clearInterval(fadeTimer);
    var steps = 20, i = 0, from = audio.volume;
    fadeTimer = setInterval(function () {
      i++;
      audio.volume = Math.max(0, Math.min(1, from + (target - from) * (i / steps)));
      if (i >= steps) { clearInterval(fadeTimer); if (done) done(); }
    }, ms / steps);
  }

  function stopIntro(remember) {
    if (ended) return;
    ended = true;
    clearTimeout(stopTimer);
    fadeTo(0, 700, function () { audio.pause(); });
    if (pill) {
      pill.classList.add("hide");
      setTimeout(function () { if (pill) { pill.remove(); pill = null; } }, 600);
    }
    if (remember) { try { localStorage.setItem("pesenta_intro_off", "1"); } catch (e) {} }
    window.__pesentaIntroStop = null;
  }

  window.__pesentaIntroStop = function () { stopIntro(false); };

  function showPill() {
    pill = document.createElement("div");
    pill.className = "intro-pill";
    pill.innerHTML =
      '<span class="intro-eq" aria-hidden="true"><i></i><i></i><i></i></span>' +
      "<span></span>" +
      '<button type="button" class="intro-stop" aria-label="Спри музиката" title="Спри">✕</button>';
    pill.querySelector("span + span").textContent = track.title;
    pill.querySelector(".intro-stop").addEventListener("click", function () { stopIntro(true); });
    document.body.appendChild(pill);
  }

  function begin() {
    if (started || ended) return;
    started = true;
    function playFromStart() {
      try { audio.currentTime = track.start; } catch (e) {}
      audio.volume = 0;
      var p = audio.play();
      if (p && p.then) {
        p.then(function () {
          showPill();
          fadeTo(INTRO.volume, 1500);
          stopTimer = setTimeout(function () { stopIntro(false); }, track.duration * 1000);
        }).catch(function () {
          /* autoplay блокиран — чакаме първото взаимодействие */
          started = false;
          armGesture();
        });
      }
    }
    /* src се присвоява точно тук — заявката за файла тръгва едва сега,
       не при зареждане на страницата (виж бележката горе при audio.preload). */
    audio.src = track.src;
    if (audio.readyState >= 1) playFromStart();
    else audio.addEventListener("loadedmetadata", playFromStart, { once: true });
  }

  var armed = false;
  function armGesture() {
    if (armed) return;
    armed = true;
    var kick = function (e) {
      document.removeEventListener("pointerdown", kick);
      document.removeEventListener("keydown", kick);
      armed = false; /* позволи повторно въоръжаване, ако play() пак бъде отказан */
      /* ако първото докосване е върху плейър — човекът сам си пуска музика */
      if (e && e.target && e.target.closest && e.target.closest(".player, .hero-proba, .style-play")) return;
      begin();
    };
    document.addEventListener("pointerdown", kick);
    document.addEventListener("keydown", kick);
  }

  setTimeout(begin, INTRO.delayMs);
})();

/* ---------- Отзиви и поводи: непрекъснати ленти ----------
   Механизмът е общ за трите върволици на сайта и живее в lenta.js — там е и
   обяснението защо е истински скрол, а не CSS анимация. Тук само посочваме
   кои са кутиите и колко бързо да вървят.

   Удвояването на картите го прави lenta.js, не разметката: иначе текстът на
   отзивите щеше да стои на две места в index.html и поправка в единия
   екземпляр тихо разминава двата. */
(function () {
  "use strict";
  if (!window.lenta) return;

  /* Лентата тръгва чак когато човек стигне на екран и половина от нея.
     Иначе клонингите (около 200 елемента само при поводите) и първото
     четене на scrollLeft се плащат при зареждането на страницата, за
     ленти далеч под херото (trace 30.10.2026, CPU ×4). */
  function kogatoBlizo(rail, pusni) {
    if (!("IntersectionObserver" in window)) { pusni(); return; }
    var nabl = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      nabl.disconnect();
      pusni();
    }, { rootMargin: "150% 0px" });
    nabl.observe(rail);
  }

  var otzivi = document.getElementById("quotes-rail");
  /* Отзивите вървят по-бавно от рождениците — те се четат, а не се разглеждат. */
  if (otzivi) kogatoBlizo(otzivi, function () {
    window.lenta(otzivi, document.getElementById("quotes-track"), { skorost: 26, strelki: true });
  });

  var povodi = document.getElementById("povodi-rail");
  if (povodi) kogatoBlizo(povodi, function () {
    window.lenta(povodi, document.getElementById("povodi-track"), { skorost: 34, strelki: true });
  });
})();

/* ---------- Липсващо изображение не бива да личи ----------
   Новите кадри (hero за телефон, илюстрациите по повод) се добавят от
   Мирослав. Докато някой от тях го няма, браузърът рисува счупена икона —
   по-грозно от липсата му. Затова при неуспешно зареждане елементът просто
   се маха и разположението се затваря около него.

   Отнася се САМО за тези две места. Обложките на песните и логото не се
   пипат: там липсващ файл е бъг, който трябва да се вижда. */
(function () {
  "use strict";

  function drop(img) {
    var wrap = img.closest(".hero-photo-mobile");
    (wrap || img).remove();
  }

  document.querySelectorAll(".occasion-photo, .hero-photo-mobile img").forEach(function (img) {
    /* Скриптът е с defer, тоест тръгва СЛЕД разбора на HTML — дотогава
       част от изображенията вече са се провалили и събитието „error" е
       минало. Затова първо проверяваме свършилите (complete с нулева
       ширина = провал), и чак после слушаме за предстоящите. */
    if (img.complete && img.naturalWidth === 0) { drop(img); return; }
    img.addEventListener("error", function () { drop(img); });
  });
})();

/* ---------- Залавяне на имейл срещу промо код ----------
   Кодът се показва НА ЕКРАНА, не се праща по имейл. Причината е в самия
   FormSubmit: _autoresponse не работи при AJAX подаване (тяхна
   документация). Проверено на живо — заявката пристига при нас, автоотговор
   до клиента няма.

   Нативният POST би дал автоотговор, но сменя страницата и изхвърля човека
   от четивото. Затова обратното решение: AJAX + кодът веднага пред очите му.
   Обещанието се удържа на място и не зависи от доставка на поща. */
(function () {
  "use strict";

  var form = document.getElementById("promo-form");
  if (!form) return;

  var TARGET = "sales@pesenta.bg";
  var input = document.getElementById("promo-email");
  var btn = document.getElementById("promo-send");
  var err = document.getElementById("promo-error");
  var done = document.getElementById("promo-done");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    err.textContent = "";
    err.classList.remove("show");

    var email = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      err.textContent = "Въведи валиден имейл — там ще дойде кодът.";
      err.classList.add("show");
      input.focus();
      return;
    }

    btn.disabled = true;
    btn.textContent = "Изпращане…";

    var fd = new FormData();
    fd.append("_subject", "Промо код -10%");
    fd.append("_template", "box");
    fd.append("email", email);
    fd.append("Заявка", "иска промо код за -10% от началната страница");

    fetch("https://formsubmit.co/ajax/" + TARGET, {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: fd
    })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function () {
        if (window.plausible) window.plausible("Promo Requested");
        form.hidden = true;
        done.hidden = false;
      })
      .catch(function () {
        btn.disabled = false;
        btn.textContent = "Изпрати ми кода";
        err.textContent = "Нещо се обърка — опитай пак след минута.";
        err.classList.add("show");
      });
  });
})();

/* ---------- Сгъваемият подвал (11.09.2026) ----------
   Под 769 px трите големи групи са затворени, от 769 нагоре — отворени и
   summary не реагира на клик (и на Enter/Space — те също пращат click).
   Ако човек вече е отворил група на телефон в тази страница (data-tap),
   смяната на размера не я пипа. Връзките са в HTML-а независимо от това. */
(function () {
  var folds = document.querySelectorAll(".footer-fold");
  if (!folds.length || !window.matchMedia) return;
  var mq = window.matchMedia("(min-width: 769px)");
  function prilozhi() {
    for (var i = 0; i < folds.length; i++) {
      var d = folds[i];
      if (mq.matches) d.open = true;
      else if (!d.hasAttribute("data-tap")) d.open = false;
      /* На компютър summary не прави нищо, а Tab спираше на него — празна стъпка
         за човек с клавиатура (23.11.2026, преглед по HIG). На телефон пак е бутон. */
      var s = d.querySelector("summary");
      if (s) { if (mq.matches) s.setAttribute("tabindex", "-1"); else s.removeAttribute("tabindex"); }
    }
  }
  for (var j = 0; j < folds.length; j++) {
    (function (d) {
      var s = d.querySelector("summary");
      if (!s) return;
      s.addEventListener("click", function (e) {
        if (mq.matches) { e.preventDefault(); return; }
        d.setAttribute("data-tap", "1");
      });
    })(folds[j]);
  }
  prilozhi();
  if (mq.addEventListener) mq.addEventListener("change", prilozhi);
  else if (mq.addListener) mq.addListener(prilozhi);
})();

/* Тъмното студио зад началната страница (style.css, #sait-fon, 29.10.2026).
   Рисува се в платно, а не като фонова картина: картина на цял екран, появила
   се след load, Chrome я брои за „най-голямото съдържание“ (LCP) — Lighthouse
   на телефон падаше 85 → 79, LCP 3,3 → 4,2 s. Платното не е кандидат за LCP,
   а изглежда същото. Тръгва след load, само на началната. */
(function () {
  "use strict";
  if (!document.getElementById("prah-bg")) return;   /* само началната */
  var root = document.documentElement;
  var telefon = window.matchMedia("(max-width: 767px)");
  var platno = null, ctx = null, img = null, shirina = 0;

  /* Като background-size: cover с background-position px%/py%. */
  function risuvay() {
    if (!img || !img.naturalWidth) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var w = platno.clientWidth, h = platno.clientHeight;
    platno.width = Math.round(w * dpr); platno.height = Math.round(h * dpr);
    var m = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    var dw = img.naturalWidth * m, dh = img.naturalHeight * m;
    var px = telefon.matches ? 0.72 : 0.5, py = telefon.matches ? 0.45 : 0.5;   /* на телефон — целият неон */
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.drawImage(img, (w - dw) * px, (h - dh) * py, dw, dh);
  }

  /* На телефон височината се заковава в пиксели (--fon-h): лентата с адреса
     мени височината на прозореца при скрол и фонът подскачаше. Пренарежда се
     само при нова ширина (завъртане). */
  function zakovi() {
    if (!telefon.matches) { risuvay(); return; }   /* на компютър — при всяко преоразмеряване */
    if (window.innerWidth === shirina) return;
    shirina = window.innerWidth;
    var s = document.createElement("div");
    s.style.cssText = "position:fixed;top:0;left:0;width:0;height:100vh;height:100lvh;visibility:hidden";
    document.body.appendChild(s);
    root.style.setProperty("--fon-h", Math.max(s.offsetHeight, window.innerHeight) + "px");
    document.body.removeChild(s);
    risuvay();
  }

  function saitFon() {
    platno = document.createElement("canvas");
    platno.id = "sait-fon";
    platno.setAttribute("aria-hidden", "true");
    document.body.insertBefore(platno, document.body.firstChild);
    ctx = platno.getContext("2d");
    /* Класът sait-fon е в самия <html> (index.html) от 29.10.2026: слаган тук
       след load, той караше браузъра да пресметне стиловете на цялата страница
       наново (228 ms при CPU ×4). */
    zakovi();
    window.addEventListener("resize", zakovi);
    img = new Image();
    img.decoding = "async";
    img.src = telefon.matches ? "assets/img/studio-telefon.webp" : "assets/img/studio-desktop.webp";
    /* decode() разкодира снимката извън главния поток. Иначе drawImage я
       разкодираше синхронно — дълга задача от ~200 ms точно след load
       (Lighthouse телефон: TBT 150 ms, Speed Index 4,8 s; 29.10.2026). */
    var gotova = function () { risuvay(); platno.classList.add("is-on"); };
    if (img.decode) img.decode().then(gotova, function () { img.onload = gotova; });
    else img.onload = gotova;
  }
  if (document.documentElement.classList.contains("toplo")) return;   /* 22.12.2026: топла светлина вместо студиото (style.css, html.toplo) */
  if (document.readyState === "complete") saitFon();
  else window.addEventListener("load", saitFon, { once: true });
})();

/* „Още N…“ за дългите списъци на телефон (одит 01.12, П4): началната беше 16,5 екрана,
   /novini/ — 16. На телефон въпросите показват първите 5, новините — първите 8; останалите
   са в HTML-а (за търсачките и за Ctrl+F) и излизат с бутон. На компютър нищо не се крие. */
(function () {
  var tesno = window.matchMedia("(max-width: 768px)");
  if (!tesno.matches) return;
  var en = document.documentElement.lang === "en";
  /* /ru/ и /el/ (17.12.2026): цялата фраза, с числото отзад в скоби */
  var oshte = { ru: "Ещё вопросы", el: "Περισσότερες ερωτήσεις", de: "Weitere Fragen", lt: "Daugiau klausimų", et: "Rohkem küsimusi", lv: "Vairāk jautājumu", sk: "Ďalšie otázky", hr: "Još pitanja", ro: "Mai multe întrebări", hu: "További kérdések", pl: "Więcej pytań", cs: "Další otázky", sl: "Več vprašanj", fi: "Lisää kysymyksiä", pt: "Mais perguntas", it: "Altre domande", es: "Más preguntas", fr: "Autres questions", nl: "Meer vragen", sv: "Fler frågor", da: "Flere spørgsmål",
    tr: "Diğer sorular", uk: "Більше запитань", ar: "أسئلة أخرى", "zh-Hant": "更多問題", "pt-BR": "Mais perguntas" }[document.documentElement.lang];
  [[".faq-list", "details", 5, oshte ? [oshte, oshte] : en ? ["more question", "more questions"] : ["въпрос", "въпроса"]],
   [".news-grid", ".news-card", 8, en ? ["more article", "more articles"] : ["статия", "статии"]]]
  .forEach(function (s) {
    document.querySelectorAll(s[0]).forEach(function (spisak) {
      var deca = [].slice.call(spisak.querySelectorAll(":scope > " + s[1]));
      if (deca.length <= s[2] + 1) return;
      try { if (location.hash && spisak.querySelector(location.hash)) return; } catch (e) {}
      var skriti = deca.slice(s[2]);
      skriti.forEach(function (d) { d.hidden = true; });
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-ghost tracks-more oshte-btn";
      b.textContent = oshte ? oshte + " (" + skriti.length + ")" : (en ? "Show " : "Покажи още ") + skriti.length + " " + (skriti.length === 1 ? s[3][0] : s[3][1]);
      b.addEventListener("click", function () {
        skriti.forEach(function (d) { d.hidden = false; });
        b.remove();
        var p = skriti[0].querySelector("summary, h2, h3") || skriti[0];
        if (p.focus) { if (!p.hasAttribute("tabindex") && p.tagName !== "SUMMARY" && p.tagName !== "A") p.setAttribute("tabindex", "-1"); p.focus({ preventScroll: true }); }
      });
      spisak.parentNode.insertBefore(b, spisak.nextSibling);
    });
  });
})();
