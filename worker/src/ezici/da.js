/* Датски (21.12.2026): какво пише сайтът на клиент от /da/ (Дания).
   Същите ключове като T.ru в worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни, без мрежа.
   Обръщението е на „du“: в днешния датски това е учтивата форма към клиент; „De“ е остаряло
   и звучи студено и странно. Датският няма падежи при имената, затова zdravey ползва името,
   както го дава формата. */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["датски", "dansk"],
  kasaTekst: "Du betaler for en personlig sang fra pesenta.bg (i ordren står den på bulgarsk: «Песен по поръчка»). Sangen kommer på e-mail inden for 24 timer, ellers får du pengene tilbage. Én rettelse er gratis.",

  podatel: podatelMarka("da"),
  podzaglavie: "Din personlige sang",
  pozdrav: "Mange hilsner", podpis: "Miro",
  zdravey: (ime) => ime ? "Hej " + ime + "!" : "Hej!",

  nap1Tema: "Din sang venter stadig 🎶",
  nap1: (nomer, tel) => [
    "Bestillingen <strong>" + nomer + "</strong> er ikke betalt endnu, så vi er ikke gået i gang.",
    "Var der problemer med betalingen? Hvis kortet ikke virkede, siden ikke ville åbne, eller noget var uklart, " +
      "så svar bare på denne mail med en enkelt linje, så ordner vi det. Du kan også ringe til os: " + tel + "."
  ],
  nap1Data: (d) => "Festen er den " + d + ". Betaler du i dag, når sangen frem i tide.",
  nap2Tema: (nomer) => "Skal vi gå i gang med din sang? – " + nomer,
  nap2: (nomer) => "Det er sidste gang, vi skriver til dig om bestillingen <strong>" + nomer + "</strong>: Din historie har vi, det er kun betalingen, der mangler.",
  nap2Pomosht: (tel) => "Hvis noget kom i vejen for betalingen, så svar på denne mail, eller ring til os: " + tel + ".",
  nap2Kraj: "Har du ombestemt dig, behøver du ikke gøre noget: Vi skriver ikke mere til dig om denne bestilling.",
  butonPlati: "Betal og sæt sangen i gang",
  garanciya: "Du har sangen senest 24 timer efter betaling – ellers får du pengene tilbage.",

  dokTema: (doc) => "Kvittering " + doc + " – " + MARKA.da,
  dok1: (doc, nomer) => "Vi har modtaget din betaling. Her er kvitteringen <strong>" + doc + "</strong> for bestillingen <strong>" + nomer + "</strong>:",
  dokButon: "Åbn kvitteringen",
  dok2: "Det er en bulgarsk kassebon, og derfor er den på bulgarsk.",
  dok3: "Sangen kommer til denne adresse inden for 24 timer, sammen med sangteksten.",

  vrTema: (nomer, cyala) => (cyala ? "Vi har refunderet din betaling" : "Vi har refunderet en del af din betaling") + " – bestilling " + nomer + " – " + MARKA.da,
  vr1: (nomer, cyala) => cyala
    ? "Betalingen for bestillingen <strong>" + nomer + "</strong> er refunderet fuldt ud."
    : "En del af betalingen for bestillingen <strong>" + nomer + "</strong> er refunderet.",
  vr2: (suma, doc) => "Refunderet beløb: <strong>" + suma + "</strong><br>Kvittering: <strong>" + doc + "</strong>",
  vr3: "Pengene går tilbage til det kort, du betalte med. Normalt står de på kontoen inden for få bankdage.",
  vr4: "Hvis det var en fejl, eller vi skal prøve igen, så svar bare på denne mail.",

  demo: {
    tema: "Hør omkvædet til din sang ♪",
    nadzaglavie: "Personlig sang · første lyt",
    /* za: основна форма без предлог, както при dostavka по-долу. */
    zaglavie: (za) => za ? "Sangen til " + za + " har fået lyd" : "Din sang har fået lyd",
    uvod: "Vi er gået i gang. Her er omkvædet – lyt med:",
    uvodStr: "Her er omkvædet – lyt med:",
    pripev: "Omkvæd",
    poveche: "Sange bliver smukkest, når vi ved mere: navne, historier, vaner, interne jokes. Svar på denne mail med et par linjer, så fletter vi dem ind i versene.",
    cyala: "Hele sangen, med vers ud fra din historie, har du senest 24 timer efter betaling.",
    samoPripev: "Det her er kun omkvædet.",
    buton: "Lad os synge den færdig!",
    kod: "Koden ligger allerede i linket, så du skal ikke taste den.",
    prikachen: "Omkvædet er også vedhæftet denne mail. Hvis du ikke længere har brug for sangen, behøver du ikke gøre noget.",
    lozung: "pesenta.bg · sange med en historie",
    pusni: "Afspil omkvædet", spri: "Stop", porachka: "Bestilling", nyama: "Denne side findes ikke længere."
  },

  /* za — ОСНОВНА форма (датският няма падежи при съществителните и имената), БЕЗ предлог:
     предлогът „til“ е в шаблона. Собствените имена остават както са: „Henrik“, „mormor Inge“,
     „Anna og Peter“. Притежателното местоимение се съгласува по род и число със съществителното:
     „min mand“, „min mor“, „mit barnebarn“, „mine forældre“, „vores far“.
     Ако е лично местоимение, то е в обектна форма: „ham“, „hende“, „dem“ (НЕ „han“, „hun“, „de“).
     Пример: za = „min mand Henrik“ → „Sangen til min mand Henrik er klar“.
     При temaMn / gotoviMn е същото: „Sangene til Anna og Peter er klar“. */
  dostavka: {
    tema: (za, zag) => "Sangen til " + za + " er klar – »" + zag + "«",
    temaMn: (za) => "Sangene til " + za + " er klar",
    gotova: (za, zag) => "Sangen til " + za + " er klar. Den hedder " + zag + ".",
    gotoviMn: (za) => "Sangene til " + za + " er klar.",
    prikacheno: "Mp3-filen er vedhæftet denne mail. Sangen har også sin egen side: med billede, sangtekst og en knap til at hente den.",
    prikachenoMn: "Mp3-filerne er vedhæftet denne mail. Hver sang har også sin egen side: med billede, sangtekst og en knap til at hente den.",
    buton: "Hør sangen", butonMn: (zag) => "Hør »" + zag + "«",
    savet1: "Et lille råd, før du afspiller sangen.", savet2: "Find et roligt øjeblik, hvor I er alene. Forklar ikke noget på forhånd.",
    savet3: "Ræk telefonen frem, og sig bare:", savet4: "»Bare lyt.«",
    korekciya: "Hvis et ord eller et tryk bliver sunget forkert, så svar os, og skriv, hvilket ord det er. Én rettelse er gratis.",
    tp: "Og en lille bøn, hvis du har lyst: Skriv en anmeldelse på Trustpilot. Det tager et minut og hjælper andre med at finde os.",
    tpButon: "Anmeldelse på", kav: ["»", "«"], alt: (zag) => "»" + zag + "«"
  },

  stranica: {
    lang: "da", locale: "da_DK", marka: MARKA.da,
    /* za: основна форма без предлог („Til min mand“, „Til Henrik“). ot: след „fra“; името не се променя. */
    za: (za) => "Til " + za, ot: (ot) => "fra " + ot,
    opisanie: "En sang i gave. Hør den, læs teksten, og hent den.",
    pusni: (zag) => "Afspil »" + zag + "«", svali: "Hent", znak: "Personlig sang · pesenta.bg", znakAria: MARKA.da + " – personlig sang", uslt: "dan"
  }
};
