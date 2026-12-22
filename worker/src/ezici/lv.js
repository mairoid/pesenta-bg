/* Латвийски (20.12.2026): какво пише сайтът на клиент от /lv/. Същите ключове като T.ru в ../ezici.js.
   Чисти данни и функции, без мрежа и без import. Обръщението е на „Jūs“ (в писмата с главна буква). */

import { MARKA, podatelMarka } from "../marka.js";
export default {
  /* По какво познаваме езика в брифа (с малки букви). */
  imena: ["латвийски", "latviešu", "latviski"],
  kasaTekst: "Jūs apmaksājat pesenta.bg dziesmu pēc pasūtījuma (pasūtījumā tā norādīta bulgāriski: «Песен по поръчка»). Dziesma atnāks uz Jūsu e-pastu 24 stundu laikā, vai arī atmaksāsim naudu. Viens labojums bez maksas.",

  podatel: podatelMarka("lv"),
  podzaglavie: "Dziesma pēc pasūtījuma",
  pozdrav: "Ar cieņu,", podpis: "Miro",
  /* Без името: латвийският има звателен падеж (Jānis → Jāni, Pēteris → Pēter), който не се познава
     сигурно от именителния. */
  zdravey: () => "Labdien!",

  nap1Tema: "Jūsu dziesma vēl gaida 🎶",
  nap1: (nomer, tel) => [
    "Pasūtījums <strong>" + nomer + "</strong> vēl nav apmaksāts, tāpēc pagaidām neesam sākuši.",
    "Vai radās grūtības ar apmaksu? Ja karte netika pieņemta, lapa neatvērās vai kaut kas nebija skaidrs, " +
      "atbildiet uz šo vēstuli ar vienu rindiņu, un mēs visu sakārtosim. Varat arī piezvanīt: " + tel + "."
  ],
  nap1Data: (d) => "Svētku datums: " + d + ". Ja apmaksāsiet šodien, dziesma būs gatava laikā.",
  nap2Tema: (nomer) => "Vai sākam Jūsu dziesmu? — " + nomer,
  nap2: (nomer) => "Par pasūtījumu <strong>" + nomer + "</strong> rakstām pēdējo reizi: Jūsu stāsts ir pie mums, trūkst tikai apmaksas.",
  nap2Pomosht: (tel) => "Ja apmaksā kaut kas traucēja, atbildiet uz šo vēstuli vai piezvaniet: " + tel + ".",
  nap2Kraj: "Ja esat pārdomājuši, nekas nav jādara: par šo pasūtījumu vairs nerakstīsim.",
  butonPlati: "Apmaksāt un sākt dziesmu",
  garanciya: "Dziesma būs pie Jums 24 stundu laikā pēc apmaksas — vai arī atmaksāsim naudu.",

  dokTema: (doc) => "Pirkuma dokuments " + doc + " — " + MARKA.lv,
  dok1: (doc, nomer) => "Esam saņēmuši apmaksu. Šeit ir pirkuma dokuments <strong>" + doc + "</strong> pasūtījumam <strong>" + nomer + "</strong>:",
  dokButon: "Atvērt dokumentu",
  dok2: "Tas ir Bulgārijas fiskālais dokuments, tāpēc tas ir bulgāru valodā.",
  dok3: "Dziesma kopā ar tekstu atnāks uz šo adresi 24 stundu laikā.",

  vrTema: (nomer, cyala) => (cyala ? "Esam atmaksājuši naudu" : "Esam atmaksājuši daļu naudas") + " par pasūtījumu " + nomer + " — " + MARKA.lv,
  vr1: (nomer, cyala) => cyala
    ? "Maksājums par pasūtījumu <strong>" + nomer + "</strong> ir atmaksāts pilnībā."
    : "Daļa maksājuma par pasūtījumu <strong>" + nomer + "</strong> ir atmaksāta.",
  vr2: (suma, doc) => "Atmaksātā summa: <strong>" + suma + "</strong><br>Pirkuma dokuments: <strong>" + doc + "</strong>",
  vr3: "Nauda tiek atgriezta uz to pašu karti, ar kuru maksājāt. Parasti banka to ieskaita dažu darba dienu laikā.",
  vr4: "Ja tas noticis kļūdas dēļ vai vēlaties, lai mēģinām vēlreiz, vienkārši atbildiet uz šo vēstuli.",

  demo: {
    tema: "Noklausieties savas dziesmas piedziedājumu ♪",
    nadzaglavie: "Dziesma pēc pasūtījuma · pirmā noklausīšanās",
    /* za: в дателен падеж, без предлог — „Ilzei“, „Jānim“, „mammai“. */
    zaglavie: (za) => za ? "Dziesma " + za + " jau skan" : "Jūsu dziesma jau skan",
    uvod: "Esam sākuši. Lūk, piedziedājums — ieslēdziet to:",
    uvodStr: "Lūk, piedziedājums — ieslēdziet to:",
    pripev: "Piedziedājums",
    poveche: "Dziesmas izdodas visskaistākās, ja zinām vairāk: vārdus, stāstus, ieradumus, jokus. Atbildiet uz šo e-pastu ar dažām rindām, un mēs tās iepīsim pantos.",
    cyala: "Visa dziesma, ar pantiem no Jūsu stāsta, būs pie Jums 24 stundu laikā pēc apmaksas.",
    samoPripev: "Tas ir tikai piedziedājums.",
    buton: "Nodziedāsim to visu!",
    kod: "Kods jau ir saitē, tas nav jāievada.",
    prikachen: "Piedziedājums ir pievienots arī vēstulei. Ja dziesma Jums vairs nav vajadzīga, nekas nav jādara.",
    lozung: "pesenta.bg · dziesmas ar stāstu",
    pusni: "Atskaņot piedziedājumu", spri: "Apturēt", porachka: "Pasūtījums", nyama: "Šīs lapas vairs nav."
  },

  /* „za“ идва в ДАТЕЛЕН падеж (datīvs), БЕЗ предлог: „за Илзе“ = „Ilzei“, „за Янис“ = „Jānim“,
     „за мама“ = „mammai“, „за Анна и Петерис“ = „Annai un Pēterim“.
     Пример: tema("Ilzei", "Ilze, tava diena") → „Dziesma Ilzei ir gatava — „Ilze, tava diena”“.
     Същият падеж важи за demo.zaglavie(za) и stranica.za(za) („Veltīta Ilzei“). */
  dostavka: {
    tema: (za, zag) => "Dziesma " + za + " ir gatava — „" + zag + "”",
    temaMn: (za) => "Dziesmas " + za + " ir gatavas",
    gotova: (za, zag) => "Dziesma " + za + " ir gatava. Tās nosaukums ir " + zag + ".",
    gotoviMn: (za) => "Dziesmas " + za + " ir gatavas.",
    prikacheno: "MP3 ir pievienots vēstulei. Dziesmai ir arī sava lapa: ar attēlu, tekstu un lejupielādes pogu.",
    prikachenoMn: "MP3 faili ir pievienoti vēstulei. Katrai dziesmai ir sava lapa: ar attēlu, tekstu un lejupielādes pogu.",
    buton: "Noklausīties dziesmu", butonMn: (zag) => "Noklausīties „" + zag + "”",
    savet1: "Viens padoms, pirms ieslēdzat dziesmu.", savet2: "Izvēlieties klusu brīdi, kad esat divatā. Iepriekš neko nepaskaidrojiet.",
    savet3: "Iedodiet telefonu un pasakiet tikai:", savet4: "„Vienkārši paklausies.”",
    korekciya: "Ja kāds vārds vai uzsvars ir nodziedāts nepareizi, atbildiet uz šo vēstuli un uzrakstiet, kurš tieši. Viens labojums ir bez maksas.",
    tp: "Un neliels lūgums, ja Jums tas nav grūti: atstājiet atsauksmi vietnē Trustpilot. Tas aizņems minūti un palīdzēs citiem cilvēkiem mūs atrast.",
    tpButon: "Atsauksme vietnē", kav: ["„", "”"], alt: (zag) => "„" + zag + "”"
  },

  stranica: {
    lang: "lv", locale: "lv_LV", marka: MARKA.lv,
    /* za: дателен падеж („Veltīta Ilzei“). ot: именителен падеж („Dāvina Anna“), затова с глагол,
       а не с предлог „no“, който иска родителен. */
    za: (za) => "Veltīta " + za, ot: (ot) => "Dāvina " + ot,
    opisanie: "Dziesma dāvanā. Noklausieties to, izlasiet tekstu un lejupielādējiet.",
    pusni: (zag) => "Atskaņot „" + zag + "”", svali: "Lejupielādēt", znak: "Dziesma pēc pasūtījuma · pesenta.bg", znakAria: MARKA.lv + " — dziesma pēc pasūtījuma", uslt: "lav"
  }
};
