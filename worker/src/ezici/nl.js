/* Нидерландски (21.12.2026): какво пише сайтът на клиент от /nl/ (Нидерландия).
   Същите ключове като T.ru в worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни, без мрежа.
   Обръщението е на „u“. Нидерландският няма падежи и не скланя собствените имена,
   затова zdravey ползва името, както го дава формата (именителен падеж): „Beste Henk,“. */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["нидерландски", "холандски", "nederlands", "hollands", "dutch"],
  kasaTekst: "U betaalt voor een persoonlijk lied van pesenta.bg (in de bestelling staat het in het Bulgaars: «Песен по поръчка»). Het lied komt binnen 24 uur per e-mail, anders krijgt u uw geld terug. Eén correctie is gratis.",

  podatel: podatelMarka("nl"),
  podzaglavie: "Uw persoonlijke lied",
  /* В нидерландско писмо след „Hartelijke groet“ има запетая, преди името на нов ред. */
  pozdrav: "Hartelijke groet,", podpis: "Miro",
  zdravey: (ime) => ime ? "Beste " + ime + "," : "Goedendag,",

  nap1Tema: "Uw lied wacht nog 🎶",
  nap1: (nomer, tel) => [
    "De bestelling <strong>" + nomer + "</strong> is nog niet betaald, daarom zijn we nog niet begonnen.",
    "Ging er iets mis bij het betalen? Als de kaart niet werkte, de pagina niet openging of iets onduidelijk was, " +
      "antwoord dan met één regel op deze e-mail, en wij lossen het op. U kunt ons ook bellen: " + tel + "."
  ],
  nap1Data: (d) => "Het feest is op " + d + ". Als u vandaag betaalt, komt het lied op tijd.",
  nap2Tema: (nomer) => "Zullen we met uw lied beginnen? – " + nomer,
  nap2: (nomer) => "We schrijven u voor de laatste keer over de bestelling <strong>" + nomer + "</strong>: uw verhaal hebben we, alleen de betaling ontbreekt nog.",
  nap2Pomosht: (tel) => "Kwam er bij het betalen iets tussen, antwoord dan op deze e-mail of bel ons: " + tel + ".",
  nap2Kraj: "Bent u van gedachten veranderd, dan hoeft u niets te doen: over deze bestelling schrijven we u niet meer.",
  butonPlati: "Betalen en het lied starten",
  garanciya: "Het lied is binnen 24 uur na betaling bij u – of u krijgt uw geld terug.",

  dokTema: (doc) => "Aankoopbewijs " + doc + " – " + MARKA.nl,
  dok1: (doc, nomer) => "We hebben uw betaling ontvangen. Hier is het aankoopbewijs <strong>" + doc + "</strong> bij de bestelling <strong>" + nomer + "</strong>:",
  dokButon: "Aankoopbewijs openen",
  dok2: "Dit is een Bulgaarse kassabon, daarom is hij in het Bulgaars.",
  dok3: "Het lied komt binnen 24 uur op dit adres, samen met de songtekst.",

  vrTema: (nomer, cyala) => (cyala ? "We hebben uw betaling terugbetaald" : "We hebben een deel van uw betaling terugbetaald") + " – bestelling " + nomer + " – " + MARKA.nl,
  vr1: (nomer, cyala) => cyala
    ? "De betaling voor de bestelling <strong>" + nomer + "</strong> is volledig terugbetaald."
    : "Een deel van de betaling voor de bestelling <strong>" + nomer + "</strong> is terugbetaald.",
  vr2: (suma, doc) => "Terugbetaald bedrag: <strong>" + suma + "</strong><br>Aankoopbewijs: <strong>" + doc + "</strong>",
  vr3: "Het geld gaat terug naar dezelfde kaart of rekening waarmee u hebt betaald. Meestal schrijft de bank het binnen enkele werkdagen bij.",
  vr4: "Was dit een vergissing of wilt u dat we het nog een keer proberen, antwoord dan gewoon op deze e-mail.",

  demo: {
    tema: "Luister naar het refrein van uw lied ♪",
    nadzaglavie: "Persoonlijk lied · eerste keer luisteren",
    /* za: без падеж и без предлог, както при dostavka по-долу. */
    zaglavie: (za) => za ? "Het lied voor " + za + " klinkt al" : "Uw lied klinkt al",
    uvod: "We zijn begonnen. Hier is het refrein – luister maar:",
    uvodStr: "Hier is het refrein – luister maar:",
    pripev: "Refrein",
    poveche: "Liedjes worden het mooist als we meer weten: namen, verhalen, gewoontes, onderlinge grapjes. Beantwoord deze e-mail met een paar regels, dan verwerken we ze in de coupletten.",
    cyala: "Het hele lied, met de coupletten uit uw verhaal, is binnen 24 uur na betaling bij u.",
    samoPripev: "Dit is alleen het refrein.",
    buton: "Zing het helemaal!",
    kod: "De code zit al in de link, u hoeft hem niet in te vullen.",
    prikachen: "Het refrein zit ook als bijlage bij deze e-mail. Hebt u het lied niet meer nodig, dan hoeft u niets te doen.",
    lozung: "pesenta.bg · liedjes met een verhaal",
    pusni: "Refrein afspelen", spri: "Stoppen", porachka: "Bestelling", nyama: "Deze pagina bestaat niet meer."
  },

  /* za — нидерландският НЯМА падежи: za е в основната форма, БЕЗ предлог (предлогът „voor“ е в шаблона).
     Собствените имена и съществителните не се променят: „Henk“, „oma Truus“, „Anna en Paul“,
     „mijn man“, „onze papa“, „de beste baas“. Само личните местоимения минават в обектна форма
     („voor hem“, „voor haar“, „voor hen“ — НЕ „voor hij“, „voor zij“).
     Пример: za = „mijn man Henk“ → „Het lied voor mijn man Henk is klaar“.
     При temaMn / gotoviMn е същото: „De liedjes voor Anna en Paul zijn klaar“. */
  dostavka: {
    tema: (za, zag) => "Het lied voor " + za + " is klaar – “" + zag + "”",
    temaMn: (za) => "De liedjes voor " + za + " zijn klaar",
    gotova: (za, zag) => "Het lied voor " + za + " is klaar. Het heet " + zag + ".",
    gotoviMn: (za) => "De liedjes voor " + za + " zijn klaar.",
    prikacheno: "De mp3 zit als bijlage bij deze e-mail. Het lied heeft ook een eigen pagina: met een afbeelding, de songtekst en een knop om het te downloaden.",
    prikachenoMn: "De mp3-bestanden zitten als bijlage bij deze e-mail. Elk lied heeft ook een eigen pagina: met een afbeelding, de songtekst en een knop om het te downloaden.",
    buton: "Lied beluisteren", butonMn: (zag) => "“" + zag + "” beluisteren",
    savet1: "Een tip voordat u het lied afspeelt.", savet2: "Zoek een rustig moment met z’n tweeën. Leg vooraf niets uit.",
    savet3: "Geef de telefoon aan en zeg alleen:", savet4: "“Luister maar.”",
    korekciya: "Is een woord of een klemtoon verkeerd gezongen, antwoord ons dan en schrijf welk woord het is. Eén correctie is gratis.",
    tp: "En een kleine vraag, als het u uitkomt: schrijf een review op Trustpilot. Het kost een minuut en helpt anderen ons te vinden.",
    tpButon: "Review op", kav: ["“", "”"], alt: (zag) => "“" + zag + "”"
  },

  stranica: {
    lang: "nl", locale: "nl_NL", marka: MARKA.nl,
    /* za: основна форма без предлог („Voor mijn man“, „Voor Henk“). ot: след „van“ името не се променя. */
    za: (za) => "Voor " + za, ot: (ot) => "van " + ot,
    opisanie: "Een lied als cadeau. Beluister het, lees de tekst en download het.",
    pusni: (zag) => "“" + zag + "” afspelen", svali: "Downloaden", znak: "Persoonlijk lied · pesenta.bg", znakAria: MARKA.nl + " – persoonlijk lied", uslt: "nld"
  }
};
