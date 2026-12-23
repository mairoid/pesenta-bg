/* poruchay.html — девет екрана с плочки (04.12.2026). Наследник на stapki.js.
   Изпращането, черновата, брифът и плащането са в order.js и не се пипат оттук.
   Този файл само води човека: икони в плочките, списъкът зад „Още“, обложката горе,
   която се сглобява от отговорите, само преминаване напред след избор, броячът.
   Зарежда се СЛЕД order.js — тогава черновата вече е възстановена, а неговите
   слушатели на .chips са вече закачени и при натискане минават преди тукашните. */
(function () {
  "use strict";

  var form = document.getElementById("order-form");
  var btnNext = document.getElementById("btn-next");
  var btnBack = document.getElementById("btn-back");
  var app = document.getElementById("main");
  if (!form || !btnNext || !app) return;
  var OBSHTO = form.querySelectorAll(".wizard-step").length;
  function $(id) { return document.getElementById(id); }
  /* en/order.html (04.12.2026): същият файл на английски. Стойностите на плочките
     (data-value) и там са българските — те отиват в брифа до нас. Което се показва на
     клиента, идва от data-en на плочката, а надписите тук — от T(). */
  var EN = document.documentElement.lang === "en";
  var CHUZHD = document.documentElement.lang !== "bg";
  /* Другите езици (22.12.2026): преводът е в order.js — виж t2 там. */
  function T(bg, en) { return window.PSN_T ? window.PSN_T(bg, en) : (EN ? en : bg); }
  /* Името може да е насред изречението („Kerem için şarkı“) — тогава преводът носи {x}. */
  function sas(bg, en, x) { var v = T(bg, en); return v.indexOf("{x}") > -1 ? v.replace("{x}", function () { return x; }) : v + x; }
  function pokaz(c) { return (CHUZHD && c.getAttribute("data-en")) || c.getAttribute("data-value"); }

  /* ---------- Икони: рисувани, 24×24, една линия; .a е розовият акцент ----------
     Стоят тук, а не в HTML-а: една и съща икона влиза в плочката и в обложката горе. */
  var I = {
    heart: '<path class="g" d="M12 20.6c-.3 0-.56-.1-.78-.3C7.4 17 3.6 13.9 3.6 10.1 3.6 7.5 5.6 5.4 8.1 5.4c1.55 0 2.95.78 3.9 2.05.95-1.27 2.35-2.05 3.9-2.05 2.5 0 4.5 2.1 4.5 4.7 0 3.8-3.8 6.9-7.62 10.2-.22.2-.48.3-.78.3z"/><path class="h" d="M7.9 8.3c-1 .15-1.75.95-1.8 2"/>',
    home: '<path class="g" d="M5.6 10.7 12 5.3l6.4 5.4v7.8a1.5 1.5 0 0 1-1.5 1.5H7.1a1.5 1.5 0 0 1-1.5-1.5z"/><path class="t" d="M3.2 11.1 12 3.6l8.8 7.5"/><path class="w" d="M12 17.3c-.13 0-.26-.04-.36-.13-1.45-1.2-2.8-2.27-2.8-3.72a1.7 1.7 0 0 1 3.16-.9 1.7 1.7 0 0 1 3.16.9c0 1.45-1.35 2.52-2.8 3.72-.1.09-.23.13-.36.13z"/>',
    friends: '<circle class="t" cx="16.9" cy="8.6" r="2.7"/><path class="t" d="M17.3 14c2.3.25 3.9 2.1 4.1 4.7"/><circle class="g" cx="9" cy="8" r="3.5"/><path class="g" d="M2.8 19.2c.25-3.5 2.9-5.9 6.2-5.9s5.95 2.4 6.2 5.9c.03.45-.32.8-.75.8H3.55c-.43 0-.78-.35-.75-.8z"/>',
    link: '<circle class="t" cx="16.6" cy="13.2" r="4.9"/><path class="t" d="M15 14.6c.45.7 1.05 1.05 1.75 1.05s1.3-.35 1.75-1.05"/><circle class="w" cx="15" cy="12" r=".8"/><circle class="w" cx="18.5" cy="12" r=".8"/><circle class="g" cx="7.7" cy="10.8" r="5.5"/><path class="d" d="M5.7 12.3c.5.85 1.2 1.25 2 1.25s1.5-.4 2-1.25"/><circle class="df" cx="5.9" cy="9.5" r=".9"/><circle class="df" cx="9.5" cy="9.5" r=".9"/>',
    glasses: '<path class="t" d="M4.3 11.5 5.5 7.1c.2-.7.8-1.15 1.5-1.15M19.7 11.5l-1.2-4.4c-.2-.7-.8-1.15-1.5-1.15"/><circle class="g" cx="6.9" cy="14.8" r="3.9"/><circle class="g" cx="17.1" cy="14.8" r="3.9"/><path class="t" d="M10.7 14.1c.75-.8 1.85-.8 2.6 0"/><path class="h" d="M5 13.4c.3-.7.9-1.15 1.6-1.25M15.2 13.4c.3-.7.9-1.15 1.6-1.25"/>',
    balloon: '<path class="g" d="M12 2.8c3.3 0 6 2.6 6 5.9 0 3.5-2.8 6.5-6 6.5s-6-3-6-6.5c0-3.3 2.7-5.9 6-5.9z"/><path class="h" d="M9.2 6.3c-.75.65-1.15 1.5-1.2 2.5"/><path class="t" d="M11 15.3h2l-1 1.5z"/><path class="t" d="M12 16.8c-1.6 1.5 1.6 2.7 0 4.4"/>',
    "case": '<path class="t" d="M9 7.5V6.2c0-.94.76-1.7 1.7-1.7h2.6c.94 0 1.7.76 1.7 1.7v1.3"/><path class="t" d="M3.3 12.6v-2.5a2.6 2.6 0 0 1 2.6-2.6h12.2a2.6 2.6 0 0 1 2.6 2.6v2.5"/><path class="g" d="M2.5 12.6h19v4.5a2.9 2.9 0 0 1-2.9 2.9H5.4a2.9 2.9 0 0 1-2.9-2.9z"/><rect class="w" x="10.4" y="11.1" width="3.2" height="3.4" rx="1"/>',
    me: '<circle class="g" cx="11" cy="8.2" r="3.7"/><path class="g" d="M4 19.6c.3-3.7 3.2-6.2 7-6.2s6.7 2.5 7 6.2c.03.22-.15.4-.37.4H4.37c-.22 0-.4-.18-.37-.4z"/><path class="t" d="M19.3 2.8l.55 1.65 1.65.55-1.65.55-.55 1.65-.55-1.65L17.1 5l1.65-.55z"/>',
    spark: '<path class="gr" d="M10.500 4l1.900 5.100 5.100 1.900-5.100 1.900-1.900 5.100-1.900-5.100L3.500 11l5.100-1.900z"/><path class="t" d="M18.800 15.200v4.200M16.700 17.300h4.200"/>',
    tree: '<path class="gr" d="M12 5.4l3.3 4h-1.6l3.4 4.2h-1.7l3.6 4.6H5l3.600-4.600H6.900l3.400-4.200H8.700z"/><path class="t" d="M12 18.200v2.800"/><path class="w" d="M12 1.600l.62 1.530 1.530.62-1.530.62L12 5.900l-.62-1.530-1.530-.62 1.530-.62z"/>',
    cake: '<path class="g" d="M12 3.300c1.050 1.150 1.500 1.900 1.500 2.650a1.500 1.500 0 0 1-3 0c0-.75.45-1.500 1.500-2.650z"/><path class="t" d="M12 11.300V8.700"/><rect class="g" x="4" y="11.300" width="16" height="8.700" rx="2.400"/><path class="o" d="M4.300 14.900c1.280 1.100 2.560 1.100 3.850 0s2.570-1.100 3.850 0 2.570 1.100 3.850 0 2.570-1.100 3.850 0"/><path class="t" d="M2.800 20h18.400"/>',
    gift: '<rect class="g" x="4.600" y="11.200" width="14.800" height="8.800" rx="2"/><path class="o" d="M12 11.600V20"/><rect class="t" x="3.400" y="7.700" width="17.200" height="3.500" rx="1.300"/><path class="t" d="M12 7.700C10.300 4.300 6.800 4.700 7.300 6.600c.4 1.300 4.700 1.100 4.700 1.100zM12 7.700c1.700-3.400 5.200-3 4.700-1.100-.4 1.300-4.700 1.100-4.700 1.100z"/>',
    hearts: '<path class="g" transform="translate(-1.700 2.900) scale(.82)" d="M12 20.6c-.3 0-.56-.1-.78-.3C7.4 17 3.6 13.9 3.6 10.1 3.6 7.5 5.6 5.4 8.1 5.4c1.55 0 2.95.78 3.9 2.05.95-1.27 2.35-2.05 3.9-2.05 2.5 0 4.5 2.1 4.5 4.7 0 3.8-3.8 6.9-7.62 10.2-.22.2-.48.3-.78.3z"/><path class="h" d="M5.100 12.300c-.6.250-1 .800-1.050 1.500"/><path class="t" d="M17.900 9.300s-3.300-2.100-3.300-4.450a1.800 1.800 0 0 1 3.300-1 1.800 1.800 0 0 1 3.300 1c0 2.350-3.300 4.450-3.300 4.450z"/>',
    glass: '<path class="gr" d="M8 4h7.400l-.62 5.700a3.100 3.100 0 0 1-6.160 0z"/><path class="h" d="M10 6.200l.25 2.600"/><path class="t" d="M11.700 13.200V20M8.600 20h6.200"/><path class="t" d="M19.200 3.600v3.600M17.400 5.400H21"/>',
    ring: '<circle class="t" cx="15.600" cy="14.200" r="4.900"/><circle class="gs" cx="8.700" cy="14.200" r="4.900"/><path class="w" d="M8.700 3.200l.75 1.850 1.850.75-1.850.75-.75 1.850-.75-1.850-1.850-.75 1.850-.75z"/>',
    letter: '<rect class="g" x="2.900" y="5.800" width="18.200" height="12.900" rx="2.800"/><path class="o" d="M4.100 8l7.900 5.700L19.900 8"/>',
    smile: '<circle class="g" cx="12" cy="12" r="8.700"/><path class="d" d="M7.700 10.400c.45-.8 1.450-.8 1.900 0M14.400 10.400c.45-.8 1.450-.8 1.900 0"/><path class="df" d="M7.600 13.200h8.800c.25 0 .43.230.37.470C16.200 16 14.300 17.500 12 17.500s-4.200-1.500-4.770-3.830c-.06-.240.12-.470.37-.470z"/>',
    dots: '<circle class="g" cx="5.3" cy="12" r="2.2"/><circle class="g" cx="12" cy="12" r="2.2"/><circle class="g" cx="18.7" cy="12" r="2.2"/>',
    sun: '<circle class="g" cx="12" cy="12" r="4.500"/><path class="t" d="M12 2.800v2.400M12 18.800v2.400M2.800 12h2.400M18.800 12h2.400M5.500 5.500l1.700 1.700M16.800 16.800l1.700 1.700M5.500 18.500l1.700-1.700M16.800 7.200l1.700-1.700"/>',
    drop: '<path class="g" d="M12 3.200c3.300 4 5.700 6.900 5.700 10.200a5.700 5.700 0 0 1-11.400 0c0-3.300 2.400-6.200 5.700-10.200z"/><path class="h" d="M9.200 13.600a2.900 2.900 0 0 0 2.100 2.800"/>',
    rose: '<path class="t" d="M12 14v7.200"/><path class="t" d="M12 18.600c-2.400 0-3.900-1.200-4.400-3.100 2.400 0 3.900 1.200 4.400 3.100zM12 17.200c2.100 0 3.400-1 3.900-2.700-2.100 0-3.400 1-3.900 2.700z"/><path class="g" d="M7.200 5.200c0-.5.55-.8.97-.53L12 7l3.830-2.330c.42-.27.97.03.97.53v4.300c0 2.900-2.100 4.900-4.800 4.900s-4.800-2-4.800-4.900z"/><path class="d" d="M9.600 8.300c.7 1.500 1.500 2.200 2.400 2.200s1.700-.7 2.400-2.200"/>',
    wink: '<circle class="g" cx="12" cy="12" r="8.700"/><circle class="df" cx="8.700" cy="10" r="1.050"/><path class="d" d="M14.200 10.300c.55-.7 1.650-.7 2.200 0"/><path class="d" d="M7.900 13.600c.95 1.900 2.400 2.900 4.100 2.900s3.150-1 4.100-2.900"/>',
    peak: '<path class="gr" d="M2.800 19.500L9.300 8.300l3.400 5.600 2.300-3.300 6.200 8.900z"/><path class="w" d="M9.300 8.300l2 3.300-2 .9-2-.9z"/><path class="t" d="M18.200 2.800v3.600M16.400 4.600H20"/>',
    tape: '<rect class="g" x="2.700" y="5.200" width="18.600" height="13.600" rx="2.800"/><rect class="w" x="5.600" y="7.800" width="12.800" height="5.800" rx="2.900"/><circle class="df" cx="8.600" cy="10.700" r="1.350"/><circle class="df" cx="15.400" cy="10.700" r="1.350"/><path class="d" d="M10.600 10.700h2.800"/><path class="d" d="M8 18.800l.9-2.300h6.200l.9 2.300"/>',
    wand: '<path class="t" d="M4.300 19.700l8.300-8.300"/><path class="gr" d="M16 3.700l1.250 3.050L20.300 8l-3.050 1.250L16 12.300l-1.250-3.050L11.700 8l3.050-1.250z"/><path class="t" d="M6.300 4.300v2.600M5 5.600h2.600M19.300 15.600v2.600M18 16.900h2.600"/>',
    mic: '<rect class="g" x="8.600" y="2.600" width="6.800" height="11.600" rx="3.400"/><path class="h" d="M11 5.800v2.800"/><path class="t" d="M5.200 11.200a6.800 6.800 0 0 0 13.600 0M12 18v3M8.700 21h6.600"/>',
    piano: '<rect class="g" x="2.900" y="4.800" width="18.200" height="14.400" rx="2.800"/><path class="d" d="M9 13v6.200M15 13v6.200"/><rect class="df" x="7.200" y="4.800" width="3.600" height="8" rx=".7"/><rect class="df" x="13.200" y="4.800" width="3.600" height="8" rx=".7"/>',
    pick: '<path class="g" d="M12 21.200c-3.200-3.200-7.800-8.300-7.800-13 0-3 3.600-5 7.800-5s7.800 2 7.800 5c0 4.700-4.600 9.800-7.800 13z"/><path class="w" d="M13.300 6.200l-3.900 5.500h2.700l-1.200 4.300 3.900-5.500h-2.700z"/>',
    gem: '<path class="gr" d="M7.200 4.300h9.600l3.900 4.900L12 19.900 3.300 9.200z"/><path class="h" d="M3.800 9.200h16.400M9.600 9.200L12 19.200l2.400-10M7.400 4.600l2.200 4.600M16.600 4.600l-2.200 4.600"/>',
    drum: '<path class="g" d="M4 9v7.300c0 1.800 3.600 3.200 8 3.200s8-1.400 8-3.200V9z"/><path class="d" d="M7.300 13v5.400M12 13.600v5.600M16.700 13v5.400"/><ellipse class="w" cx="12" cy="9" rx="8" ry="3.200"/><path class="t" d="M15.200 6.500l5.300-3.300"/>',
    phones: '<path class="t" d="M4.600 13.600v-1.800a7.400 7.400 0 0 1 14.800 0v1.800"/><rect class="g" x="2.700" y="12.800" width="5" height="7.600" rx="2.200"/><rect class="g" x="16.300" y="12.800" width="5" height="7.600" rx="2.200"/>',
    disco: '<path class="t" d="M12 2.300v3.300"/><circle class="g" cx="12" cy="13.200" r="7.500"/><path class="d" stroke-width="1" d="M4.600 13.200h14.800M6 9.600h12M6 16.800h12M9.400 6.200c-1.400 4.200-1.400 9.800 0 14M14.600 6.200c1.400 4.200 1.400 9.800 0 14"/><path class="t" d="M19.700 2.600v2.800M18.300 4h2.800"/>',
    male: '<circle class="g" cx="10" cy="14" r="6"/><path class="t" d="M14.400 9.600L20.200 3.800M15.200 3.800h5v5"/>',
    female: '<circle class="g" cx="12" cy="8.800" r="6"/><path class="t" d="M12 14.800V21.200M8.900 18.100h6.200"/>',
    note: '<path class="t" d="M9.300 17.300V5.700l9.900-2.100v12.200"/><circle class="g" cx="6.500" cy="17.500" r="3"/><circle class="g" cx="16.400" cy="16" r="3"/>',
    /* 20.12.2026: девет нови за плочките, които излязоха отпред при четирите реда */
    tie: '<path class="t" d="M6.200 3.600l3.300 2.200M17.800 3.600l-3.300 2.200"/><path class="g" d="M10.100 3.400h3.800l1.300 3-2 2.300 1.900 8.100L12 20.900l-3.100-4.100 1.900-8.100-2-2.300z"/><path class="h" d="M11.300 10.600l-.9 5"/>',
    cross: '<path class="g" d="M10.300 3.200h3.400a.6.6 0 0 1 .6.6v4.300h4.300a.6.6 0 0 1 .6.6v3a.6.6 0 0 1-.6.6h-4.300v7.900a.6.6 0 0 1-.6.6h-3.400a.6.6 0 0 1-.6-.6v-7.900H5.400a.6.6 0 0 1-.6-.6v-3a.6.6 0 0 1 .6-.6h4.300V3.800a.6.6 0 0 1 .6-.6z"/><path class="t" d="M19.600 2.600v2.800M18.200 4H21"/>',
    whistle: '<path class="t" d="M5.800 2.900l1.100 2.400M9.500 2.300v2.600M13.200 2.900l-1.100 2.400"/><path class="g" d="M9 8.200h11.700a.8.8 0 0 1 .8.8v2.800a.8.8 0 0 1-.8.8h-5.400a6.300 6.300 0 1 1-6.300-4.400z"/><circle class="w" cx="9" cy="14.500" r="2.300"/>',
    clock: '<circle class="g" cx="11.400" cy="13" r="8"/><path class="d" d="M11.400 8.200V13l-2.700-1.900"/><path class="t" d="M19.800 2.600v3.200M18.200 4.200h3.200"/>',
    cupid: '<path class="t" d="M3 20.600L21 3.400M16.600 3.400H21v4.400M3 17.200v3.400h3.400"/><path class="g" transform="translate(1.800 1.600) scale(.85)" d="M12 20.600c-.300 0-.560-.100-.780-.300C7.400 17 3.600 13.900 3.600 10.100 3.600 7.500 5.600 5.400 8.100 5.400c1.550 0 2.950.78 3.900 2.050.95-1.270 2.350-2.050 3.900-2.050 2.500 0 4.500 2.100 4.500 4.700 0 3.800-3.800 6.900-7.620 10.200-.220.200-.480.300-.780.300z"/>',
    flower: '<path class="t" d="M12 14.500v6.700M12 19c1.900 0 3.100-.9 3.600-2.500"/><circle class="g" cx="12" cy="5.300" r="3"/><circle class="g" cx="16.300" cy="8.400" r="3"/><circle class="g" cx="14.700" cy="13.300" r="3"/><circle class="g" cx="9.300" cy="13.300" r="3"/><circle class="g" cx="7.700" cy="8.400" r="3"/><circle class="w" cx="12" cy="9.800" r="2.300"/>',
    darbuka: '<path class="g" d="M5.600 5.400h12.800l-2.300 6.300c-.55 1.500-.9 2.500-.9 3.900v4a1 1 0 0 1-1 1H9.800a1 1 0 0 1-1-1v-4c0-1.400-.35-2.400-.9-3.900z"/><ellipse class="w" cx="12" cy="5.400" rx="6.400" ry="2.100"/><path class="d" d="M9 15.300h6"/>',
    bear: '<circle class="g" cx="6.300" cy="7" r="2.900"/><circle class="g" cx="17.700" cy="7" r="2.900"/><circle class="g" cx="12" cy="12.800" r="7.600"/><ellipse class="w" cx="12" cy="15.300" rx="3" ry="2.300"/><circle class="df" cx="9.200" cy="11.300" r=".95"/><circle class="df" cx="14.800" cy="11.300" r=".95"/><circle class="df" cx="12" cy="14.600" r=".9"/>',
    retro: '<rect class="g" x="7" y="2.600" width="10" height="11.800" rx="5"/><path class="d" d="M7.600 6.300h8.800M7.200 8.700h9.600M7.600 11.100h8.800"/><path class="t" d="M12 14.400V21M8.200 21h7.600"/>',
    /* шапка за Country в английската форма */
    hat: '<path class="g" d="M7.400 14.200c.2-4.600 1-8.200 2.700-8.200.8 0 1.200.9 1.900.9s1.100-.9 1.900-.9c1.700 0 2.500 3.600 2.700 8.200z"/><path class="g" d="M1.800 12.600c1.200 3.600 5.300 5.600 10.200 5.600s9-2 10.200-5.600c-2.700 1.700-6.300 2.400-10.200 2.400s-7.500-.7-10.200-2.400z"/><path class="d" d="M7.700 12.300c2.800.7 5.800.7 8.600 0"/>',
    book: '<path class="g" d="M3.200 5.600c2.900-1 5.800-.7 8.800 1v13c-3-1.700-5.900-2-8.800-1z"/><path class="g" d="M20.800 5.600c-2.900-1-5.800-.7-8.800 1v13c3-1.700 5.900-2 8.800-1z"/><path class="d" d="M12 6.600v13"/><path class="h" d="M5.600 8.800c1.300-.2 2.600 0 3.900.5M5.600 11.800c1.300-.2 2.600 0 3.900.5"/>',
    pram: '<path class="g" d="M4.200 11.400h15.600c0 3.700-3.200 6.300-7.800 6.300s-7.800-2.600-7.800-6.300z"/><path class="g" d="M12.600 10V3.600c3.700.3 6.500 3 7 6.400z"/><path class="t" d="M4.200 11.400L2.600 7.200"/><circle class="t" cx="8" cy="20" r="1.600"/><circle class="t" cx="16" cy="20" r="1.600"/>',
    globe: '<circle class="g" cx="12" cy="12" r="8.700"/><path class="d" d="M3.500 12h17M12 3.500c-3.400 3-3.400 14 0 17M12 3.500c3.400 3 3.400 14 0 17"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  function ic(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (I[n] || I.spark) + "</svg>"; }
  /* Преливката за запълнените части (.g) и за контура на акцента (.a) — една за страницата.
     userSpaceOnUse: с мерки спрямо самата форма права линия няма ширина и не се рисува. */
  document.body.insertAdjacentHTML("afterbegin", '<svg class="ikona-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs><linearGradient id="ikona-grad" gradientUnits="userSpaceOnUse" x1="4" y1="3" x2="20" y2="21"><stop offset="0" stop-color="#ff4d8d"/><stop offset="1" stop-color="#ffa14d"/></linearGradient></defs></svg>');
  document.querySelectorAll("[data-i]").forEach(function (el) {
    el.insertAdjacentHTML("afterbegin", ic(el.getAttribute("data-i")));
    if (el.classList.contains("tile")) el.insertAdjacentHTML("beforeend", '<span class="ck">' + ic("check") + "</span>");
  });

  function tekushta() {
    var s = form.querySelector(".wizard-step.current");
    return s ? Number(s.getAttribute("data-step")) : 1;
  }
  function izbrani(id) {
    return Array.prototype.slice.call(document.querySelectorAll("#" + id + " .chip.selected"));
  }
  /* черновата в order.js се пази на input на формата */
  function zapazi(el) { (el || form).dispatchEvent(new Event("input", { bubbles: true })); }

  /* Нецензурните изрази ги няма на екрана (04.12.2026). Стара чернова може да върне
     отметката включена, без човек да я вижда — затова тук винаги се гаси. */
  var explicit = $("explicit");
  if (explicit && explicit.checked) { explicit.checked = false; zapazi(explicit); }

  /* ---------- „Отворена форма“ при първото докосване ----------
     order.js брои „Order Form Open“ на focusin/change във формата, а saglasie.js го праща
     на Meta като InitiateCheckout — рекламите се оптимизират по него. Плочките са бутони и
     на iPhone докосването не им дава фокус, тоест събитието би закъсняло до първото поле
     или изобщо би се изгубило. Затова първото натискане във формата пуска едно change. */
  form.addEventListener("click", function prvo() {
    form.removeEventListener("click", prvo, true);
    form.dispatchEvent(new Event("change"));
  }, true);

  /* ---------- „За кого“: плочки върху скритото меню ----------
     order.js чете #relation (select) — за брифа, за черновата и за ?za=. */
  var relSelect = $("relation"), relChips = $("relation-chips");
  if (relSelect && relChips) {
    relChips.querySelectorAll(".chip").forEach(function (c) {
      c.classList.toggle("selected", c.getAttribute("data-value") === relSelect.value);
    });
    relChips.addEventListener("click", function (e) {
      if (!e.target.closest(".chip")) return;
      var s = relChips.querySelector(".chip.selected");
      relSelect.value = s ? s.getAttribute("data-value") : "";
      zapazi(relSelect);
    });
  }

  /* ---------- Напред сам след избор (data-auto) ----------
     Кратко забавяне, за да се види коя плочка е избрана, преди екранът да се смени. */
  form.querySelectorAll(".chips[data-auto]").forEach(function (group) {
    group.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      /* Върнал се човек натиска вече избраната плочка, за да продължи. order.js току-що
         я е изключил (превключва при всяко натискане) — тук второто натискане значи
         „да, тази“, не „махни я“. */
      if (!chip.classList.contains("selected")) {
        chip.classList.add("selected");
        if (group === relChips && relSelect) relSelect.value = chip.getAttribute("data-value");
        zapazi(group);
      }
      var ot = tekushta();
      setTimeout(function () { if (tekushta() === ot) btnNext.click(); }, 260);
    });
  });

  /* ---------- Стил: най-много два, „Изберете вие“ значи нито един ---------- */
  var stilChips = $("style-chips"), stilNie = $("stil-nie");
  var stilRed = izbrani("style-chips").map(function (c) { return c.getAttribute("data-value"); });
  function stilPodredi() {
    var sega = izbrani("style-chips").map(function (c) { return c.getAttribute("data-value"); });
    stilRed = stilRed.filter(function (v) { return sega.indexOf(v) > -1; });
    sega.forEach(function (v) { if (stilRed.indexOf(v) < 0) stilRed.push(v); });
    var promeneno = false;
    while (stilRed.length > 2) {
      var mahni = stilRed.shift();
      izbrani("style-chips").forEach(function (c) { if (c.getAttribute("data-value") === mahni) c.classList.remove("selected"); });
      promeneno = true;
    }
    if (promeneno) zapazi(stilChips);
  }
  if (stilChips) {
    stilPodredi();
    stilChips.addEventListener("click", function (e) {
      if (e.target.closest("#stil-nie")) {
        izbrani("style-chips").forEach(function (c) { c.classList.remove("selected"); });
        stilRed = [];
        zapazi(stilChips);
        return;
      }
      if (e.target.closest(".chip")) stilPodredi();
    });
  }

  /* ---------- Глас: винаги има избран; по начало „Изберете вие“ ---------- */
  var glasChips = $("voice-chips");
  function glasPoNachalo() {
    if (glasChips && !glasChips.querySelector(".chip.selected")) glasChips.querySelector(".chip").classList.add("selected");
  }
  if (glasChips) {
    glasPoNachalo();
    glasChips.addEventListener("click", function () { if (!glasChips.querySelector(".chip.selected")) { glasPoNachalo(); zapazi(glasChips); } });
  }

  /* ---------- Език: няколко наведнъж, само знаменца ----------
     order.js чете #language като текст. Тук се пише „Български + Английски“; „Друг“
     носи името от полето под знаменцата. Без нито един избран остава български. */
  var ezikPole = $("language"), ezikChips = $("language-chips"), ezikRed = $("language-izbor");
  var ezikDrug = $("ezik-drug"), ezikDrugRed = $("ezik-drug-red");
  function ezikKamPole(tiho) {
    var sel = izbrani("language-chips");
    if (!sel.length) { ezikChips.querySelector(".chip").classList.add("selected"); sel = izbrani("language-chips"); }
    var drug = false, vidimi = [];
    var imena = sel.map(function (c) {
      var v = c.getAttribute("data-value");
      if (v !== "Друг") { vidimi.push(pokaz(c)); return v; }
      drug = true;
      var ime = ezikDrug ? ezikDrug.value.trim() : "";
      vidimi.push(ime || T("друг", "other"));
      return ime ? "Друг: " + ime : "Друг (не е уточнен)";
    });
    if (ezikDrugRed) ezikDrugRed.hidden = !drug;
    ezikPole.value = imena.join(" + ");
    if (ezikRed) ezikRed.textContent = "· " + vidimi.join(" + ");
    if (!tiho) zapazi(ezikPole);
  }
  if (ezikPole && ezikChips) {
    /* при връщане с чернова знаменцата се палят от записания текст */
    var zapisani = (ezikPole.value || ezikChips.querySelector(".chip").getAttribute("data-value")).split(" + ");
    ezikChips.querySelectorAll(".chip").forEach(function (c) {
      var v = c.getAttribute("data-value"), on = zapisani.indexOf(v) > -1;
      if (v === "Друг") zapisani.forEach(function (z) {
        if (z.indexOf("Друг") === 0) { on = true; if (ezikDrug && z.indexOf("Друг: ") === 0) ezikDrug.value = z.slice(6); }
      });
      c.classList.toggle("selected", on);
    });
    ezikKamPole(true);
    ezikChips.addEventListener("click", function (e) {
      var c = e.target.closest(".chip");
      if (!c) return;
      ezikKamPole(false);
      if (c.getAttribute("data-value") === "Друг" && c.classList.contains("selected") && ezikDrug) ezikDrug.focus();
    });
    /* спира се тук: ezikKamPole сам пуска input от #language и черновата се пази веднъж */
    if (ezikDrug) ezikDrug.addEventListener("input", function (e) { e.stopPropagation(); ezikKamPole(false); });
  }

  /* ---------- Стиловете следват езика на песента (21.12.2026) ----------
     Поп-фолк, народна и кючек са български жанрове — за песен на немски не са нужни. Вместо
     тях излизат до три жанра на избрания език (шлагер, лаико, шансон…). Затова езикът се пита
     преди стила. Стойността (data-value) е на български с пояснение, защото я чете автоматът —
     същите описания като в tools/ezici/*.mjs. Ред: [стойност, надпис, надпис на английски, икона]. */
  var SAMO_BG = ["Поп-фолк / Чалга", "Народна музика", "Кючек"];
  var MESTNI = {
    /* в poruchay.html тези три са плочки по начало; тук са за английската форма, където стоят зад „More styles“ */
    "Български": [["Поп-фолк / Чалга", "Поп-фолк", "Pop-folk", "gem"], ["Народна музика", "Народна", "Bulgarian folk", "drum"], ["Кючек", "Кючек", "Kyuchek", "darbuka"]],
    "Английски": [["Кънтри", "Кънтри", "Country", "hat"], ["R&B / Соул", "R&B / Соул", "R&B / Soul", "gem"], ["Джаз / Суинг", "Джаз", "Jazz", "retro"]],
    "Немски": [["Немски шлагер", "Шлагер", "Schlager", "tape"], ["Немска народна музика (духов оркестър и акордеон)", "Фолксмузик", "Volksmusik", "drum"], ["Аустропоп (австрийски поп на диалект)", "Аустропоп", "Austropop", "peak"]],
    "Руски": [["Шансон", "Шансон", "Chanson", "rose"], ["Руска народна (гармошка, баян)", "Руска народна", "Russian folk", "drum"], ["Авторска песен с китара (бардове)", "Бардовска", "Bard song", "note"]],
    "Украински": [["Украинска народна (бандура, сопилка)", "Украинска", "Ukrainian folk", "drum"], ["Украинска сватбарска (весилна)", "Сватбарска", "Wedding folk", "ring"]],
    "Френски": [["Френски шансон", "Шансон", "Chanson", "rose"], ["Френски мюзет (акордеон)", "Мюзет", "Musette", "note"], ["Френско вариете", "Вариете", "Variété", "tape"]],
    "Италиански": [["Италианска канцона (Сан Ремо)", "Канцона", "Canzone", "rose"], ["Неаполитанска песен (мандолина)", "Неаполитанска", "Neapolitan", "sun"], ["Тарантела", "Тарантела", "Tarantella", "drum"]],
    "Испански": [["Фламенко", "Фламенко", "Flamenco", "rose"], ["Испанска румба (румба фламенка)", "Румба", "Rumba", "drum"], ["Латино / Регетон", "Латино", "Latin", "sun"]],
    "Гръцки": [["Гръцко лаико (бузуки)", "Лаико", "Laïko", "note"], ["Зейбекико (бузуки, бавно 9/8)", "Зейбекико", "Zeibekiko", "glass"], ["Ребетико", "Ребетико", "Rebetiko", "tape"]],
    "Турски": [["Турски арабеск", "Арабеск", "Arabesque", "rose"], ["Турска народна (тюркю, саз)", "Тюркю", "Türkü", "note"], ["Ориенталски", "Ориенталски", "Oriental", "darbuka"]],
    "Сръбски": [["Сръбска народна (акордеон, фрула)", "Сръбски фолк", "Serbian folk", "drum"], ["Сръбски турбофолк", "Турбофолк", "Turbo-folk", "gem"], ["Сръбски духов оркестър (трубачи)", "Трубачи", "Brass band", "sun"]],
    "Македонски": [["Македонско оро (7/8, зурли и тъпан)", "Оро", "Oro", "drum"], ["Македонска староградска песен (чалгия)", "Староградска", "Starogradska", "tape"]],
    "Румънски": [["Румънски манеле", "Манеле", "Manele", "gem"], ["Румънска лаутарска музика (цигулка, цимбал)", "Лаутарска", "Lăutari", "note"], ["Румънска народна музика", "Популара", "Populară", "drum"]],
    "Нидерландски": [["Нидерландски левенслид (сантиментален шлагер)", "Левенслид", "Levenslied", "rose"], ["Нидерландска карнавална песен (за купон)", "Карнавал", "Carnaval", "wink"], ["Нидерландски поп (недерпоп)", "Недерпоп", "Nederpop", "tape"]]
  };
  var stilVidimi = null;   /* чиповете, които са плочки по начало (не са зад „Още“) */
  function stilovePoEzik(otChernova) {
    if (!stilChips || !ezikChips) return;
    var chipove = function () { return Array.prototype.slice.call(stilChips.querySelectorAll(".chip")); };
    if (!stilVidimi) stilVidimi = chipove().filter(function (c) { return !c.classList.contains("ryadak"); });
    var ezici = izbrani("language-chips").map(function (c) { return c.getAttribute("data-value"); });
    var bg = ezici.indexOf("Български") > -1;
    /* кои местни трябват: по ред на езиците, през един, най-много три */
    var redove = ezici.map(function (e) { return (MESTNI[e] || []).slice(); }), iskani = [];
    while (iskani.length < 3 && redove.some(function (r) { return r.length; })) {
      redove.forEach(function (r) { if (r.length && iskani.length < 3) iskani.push(r.shift()); });
    }
    /* вече е плочка по начало (Country в английската форма) — не се повтаря */
    iskani = iskani.filter(function (m) { return !stilVidimi.some(function (c) { return c.getAttribute("data-value") === m[0]; }); });
    var promeneno = false;
    var stari = Array.prototype.slice.call(stilChips.querySelectorAll(".chip.mesten"));
    var pomni = (otChernova && window.PSN_CHERNOVA_LIPSI && window.PSN_CHERNOVA_LIPSI["style-chips"]) || [];
    stari.forEach(function (c) {
      if (iskani.some(function (m) { return m[0] === c.getAttribute("data-value"); })) return;
      if (c.classList.contains("selected")) promeneno = true;
      c.parentNode.removeChild(c);
    });
    var sled = stilNie;
    iskani.forEach(function (m) {
      var c = stilChips.querySelector('.chip.mesten[data-value="' + m[0] + '"]');
      if (!c) {
        c = document.createElement("button");
        c.type = "button"; c.className = "chip tile mesten";
        c.setAttribute("data-value", m[0]); c.setAttribute("data-en", m[2]); c.setAttribute("data-i", m[3]);
        c.innerHTML = ic(m[3]) + '<span class="lb"></span><span class="ck">' + ic("check") + "</span>";
        c.querySelector(".lb").textContent = T(m[1], m[2]);
        if (pomni.indexOf(m[0]) > -1) { c.classList.add("selected"); promeneno = true; }
      }
      sled.parentNode.insertBefore(c, sled.nextSibling);
      sled = c;
    });
    /* постоянните чипове: българските се крият при чужд език; същият жанр зад „Още“ не се повтаря */
    var budzhet = stilVidimi.length - iskani.length;
    chipove().forEach(function (c) {
      if (c.classList.contains("mesten")) return;
      var v = c.getAttribute("data-value");
      var skrit = (!bg && SAMO_BG.indexOf(v) > -1) || iskani.some(function (m) { return m[0] === v; });
      if (skrit && c.classList.contains("selected")) {
        /* избраният жанр остава избран, ако вече е местна плочка със същото име */
        var m = stilChips.querySelector('.chip.mesten[data-value="' + v + '"]');
        if (m) m.classList.add("selected");
        c.classList.remove("selected"); promeneno = true;
      }
      c.classList.toggle("skrit", skrit);
      var plochka = stilVidimi.indexOf(c) > -1 && !skrit && budzhet-- > 0;
      c.classList.toggle("ryadak", !plochka);
    });
    stilPodredi();
    if (promeneno) zapazi(stilChips);
  }
  stilovePoEzik(true);
  if (ezikChips) ezikChips.addEventListener("click", function () { stilovePoEzik(false); });

  /* ---------- Списъкът зад „Още“ ----------
     Редовете са скритите .ryadak чипове на групата. Натискането на ред натиска самия
     чип — така order.js и слушателите горе вършат работата си, сякаш е плочка. */
  var zavesa = $("zavesa"), listTelo = $("list-telo"), listGotovo = $("list-gotovo");
  var listGrupa = null, listOtvori = null;
  function listNarisuvai() {
    listTelo.innerHTML = "";
    listGrupa.querySelectorAll(".chip.ryadak").forEach(function (c) {
      if (c.classList.contains("skrit")) return;   /* български стил при чужд език — виж stilovePoEzik */
      var b = document.createElement("button");
      b.type = "button";
      if (c.classList.contains("selected")) b.className = "on";
      b.setAttribute("aria-pressed", c.classList.contains("selected") ? "true" : "false");
      b.textContent = c.textContent.trim();
      b.insertAdjacentHTML("beforeend", ic("check"));
      b.addEventListener("click", function () {
        c.click();
        if (listGrupa.hasAttribute("data-single")) zatvori(); else listNarisuvai();
      });
      listTelo.appendChild(b);
    });
  }
  function zatvori() {
    zavesa.classList.remove("otvoren");
    if (listOtvori) listOtvori.focus({ preventScroll: true });
    listGrupa = null;
  }
  form.querySelectorAll(".tile.oshte").forEach(function (t) {
    t.addEventListener("click", function () {
      listGrupa = $(t.getAttribute("data-za"));
      listOtvori = t;
      $("list-zag").textContent = t.getAttribute("data-zag");
      /* при няколко избора (стиловете) листът не се затваря сам — трябва „Готово“ */
      listGotovo.hidden = listGrupa.hasAttribute("data-single");
      listNarisuvai();
      zavesa.classList.add("otvoren");
      $("list-x").focus({ preventScroll: true });
    });
  });
  $("list-x").addEventListener("click", zatvori);
  listGotovo.addEventListener("click", zatvori);
  zavesa.addEventListener("click", function (e) { if (e.target === zavesa) zatvori(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && zavesa.classList.contains("otvoren")) zatvori(); });

  /* ---------- Името: Enter значи „напред“, не изпращане ---------- */
  var imeEl = $("recipient");
  if (imeEl) imeEl.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); btnNext.click(); } });
  var emailEl = $("cust-email"), custName = $("cust-name");
  /* order.js чисти грешката чак при следващото натискане на бутона. Тук тя изчезва, щом
     човек започне да поправя полето — иначе „Напиши името си“ стои над вече написано име
     (видяно при пробата с мишка на 04.12.2026). */
  [emailEl, custName].forEach(function (el) {
    if (!el) return;
    el.addEventListener("input", function () {
      var kutia = $("form-error");
      if (el.getAttribute("aria-invalid") !== "true" || !kutia) return;
      el.removeAttribute("aria-invalid");
      /* 12.12.2026: и връзката към текста на грешката (order.js я слага с aria-describedby) */
      var ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter(function (id) {
        return id && id !== "form-error";
      });
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
      kutia.textContent = "";
      kutia.classList.remove("show");
    });
  });
  if (emailEl && custName) {
    emailEl.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); custName.focus(); } });
    custName.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); custName.blur(); } });
  }

  /* ---------- Подсказки за разказа ----------
     Празното поле е най-трудният въпрос. Подсказката слага начало на ред — човек
     довършва изречение, вместо да започва от нищо. „Задължително спомени“ и „Не
     споменавай“ заместват двете отделни полета от стария вид. */
  var story = $("story");
  form.querySelectorAll(".podskazka").forEach(function (b) {
    b.addEventListener("click", function () {
      if (!story) return;
      var v = story.value;
      story.value = v + (v && !/\n$/.test(v) ? "\n" : "") + (b.getAttribute("data-nachalo") || "");
      zapazi(story);
      story.focus();
      story.setSelectionRange(story.value.length, story.value.length);
      b.classList.add("polzvana");
    });
  });

  /* ---------- Промо код: свит, повечето хора нямат ---------- */
  var promoOtvori = $("promo-otvori"), promoRed = $("promo-red");
  function promoPokaji() { promoRed.hidden = false; promoOtvori.hidden = true; promoOtvori.setAttribute("aria-expanded", "true"); }
  if (promoOtvori && promoRed) {
    promoOtvori.addEventListener("click", function () { promoPokaji(); $("promo").focus(); });
    /* дошъл с ?promo= или с код в черновата — полето трябва да се вижда */
    if ($("promo") && $("promo").value) promoPokaji();
  }

  /* ---------- Всичко, което следва състоянието ----------
     order.js сменя .current и .selected; тук само се чете и се рисува. */
  var broyach = $("stapka-broi"), prog = $("prog"), progKutia = form.parentNode.querySelector(".prog");
  var kor = $("kor"), plocha = $("plocha"), sreda = $("sreda");
  var predishna = tekushta(), otIstoriya = false, risuvam = false;
  var S_PLOCHKI = { 1: 1, 3: 1, 4: 1, 6: 1 };   /* 6 = стилът (от 21.12.2026 е след езика) */

  function prazenEkran(n) {
    if (n === 1) return !relChips.querySelector(".chip.selected");
    if (n === 2) return !imeEl.value.trim();
    if (n === 3) return !izbrani("occasion-chips").length;
    if (n === 4) return !izbrani("mood-chips").length;
    if (n === 7) return !story.value.trim() && !document.querySelector("#voice-play:not([hidden])");
    if (n === 8) return !document.querySelector("#snimki-preview .snimki-thumb");
    return false;
  }
  function slozhi(el, tekst) { if (el && el.textContent !== tekst) el.textContent = tekst; }

  /* Цената под бутона (13.12.2026). С приложен промо код е намалената: иначе дошлият
     с ?promo=KOLEDA50 вижда „19,90 €“ на всеки екран до последния и мисли, че кодът не е
     хванал. Сумите се четат от обобщението на order.js (там е сметката); с видео
     отстъпка няма, редът .discount липсва и остава обичайният надпис. */
  function cenaPodButona() {
    var ob = $("order-summary");
    var popust = ob && ob.querySelector(".row.discount");
    var parvi = ob && ob.querySelector(".row span:last-child");
    var obshto = ob && ob.querySelector(".row.total span:last-child");
    /* Изтекъл код (23.12.2026): редовната цена и защо, вместо кодът мълчаливо да не е хванал. */
    var iztekal = ob && ob.querySelector(".row.iztekal span");
    if (iztekal && obshto) {
      var zashto = iztekal.textContent.replace(/[<>&"]/g, "");
      return "<b>" + suma(obshto) + "</b> · " + zashto.charAt(0).toLowerCase() + zashto.slice(1);
    }
    var kod = (($("promo") || {}).value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (popust && parvi && obshto && kod) {
      var predi = suma(parvi), sled = suma(obshto);
      return T("<s>" + predi + "</s> <b>" + sled + "</b> с код " + kod + " · готова до 24 часа",
               "<s>" + predi + "</s> <b>" + sled + "</b> with " + kod + " · ready in 24 hours");
    }
    return T("<b>19,90 €</b> · готова до 24 часа или ти връщаме парите", "<b>€19.90</b> · ready within 24 hours or your money back");
  }
  /* order.js пише „€19,90“; на български в сайта е „19,90 €“ (на английски остава „€19.90“) */
  function suma(el) {
    var s = el.textContent.trim().replace(/[<>&"]/g, "");
    return EN ? s : s.replace(/^€\s*([\d.,]+)$/, "$1 €");
  }

  function osvezhi() {
    if (risuvam) return;
    risuvam = true;
    var n = tekushta();

    /* избраното се казва и на екранния четец, не само с цвят */
    form.querySelectorAll(".chip").forEach(function (c) {
      var v = c.classList.contains("selected") ? "true" : "false";
      if (c.getAttribute("aria-pressed") !== v) c.setAttribute("aria-pressed", v);
    });
    /* плочката „Още“ носи името на избрания рядък отговор */
    form.querySelectorAll(".tile.oshte").forEach(function (t) {
      var red = Array.prototype.map.call($(t.getAttribute("data-za")).querySelectorAll(".chip.ryadak.selected"), function (c) { return c.textContent.trim(); });
      t.classList.toggle("on", red.length > 0);
      slozhi(t.querySelector(".lb"), red.length ? red.join(", ") : t.getAttribute("data-nadpis"));
    });
    var stilove = izbrani("style-chips");
    if (stilNie) stilNie.classList.toggle("on", !stilove.length);

    /* обложката */
    var povod = izbrani("occasion-chips")[0], nastr = izbrani("mood-chips")[0];
    var ikona = povod ? (povod.getAttribute("data-i") || "spark") : "note";
    if (kor.getAttribute("data-ik") !== ikona) { kor.setAttribute("data-ik", ikona); kor.innerHTML = ic(ikona); }
    kor.style.setProperty("--kg", nastr ? nastr.getAttribute("data-kg") : "");
    plocha.style.setProperty("--p", ((n - 1) / (OBSHTO - 1)).toFixed(2));
    var ime = imeEl.value.trim();
    var zaMen = relSelect.value === "Песента е за мен";
    slozhi($("h-zag"), ime ? sas("Песен за ", "A song for ", ime) : (zaMen ? T("Песен за теб", "A song for you") : T("Твоята песен", "Your song")));
    var red = [];
    if (povod) red.push(pokaz(povod));
    if (nastr) red.push(nastr.getAttribute("data-kratko") || pokaz(nastr));
    if (stilove.length) red.push(stilove.map(function (c) { return c.querySelector(".lb").textContent; }).join(" + "));
    $("h-pod").setAttribute("data-izbor", red.join(" · "));   /* order.js го праща с брифа: избраното, както го вижда човекът */
    slozhi($("h-pod"), red.length ? red.join(" · ") : T("Сглобява се, докато отговаряш", "It comes together as you answer"));
    slozhi($("zagl-ime"), zaMen ? T("Как се казваш?", "What's your name?") : T("Как се казва?", "What's their name?"));
    slozhi($("zagl-razkaz"), ime ? sas("Разкажи ни за ", "Tell us about ", ime) : (CHUZHD && zaMen ? T("", "Tell us about yourself") : T("Разкажи ни за човека", "Tell us about them")));

    /* лентата горе */
    if (app.getAttribute("data-stapka") !== String(n)) app.setAttribute("data-stapka", n);
    app.classList.toggle("golyam", !!S_PLOCHKI[n]);
    app.classList.toggle("kraj", form.hidden);
    prog.style.width = (n / OBSHTO * 100) + "%";
    progKutia.setAttribute("aria-valuenow", n);
    slozhi(broyach, n + T(" от ", " of ") + OBSHTO);

    /* обобщението на последния екран */
    var moe = $("moe-obobshtenie");
    if (moe && n === OBSHTO) {
      var zvuk = [nastr ? (nastr.getAttribute("data-kratko") || pokaz(nastr)) : "", stilove.length ? red[red.length - 1] : T("стил по наш избор", "style of our choice")].filter(Boolean).join(", ");
      var povodIme = povod ? pokaz(povod) : "—";
      var h = "";
      [[T("За", "For"), ime || "—"], [T("Повод", "Occasion"), povodIme], [T("Звучене", "Sound"), zvuk]].forEach(function (r) {
        h += '<div class="r"><span>' + r[0] + "</span><b></b></div>";
      });
      if (moe.getAttribute("data-kl") !== ime + "|" + zvuk + "|" + povodIme) {
        moe.setAttribute("data-kl", ime + "|" + zvuk + "|" + povodIme);
        moe.innerHTML = h;
        var b = moe.querySelectorAll("b");
        b[0].textContent = ime || "—"; b[1].textContent = povodIme; b[2].textContent = zvuk;
      }
    }

    /* бутоните */
    var snAdd = $("snimki-add");
    if (snAdd) snAdd.classList.toggle("ima", !!document.querySelector("#snimki-preview .snimki-thumb"));
    var rec = $("voice-rec");
    if (rec) rec.classList.toggle("ima", !!document.querySelector("#voice-play:not([hidden])") && !rec.classList.contains("recording"));
    /* докато върви изпращането, order.js пише друго на бутона — не го затриваме */
    if (!btnNext.disabled) {
      var nadpis = T("Напред", "Next"), tih = false;
      if (n === OBSHTO) {
        var suma = form.querySelector("#order-summary .row.total span:last-child");
        /* order.js пише „€19,90“; навсякъде другаде в сайта е „19,90 €“ (на английски остава „€19.90“) */
        var st = suma ? suma.textContent.trim() : "";
        if (!EN) st = st.replace(/^€\s*([\d.,]+)$/, "$1 €");
        nadpis = st ? sas("Плати ", "Pay ", st) : T("Продължи към плащане", "Continue to payment");
      } else if (prazenEkran(n)) { nadpis = T("Пропусни", "Skip"); tih = true; }
      slozhi(btnNext, nadpis);
      btnNext.classList.toggle("tih", tih);
    }
    /* за плащането се говори чак на екрана с плащането; дотам под бутона стои цената
       (с кода — намалената, виж cenaPodButona; обобщението се следи с MutationObserver долу) */
    var cena = $("cena");
    var cenaHtml = n === OBSHTO
      ? T("Плащането е през Stripe. Не пазим данни за картата ти.", "Secure payment by Stripe. We never see your card details.")
      : cenaPodButona();
    if (cena && cena.getAttribute("data-html") !== cenaHtml) {
      cena.setAttribute("data-html", cenaHtml);
      cena.innerHTML = cenaHtml;
    }

    if (n !== predishna) {
      sreda.scrollTop = 0;
      /* Системният бутон „назад“ на телефона. Без запис в историята той изхвърля
         човека от формата насред въпросите; с него връща един въпрос назад. */
      if (n > predishna && !otIstoriya) { try { history.pushState({ stapka: n }, ""); } catch (e) { /* без история */ } }
      predishna = n; otIstoriya = false;
      /* Екранът с името има едно поле — курсорът отива в него (order.js фокусира заглавието).
         На Android клавиатурата излиза сама; iOS я пуска чак при докосване. */
      if (n === 2) setTimeout(function () { if (tekushta() === 2) imeEl.focus({ preventScroll: true }); }, 60);
    }
    risuvam = false;
  }

  new MutationObserver(osvezhi).observe(app, { subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
  ["order-summary", "snimki-preview"].forEach(function (id) {
    if ($(id)) new MutationObserver(osvezhi).observe($(id), { childList: true, subtree: true });
  });
  form.addEventListener("input", osvezhi);
  window.addEventListener("popstate", function () {
    if (zavesa.classList.contains("otvoren")) { zatvori(); try { history.pushState({ stapka: tekushta() }, ""); } catch (e) { /* без история */ } return; }
    if (tekushta() > 1 && btnBack && !form.hidden) { otIstoriya = true; btnBack.click(); }
  });
  osvezhi();

  /* От началната страница (04.12.2026): плочките „За кого е песента?“ там водят тук с
     ?za=… — order.js вече е сложил стойността в #relation, а горе плочката е маркирана.
     Първият въпрос е отговорен, затова формата продължава направо с името. Натискането
     минава през формата, тоест брои и „отворена форма“. */
  try {
    if ((new URLSearchParams(location.search).get("za") || window.PSN_ZA_OT_POVOD) && relSelect && relSelect.value && tekushta() === 1) btnNext.click();
  } catch (e) { /* стар браузър — остава на първия екран */ }
})();
