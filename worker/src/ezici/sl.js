/* Словенски (21.12.2026): какво пише сайтът на клиент от /sl/ (Словения).
   Същите ключове като T.ru в worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни, без мрежа.
   Обръщението е на учтива форма („Vi“, с главна буква в писмата, както е обичайно в словенско писмо).
   Словенският няма звателен падеж: при поздрав името е в именителен („Pozdravljeni, Ana!“),
   затова zdravey ползва името, както го дава формата. */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  /* По тези имена познаваме езика в брифа (с малки букви). */
  imena: ["словенски", "slovenski", "slovenščina"],
  kasaTekst: "Plačujete pesem po naročilu od pesenta.bg (v naročilu je navedena v bolgarščini: «Песен по поръчка»). Pesem pride na Vaš e-naslov v 24 urah, sicer Vam vrnemo denar. En popravek je brezplačen.",

  podatel: podatelMarka("sl"),
  podzaglavie: "Pesem po naročilu",
  pozdrav: "Lep pozdrav,", podpis: "Miro",
  zdravey: (ime) => ime ? "Pozdravljeni, " + ime + "!" : "Pozdravljeni!",

  nap1Tema: "Vaša pesem še čaka 🎶",
  nap1: (nomer, tel) => [
    "Naročilo <strong>" + nomer + "</strong> še ni plačano, zato še nismo začeli.",
    "Je bila pri plačilu kakšna težava? Če kartica ni delovala, se stran ni odprla ali kaj ni bilo jasno, " +
      "nam na to sporočilo odgovorite z eno vrstico in bomo uredili. Lahko nas tudi pokličete: " + tel + "."
  ],
  nap1Data: (d) => "Praznovanje je " + d + ". Če plačate danes, bo pesem prišla pravočasno.",
  nap2Tema: (nomer) => "Naj začnemo z Vašo pesmijo? – " + nomer,
  nap2: (nomer) => "Zadnjič Vam pišemo glede naročila <strong>" + nomer + "</strong>: Vašo zgodbo imamo, manjka samo še plačilo.",
  nap2Pomosht: (tel) => "Če se je pri plačilu kaj zataknilo, odgovorite na to sporočilo ali nas pokličite: " + tel + ".",
  nap2Kraj: "Če ste si premislili, Vam ni treba storiti ničesar: glede tega naročila Vam ne bomo več pisali.",
  butonPlati: "Plačajte in začnimo s pesmijo",
  garanciya: "Pesem je pri Vas v 24 urah po plačilu – ali pa Vam vrnemo denar.",

  dokTema: (doc) => "Račun " + doc + " – " + MARKA.sl,
  dok1: (doc, nomer) => "Vaše plačilo smo prejeli. Tukaj je račun <strong>" + doc + "</strong> za naročilo <strong>" + nomer + "</strong>:",
  dokButon: "Odpri račun",
  dok2: "To je bolgarski blagajniški račun, zato je v bolgarščini.",
  dok3: "Pesem pride na ta e-naslov v 24 urah, skupaj z besedilom.",

  vrTema: (nomer, cyala) => (cyala ? "Vrnili smo Vam plačilo" : "Vrnili smo Vam del plačila") + " – naročilo " + nomer + " – " + MARKA.sl,
  vr1: (nomer, cyala) => cyala
    ? "Plačilo za naročilo <strong>" + nomer + "</strong> je v celoti vrnjeno."
    : "Del plačila za naročilo <strong>" + nomer + "</strong> je vrnjen.",
  vr2: (suma, doc) => "Vrnjeni znesek: <strong>" + suma + "</strong><br>Račun: <strong>" + doc + "</strong>",
  vr3: "Denar se vrne na isto kartico, s katero ste plačali. Banka ga običajno knjiži v nekaj delovnih dneh.",
  vr4: "Če je to pomota ali želite, da poskusimo znova, preprosto odgovorite na to sporočilo.",

  demo: {
    tema: "Poslušajte refren svoje pesmi ♪",
    nadzaglavie: "Pesem po naročilu · prvo poslušanje",
    /* za: винителен падеж (tožilnik) без предлог, както при dostavka по-долу. */
    zaglavie: (za) => za ? "Pesem za " + za + " že zveni" : "Vaša pesem že zveni",
    uvod: "Začeli smo. Tukaj je refren – prisluhnite:",
    uvodStr: "Tukaj je refren – prisluhnite:",
    pripev: "Refren",
    poveche: "Pesmi so najlepše, kadar vemo več: imena, zgodbe, navade, interne šale. Odgovorite na to e-pošto z nekaj vrsticami in vpletli jih bomo v kitice.",
    cyala: "Cela pesem, s kiticami iz Vaše zgodbe, je pri Vas v 24 urah po plačilu.",
    samoPripev: "To je samo refren.",
    buton: "Zapojmo jo do konca!",
    kod: "Koda je že v povezavi, ni je treba vpisovati.",
    prikachen: "Refren je tudi v priponki tega sporočila. Če pesmi ne potrebujete več, Vam ni treba storiti ničesar.",
    lozung: "pesenta.bg · pesmi z zgodbo",
    pusni: "Predvajaj refren", spri: "Ustavi", porachka: "Naročilo", nyama: "Te strani ni več."
  },

  /* za — ВИНИТЕЛЕН падеж (tožilnik), БЕЗ предлог: предлогът „za“ е в шаблона.
     В словенския собствените имена СЕ скланят:
       мъжки имена (одушевени) получават -a: Janez → „Janeza“, Marko → „Marka“, Luka → „Luko“,
         Jože → „Jožeta“, Tone → „Toneta“, Franci → „Francija“;
       женски имена на -a получават -o: Maja → „Majo“, Ana → „Ano“; женски на съгласна не се менят (Ines → „Ines“).
     Съществителните също: oče → „očeta“, ati → „atija“, mama → „mamo“, mož → „moža“, žena → „ženo“,
       babica → „babico“, dedek → „dedka“; притежателното се съгласува: „mojega moža“, „našo mamo“.
     Пример: za = „očeta Janeza“ → „Pesem za očeta Janeza je pripravljena“ (НЕ „za oče Janez“).
     Две имена: „Ano in Marka“ → при temaMn / gotoviMn: „Pesmi za Ano in Marka so pripravljene“. */
  dostavka: {
    tema: (za, zag) => "Pesem za " + za + " je pripravljena – »" + zag + "«",
    temaMn: (za) => "Pesmi za " + za + " so pripravljene",
    gotova: (za, zag) => "Pesem za " + za + " je pripravljena. Naslov ji je " + zag + ".",
    gotoviMn: (za) => "Pesmi za " + za + " so pripravljene.",
    prikacheno: "MP3 je v priponki tega sporočila. Pesem ima tudi svojo stran: s sliko, besedilom in gumbom za prenos.",
    prikachenoMn: "Datoteke MP3 so v priponki tega sporočila. Vsaka pesem ima tudi svojo stran: s sliko, besedilom in gumbom za prenos.",
    buton: "Poslušajte pesem", butonMn: (zag) => "Poslušajte »" + zag + "«",
    savet1: "Nasvet, preden pesem predvajate.", savet2: "Poiščite miren trenutek na samem. Vnaprej ne razlagajte ničesar.",
    savet3: "Podajte telefon in recite samo:", savet4: "»Samo poslušaj.«",
    korekciya: "Če je kakšna beseda ali naglas zapet narobe, nam odgovorite in napišite, katera beseda je to. En popravek je brezplačen.",
    tp: "In še majhna prošnja, če Vam ustreza: napišite oceno na portalu Trustpilot. Vzame eno minuto, drugim pa pomaga, da nas najdejo.",
    tpButon: "Ocena na portalu", kav: ["»", "«"], alt: (zag) => "»" + zag + "«"
  },

  stranica: {
    lang: "sl", locale: "sl_SI", marka: MARKA.sl,
    /* za: винителен падеж без предлог („Za Janeza“, „Za mamo“). ot: именителен, затова „S ljubeznijo, X“
       (след „od“ името би трябвало да е в родителен: „od Marka“). */
    za: (za) => "Za " + za, ot: (ot) => "S ljubeznijo, " + ot,
    opisanie: "Pesem za darilo. Poslušajte jo, preberite besedilo in jo prenesite.",
    pusni: (zag) => "Predvajaj »" + zag + "«", svali: "Prenesi", znak: "Pesem po naročilu · pesenta.bg", znakAria: MARKA.sl + " – pesem po naročilu", uslt: "slv"
  }
};
