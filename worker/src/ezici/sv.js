/* Шведски (21.12.2026): какво пише сайтът на клиент от /sv/ (Швеция, шведскоговорещи във Финландия).
   Същите ключове като T.ru в worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни, без мрежа.
   Обръщението е на „du“: в шведския това е обичайната учтива форма към клиент („Ni“ звучи старомодно).
   Шведският не скланя собствените имена след предлог и при поздрав,
   затова zdravey ползва името, както го дава формата (именителен падеж). */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["шведски", "svenska"],
  kasaTekst: "Du betalar för en personlig låt från pesenta.bg (i beställningen står den på bulgariska: «Песен по поръчка»). Låten kommer med e-post inom 24 timmar, annars får du pengarna tillbaka. En rättning är kostnadsfri.",

  podatel: podatelMarka("sv"),
  podzaglavie: "Din personliga låt",
  /* В шведско писмо след поздрава накрая няма запетая. */
  pozdrav: "Varma hälsningar", podpis: "Miro",
  zdravey: (ime) => ime ? "Hej " + ime + "!" : "Hej!",

  nap1Tema: "Din låt väntar fortfarande 🎶",
  nap1: (nomer, tel) => [
    "Beställningen <strong>" + nomer + "</strong> är inte betald än, så vi har inte börjat.",
    "Blev det något problem med betalningen? Om kortet inte fungerade, sidan inte öppnades eller något var oklart, " +
      "svara bara med en rad på det här mejlet, så hjälper vi dig. Du kan också ringa oss: " + tel + "."
  ],
  nap1Data: (d) => "Firandet är den " + d + ". Om du betalar i dag kommer låten i tid.",
  nap2Tema: (nomer) => "Ska vi börja med din låt? – " + nomer,
  nap2: (nomer) => "Vi skriver till dig för sista gången om beställningen <strong>" + nomer + "</strong>: din berättelse har vi, det är bara betalningen som saknas.",
  nap2Pomosht: (tel) => "Om något kom emellan vid betalningen, svara på det här mejlet eller ring oss: " + tel + ".",
  nap2Kraj: "Om du har ändrat dig behöver du inte göra något: vi skriver inte mer till dig om den här beställningen.",
  butonPlati: "Betala och starta låten",
  garanciya: "Låten är hos dig inom 24 timmar efter betalning – eller så får du pengarna tillbaka.",

  dokTema: (doc) => "Kvitto " + doc + " – " + MARKA.sv,
  dok1: (doc, nomer) => "Vi har fått din betalning. Här är kvittot <strong>" + doc + "</strong> för beställningen <strong>" + nomer + "</strong>:",
  dokButon: "Öppna kvittot",
  dok2: "Det är ett bulgariskt kassakvitto, därför är det på bulgariska.",
  dok3: "Låten kommer till den här adressen inom 24 timmar, tillsammans med låttexten.",

  vrTema: (nomer, cyala) => (cyala ? "Vi har betalat tillbaka din betalning" : "Vi har betalat tillbaka en del av din betalning") + " – beställning " + nomer + " – " + MARKA.sv,
  vr1: (nomer, cyala) => cyala
    ? "Betalningen för beställningen <strong>" + nomer + "</strong> har betalats tillbaka i sin helhet."
    : "En del av betalningen för beställningen <strong>" + nomer + "</strong> har betalats tillbaka.",
  vr2: (suma, doc) => "Återbetalt belopp: <strong>" + suma + "</strong><br>Kvitto: <strong>" + doc + "</strong>",
  vr3: "Pengarna går tillbaka till samma kort som du betalade med. Banken brukar sätta in dem inom några bankdagar.",
  vr4: "Om det här var ett misstag eller om du vill att vi försöker igen, svara bara på det här mejlet.",

  demo: {
    tema: "Lyssna på refrängen i din låt ♪",
    nadzaglavie: "Personlig låt · första lyssningen",
    /* za: основна форма без предлог, както при dostavka по-долу. */
    zaglavie: (za) => za ? "Låten till " + za + " låter redan" : "Din låt låter redan",
    uvod: "Vi har börjat. Här är refrängen – lyssna:",
    uvodStr: "Här är refrängen – lyssna:",
    pripev: "Refräng",
    poveche: "Låtar blir finast när vi vet mer: namn, minnen, vanor, interna skämt. Svara på det här mejlet med några rader, så väver vi in dem i verserna.",
    cyala: "Hela låten, med verserna från din berättelse, är hos dig inom 24 timmar efter betalning.",
    samoPripev: "Det här är bara refrängen.",
    buton: "Vi sjunger hela!",
    kod: "Koden finns redan i länken, du behöver inte skriva in den.",
    prikachen: "Refrängen är också bifogad i det här mejlet. Om du inte behöver låten längre behöver du inte göra något.",
    lozung: "pesenta.bg · låtar med en historia",
    pusni: "Spela refrängen", spri: "Stoppa", porachka: "Beställning", nyama: "Den här sidan finns inte längre."
  },

  /* za — ОСНОВНА форма (шведският няма падежи при съществителните), БЕЗ предлог:
     предлогът „till“ е в шаблона. Собствените имена остават както са: „Lasse“, „mormor Karin“,
     „Anna och Erik“. Думи с притежателно местоимение също не се променят: „min man“, „vår pappa“,
     „min syster“, „världens bästa chef“. Само местоименията са в обектна форма, ако изобщо се появят:
     „honom“, „henne“, „dem“ (НЕ „han“, „hon“, „de“).
     Пример: za = „min man Lasse“ → „Låten till min man Lasse är klar“.
     При temaMn / gotoviMn е същото: „Låtarna till Anna och Erik är klara“. */
  dostavka: {
    tema: (za, zag) => "Låten till " + za + " är klar – ”" + zag + "”",
    temaMn: (za) => "Låtarna till " + za + " är klara",
    gotova: (za, zag) => "Låten till " + za + " är klar. Den heter " + zag + ".",
    gotoviMn: (za) => "Låtarna till " + za + " är klara.",
    prikacheno: "MP3-filen är bifogad i det här mejlet. Låten har också en egen sida: med bild, låttext och en knapp för att ladda ner.",
    prikachenoMn: "MP3-filerna är bifogade i det här mejlet. Varje låt har också en egen sida: med bild, låttext och en knapp för att ladda ner.",
    buton: "Lyssna på låten", butonMn: (zag) => "Lyssna på ”" + zag + "”",
    savet1: "Ett tips innan du spelar låten.", savet2: "Hitta en lugn stund på tu man hand. Förklara ingenting i förväg.",
    savet3: "Räck över mobilen och säg bara:", savet4: "”Lyssna bara.”",
    korekciya: "Om ett ord eller en betoning sjungs fel, svara oss och skriv vilket ord det gäller. En rättning är kostnadsfri.",
    tp: "Och en liten önskan, om det passar dig: skriv ett omdöme på Trustpilot. Det tar en minut och hjälper andra att hitta oss.",
    tpButon: "Omdöme på", kav: ["”", "”"], alt: (zag) => "”" + zag + "”"
  },

  stranica: {
    lang: "sv", locale: "sv_SE", marka: MARKA.sv,
    /* za: основна форма без предлог („Till min man“, „Till Lasse“). ot: основна форма след „från“; името не се променя. */
    za: (za) => "Till " + za, ot: (ot) => "från " + ot,
    opisanie: "En låt i present. Lyssna på den, läs texten och ladda ner den.",
    pusni: (zag) => "Spela ”" + zag + "”", svali: "Ladda ner", znak: "Personlig låt · pesenta.bg", znakAria: MARKA.sv + " – personlig låt", uslt: "swe"
  }
};
