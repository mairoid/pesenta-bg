/* Естонски (20.12.2026): какво пише сайтът на клиент от /et/. Същите ключове като T.ru в ../ezici.js,
   плюс kasaTekst и imena. Чисти данни и функции, без мрежа.

   Обръщението е на „teie“. Естонският няма звателен падеж: при поздрав името е в именителен
   („Tere, Mati!“), затова zdravey ползва името така, както го дава формата.
   Но „за кого“ се скланя (Mati → Matile, Mart → Mardile, ema → emale) и не се познава от
   именителния без грешки — затова „za“ идва вече склонено от автомата (виж над dostavka). */

import { MARKA, podatelMarka } from "../marka.js";
export default {
  podatel: podatelMarka("et"),
  podzaglavie: "Laul tellimisel",
  pozdrav: "Lugupidamisega", podpis: "Miro",
  zdravey: (ime) => "Tere" + (ime ? ", " + ime : "") + "!",

  nap1Tema: "Teie laul ootab veel 🎶",
  nap1: (nomer, tel) => [
    "Tellimus <strong>" + nomer + "</strong> on veel maksmata, seepärast me ei ole veel alustanud.",
    "Kas maksmisel tekkis probleem? Kui kaart ei läinud läbi, leht ei avanenud või miski jäi segaseks, " +
      "vastake sellele kirjale ühe reaga ja teeme korda. Võite ka helistada: " + tel + "."
  ],
  nap1Data: (d) => "Tähtpäev on " + d + ". Kui maksate täna, jõuab laul õigeks ajaks.",
  nap2Tema: (nomer) => "Kas alustame teie lauluga? – " + nomer,
  nap2: (nomer) => "Kirjutame viimast korda tellimuse <strong>" + nomer + "</strong> asjus: teie lugu on meil olemas, puudu on ainult makse.",
  nap2Pomosht: (tel) => "Kui miski maksmisel takistas, vastake sellele kirjale või helistage: " + tel + ".",
  nap2Kraj: "Kui mõtlesite ümber, ei ole vaja midagi teha: selle tellimuse kohta me rohkem ei kirjuta.",
  butonPlati: "Maksan ja laul läheb töösse",
  garanciya: "Laul on teil käes 24 tunni jooksul pärast maksmist – või tagastame raha.",

  dokTema: (doc) => "Müügidokument " + doc + " – " + MARKA.et,
  dok1: (doc, nomer) => "Saime makse kätte. Siin on müügidokument <strong>" + doc + "</strong> tellimuse <strong>" + nomer + "</strong> kohta:",
  dokButon: "Avage dokument",
  dok2: "See on Bulgaaria fiskaaldokument, seepärast on see bulgaaria keeles.",
  dok3: "Laul saabub sellele aadressile 24 tunni jooksul koos sõnadega.",

  vrTema: (nomer, cyala) => (cyala ? "Tagastasime makse" : "Tagastasime osa maksest") + " tellimuse " + nomer + " eest – " + MARKA.et,
  vr1: (nomer, cyala) => cyala
    ? "Tellimuse <strong>" + nomer + "</strong> makse on täielikult tagastatud."
    : "Osa tellimuse <strong>" + nomer + "</strong> maksest on tagastatud.",
  vr2: (suma, doc) => "Tagastatud summa: <strong>" + suma + "</strong><br>Müügidokument: <strong>" + doc + "</strong>",
  vr3: "Raha tagastatakse samale kaardile, millega maksite. Tavaliselt kannab pank selle üle mõne tööpäeva jooksul.",
  vr4: "Kui see juhtus kogemata või soovite, et prooviksime uuesti, vastake lihtsalt sellele kirjale.",

  demo: {
    tema: "Kuulake oma laulu refrääni ♪",
    nadzaglavie: "Laul tellimisel · esimene kuulamine",
    /* za: в алатив, както при dostavka („Matile“). */
    zaglavie: (za) => za ? "Laul " + za + " juba kõlab" : "Teie laul juba kõlab",
    uvod: "Alustasime. Siin on refrään – pange see mängima:",
    uvodStr: "Siin on refrään – pange see mängima:",
    pripev: "Refrään",
    poveche: "Laulud tulevad kõige ilusamad, kui teame rohkem: nimesid, lugusid, harjumusi, omavahelisi nalju. Vastake sellele kirjale paari reaga ja me põimime need salmidesse.",
    cyala: "Terve laul koos salmidega teie loost on teil käes 24 tunni jooksul pärast maksmist.",
    samoPripev: "See on ainult refrään.",
    buton: "Laulame selle lõpuni!",
    kod: "Kood on juba lingis, seda ei ole vaja sisestada.",
    prikachen: "Refrään on ka kirjale lisatud. Kui te laulu enam ei vaja, ei ole vaja midagi teha.",
    lozung: "pesenta.bg · laulud, millel on lugu",
    pusni: "Kuulake refrääni", spri: "Peatage", porachka: "Tellimus", nyama: "Seda lehte enam ei ole."
  },

  /* „za“ (в demo.zaglavie, dostavka.tema/temaMn/gotova/gotoviMn и stranica.za) трябва да е в
     АЛАТИВ (alaleütlev kääne, въпрос „kellele?“ — „на кого / за кого“), БЕЗ предлог: окончание -le
     върху родителната основа. Примери: Mati → „Matile“, Tiiu → „Tiiule“, Mart → „Mardile“,
     Rein → „Reinule“, ema → „emale“, vanaisa → „vanaisale“, двама: „Matile ja Tiiule“.
     Излиза: „Laul Matile on valmis“. Собствените имена остават с главна буква, нарицателните с малка
     („emale“); stranica.za сама прави първата буква главна. */
  dostavka: {
    tema: (za, zag) => "Laul " + za + " on valmis – „" + zag + "“",
    temaMn: (za) => "Laulud " + za + " on valmis",
    gotova: (za, zag) => "Laul " + za + " on valmis. Selle pealkiri on " + zag + ".",
    gotoviMn: (za) => "Laulud " + za + " on valmis.",
    prikacheno: "MP3 on kirjale lisatud. Laulul on ka oma leht: pildi, sõnade ja allalaadimisnupuga.",
    prikachenoMn: "MP3-failid on kirjale lisatud. Igal laulul on oma leht: pildi, sõnade ja allalaadimisnupuga.",
    buton: "Kuulake laulu", butonMn: (zag) => "Kuulake: „" + zag + "“",
    savet1: "Üks soovitus, enne kui laulu mängima panete.", savet2: "Valige vaikne hetk, kui olete kahekesi. Ärge selgitage ette midagi.",
    savet3: "Andke telefon ja öelge ainult:", savet4: "„Lihtsalt kuula.“",
    korekciya: "Kui mõni sõna või rõhk on valesti lauldud, kirjutage meile vastuseks, milline. Üks parandus on tasuta.",
    tp: "Ja väike palve, kui teile sobib: jätke meile arvustus Trustpilotis. See võtab minuti ja aitab teistel meid leida.",
    tpButon: "Arvustus lehel", kav: ["„", "“"], alt: (zag) => "„" + zag + "“"
  },

  stranica: {
    lang: "et", locale: "et_EE", marka: MARKA.et,
    /* za: алатив („Matile“, „emale“ → „Emale“). ot: името на подарителя в именителен; „от Х“ на
       естонски иска падеж (Tiinalt), затова е „Parimate soovidega: Tiina“ — върви и за няколко души. */
    za: (za) => String(za).charAt(0).toUpperCase() + String(za).slice(1), ot: (ot) => "Parimate soovidega: " + ot,
    opisanie: "Laul kingituseks. Kuulake seda, lugege sõnu ja laadige alla.",
    pusni: (zag) => "Kuulake: „" + zag + "“", svali: "Laadige alla", znak: "Laul tellimisel · pesenta.bg", znakAria: MARKA.et + " – laul tellimisel", uslt: "est"
  },

  kasaTekst: "Maksate laulu eest, mille tellisite pesenta.bg-lt (tellimuses on see kirjas bulgaaria keeles: «Песен по поръчка»). Laul saabub teie e-posti 24 tunni jooksul või tagastame raha. Üks parandus on tasuta.",
  imena: ["естонски", "eesti", "eesti keel"]
};
