/* Литовски (lt): какво пише сайтът на клиент от /lt/. Същите ключове като T.ru в worker/src/ezici.js,
   плюс kasaTekst (за Stripe) и imena (по какво познаваме езика в брифа).
   Чисти данни и функции, без import и без мрежа. Обръщението е на учтивото „Jūs“.

   Имената: литовският има звателен падеж („Jonas“ → „Jonai“, „Eglė“ → „Egle“) и скланя имената
   („Daiva“ → „Daivai“), а формата дава само именителния. Затова zdravey НЕ ползва името. */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  podatel: podatelMarka("lt"),
  podzaglavie: "Daina pagal užsakymą",
  pozdrav: "Pagarbiai", podpis: "Miro",
  /* Без името: звателният падеж не се познава сигурно от именителния. */
  zdravey: () => "Sveiki!",

  nap1Tema: "Jūsų daina vis dar laukia 🎶",
  nap1: (nomer, tel) => [
    "Užsakymas <strong>" + nomer + "</strong> dar neapmokėtas, todėl darbo kol kas nepradėjome.",
    "Kilo sunkumų apmokant? Jei kortelė nesuveikė, puslapis neatsidarė ar kas nors buvo neaišku, " +
      "atsakykite į šį laišką viena eilute, ir viską sutvarkysime. Galite ir paskambinti: " + tel + "."
  ],
  nap1Data: (d) => "Šventė – " + d + ". Jei apmokėsite šiandien, daina bus paruošta laiku.",
  nap2Tema: (nomer) => "Ar pradedame Jūsų dainą? – " + nomer,
  nap2: (nomer) => "Paskutinį kartą rašome dėl užsakymo <strong>" + nomer + "</strong>: Jūsų istoriją turime, trūksta tik apmokėjimo.",
  nap2Pomosht: (tel) => "Jei apmokant kas nors sutrukdė, atsakykite į šį laišką arba paskambinkite: " + tel + ".",
  nap2Kraj: "Jei apsigalvojote, nieko daryti nereikia: apie šį užsakymą daugiau neberašysime.",
  butonPlati: "Apmokėti ir pradėti dainą",
  garanciya: "Dainą gausite per 24 valandas nuo apmokėjimo – arba grąžinsime pinigus.",

  dokTema: (doc) => "Pirkimo dokumentas " + doc + " – " + MARKA.lt,
  dok1: (doc, nomer) => "Gavome apmokėjimą. Štai pirkimo dokumentas <strong>" + doc + "</strong> pagal užsakymą <strong>" + nomer + "</strong>:",
  dokButon: "Atidaryti dokumentą",
  dok2: "Tai Bulgarijos fiskalinis dokumentas, todėl jis parašytas bulgarų kalba.",
  dok3: "Dainą kartu su tekstu atsiųsime šiuo adresu per 24 valandas.",

  vrTema: (nomer, cyala) => (cyala ? "Grąžinome apmokėjimą" : "Grąžinome dalį apmokėjimo") + " už užsakymą " + nomer + " – " + MARKA.lt,
  vr1: (nomer, cyala) => cyala
    ? "Apmokėjimas už užsakymą <strong>" + nomer + "</strong> grąžintas visas."
    : "Dalis apmokėjimo už užsakymą <strong>" + nomer + "</strong> grąžinta.",
  vr2: (suma, doc) => "Grąžinama suma: <strong>" + suma + "</strong><br>Pirkimo dokumentas: <strong>" + doc + "</strong>",
  vr3: "Pinigai grąžinami į tą pačią kortelę, kuria mokėjote. Paprastai bankas juos įskaito per kelias darbo dienas.",
  vr4: "Jei tai įvyko per klaidą arba norite, kad pabandytume dar kartą, tiesiog atsakykite į šį laišką.",

  /* `za` в demo.zaglavie: дателен падеж без предлог (naudininkas, „kam?“), вижте бележката над dostavka. */
  demo: {
    tema: "Paklausykite savo dainos priedainio ♪",
    nadzaglavie: "Daina pagal užsakymą · pirmasis perklausymas",
    zaglavie: (za) => za ? "Daina, skirta " + za + ", jau skamba" : "Jūsų daina jau skamba",
    uvod: "Pradėjome. Štai priedainis – paleiskite jį:",
    uvodStr: "Štai priedainis – paleiskite jį:",
    pripev: "Priedainis",
    poveche: "Dainos būna gražiausios, kai žinome daugiau: vardus, istorijas, įpročius, juokelius. Atsakykite į šį laišką keliomis eilutėmis, ir mes jas įpinsime į posmus.",
    cyala: "Visą dainą, su posmais iš Jūsų istorijos, gausite per 24 valandas nuo apmokėjimo.",
    samoPripev: "Tai tik priedainis.",
    buton: "Sudainuokime ją visą!",
    kod: "Kodas jau įrašytas nuorodoje, įvesti jo nereikia.",
    prikachen: "Priedainis taip pat pridėtas prie laiško. Jei dainos Jums nebereikia, nieko daryti nereikia.",
    lozung: "pesenta.bg · dainos su istorija",
    pusni: "Paleisti priedainį", spri: "Sustabdyti", porachka: "Užsakymas", nyama: "Šio puslapio nebėra."
  },

  /* ПАДЕЖ НА `za` (за demo.zaglavie, dostavka.tema/temaMn/gotova/gotoviMn и stranica.za):
     ДАТЕЛЕН падеж (naudininkas, въпрос „kam?“), БЕЗ предлог. Изречението е „Daina, skirta <za>, …“
     („Песен, предназначена на …“), а на страницата „Skirta <za>“.
     Примери (именителен → дателен):
       Daiva → Daivai,  Eglė → Eglei,  Jonas → Jonui,  Vytautas → Vytautui,  Tomas → Tomui,
       Andrius → Andriui,  Paulius → Pauliui,  mama → mamai,  tėtis → tėčiui,  močiutė → močiutei,
       няколко души: „Daivai ir Jonui“, „tėvams“.
     Не се подава именителен („Daiva“) и не се слага предлог („dėl“, „apie“). */
  dostavka: {
    tema: (za, zag) => "Daina, skirta " + za + ", paruošta – „" + zag + "“",
    temaMn: (za) => "Dainos, skirtos " + za + ", paruoštos",
    gotova: (za, zag) => "Daina, skirta " + za + ", jau paruošta. Ji vadinasi " + zag + ".",
    gotoviMn: (za) => "Dainos, skirtos " + za + ", jau paruoštos.",
    prikacheno: "MP3 pridėtas prie laiško. Daina turi ir savo puslapį: su paveikslėliu, tekstu ir atsisiuntimo mygtuku.",
    prikachenoMn: "MP3 failai pridėti prie laiško. Kiekviena daina turi savo puslapį: su paveikslėliu, tekstu ir atsisiuntimo mygtuku.",
    buton: "Paklausyti dainos", butonMn: (zag) => "Paklausyti „" + zag + "“",
    savet1: "Vienas patarimas prieš paleidžiant dainą.", savet2: "Pasirinkite ramią akimirką, kai būsite tik dviese. Nieko iš anksto neaiškinkite.",
    savet3: "Paduokite telefoną ir pasakykite tik:", savet4: "„Tiesiog paklausyk.“",
    korekciya: "Jei kuris nors žodis ar kirtis išdainuotas neteisingai, atsakykite į šį laišką ir parašykite, kuris. Vienas pataisymas nemokamas.",
    tp: "Ir mažas prašymas, jei Jums nesunku: palikite atsiliepimą svetainėje „Trustpilot“. Tai užtruks minutę ir padės kitiems žmonėms mus rasti.",
    tpButon: "Atsiliepimas svetainėje", kav: ["„", "“"], alt: (zag) => "„" + zag + "“"
  },

  /* stranica.za: `za` в дателен падеж (вж. горе). stranica.ot: `ot` в РОДИТЕЛЕН падеж (kilmininkas)
     след предлога „nuo“: Tomas → „nuo Tomo“, Rūta → „nuo Rūtos“, vaikai → „nuo vaikų“. */
  stranica: {
    lang: "lt", locale: "lt_LT", marka: MARKA.lt,
    za: (za) => "Skirta " + za, ot: (ot) => "nuo " + ot,
    opisanie: "Daina dovanų. Paklausykite jos, perskaitykite tekstą ir atsisiųskite.",
    pusni: (zag) => "Paleisti „" + zag + "“", svali: "Atsisiųsti", znak: "Daina pagal užsakymą · pesenta.bg", znakAria: MARKA.lt + " – daina pagal užsakymą", uslt: "lit"
  },

  kasaTekst: "Jūs apmokate dainą pagal užsakymą iš pesenta.bg (užsakyme ji įrašyta bulgariškai: «Песен по поръчка»). Dainą gausite el. paštu per 24 valandas, arba grąžinsime pinigus. Vienas pataisymas nemokamas.",
  imena: ["литовски", "lietuvių", "lietuviškai", "lietuvių kalba"]
};
