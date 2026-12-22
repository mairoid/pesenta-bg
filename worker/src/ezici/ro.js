/* Румънски (21.12.2026): какво пише сайтът на клиент от /ro/ (Румъния).
   Същите ключове като T.ru в worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни, без мрежа.
   Обръщението е на учтива форма („dumneavoastră“, глаголът във 2 л. мн.ч.).
   Румънският има звателен падеж („Ioane“, „Mario“), но при поздрав именителният е напълно
   правилен и обичаен („Bună ziua, Ion!“), затова zdravey ползва името, както го дава формата. */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  /* По тези имена познаваме езика в брифа (с малки букви). */
  imena: ["румънски", "română", "romană", "romana", "limba română"],
  kasaTekst: "Plătiți un cântec personalizat de la pesenta.bg (în comandă apare în bulgară: «Песен по поръчка»). Cântecul ajunge pe e-mail în cel mult 24 de ore, altfel primiți banii înapoi. O corectură este gratuită.",

  podatel: podatelMarka("ro"),
  podzaglavie: "Cântecul dumneavoastră personalizat",
  pozdrav: "Cu drag,", podpis: "Miro",
  zdravey: (ime) => ime ? "Bună ziua, " + ime + "!" : "Bună ziua!",

  nap1Tema: "Cântecul dumneavoastră încă așteaptă 🎶",
  nap1: (nomer, tel) => [
    "Comanda <strong>" + nomer + "</strong> nu este încă plătită, de aceea nu am început.",
    "A apărut vreo problemă la plată? Dacă nu a mers cardul, nu s-a deschis pagina sau ceva nu a fost clar, " +
      "răspundeți la acest e-mail cu un singur rând și rezolvăm noi. Ne puteți și suna: " + tel + "."
  ],
  nap1Data: (d) => "Data sărbătorii: " + d + ". Dacă plătiți astăzi, cântecul ajunge la timp.",
  nap2Tema: (nomer) => "Începem cântecul dumneavoastră? – " + nomer,
  nap2: (nomer) => "Vă scriem pentru ultima dată despre comanda <strong>" + nomer + "</strong>: povestea dumneavoastră este la noi, lipsește doar plata.",
  nap2Pomosht: (tel) => "Dacă v-a încurcat ceva la plată, răspundeți la acest e-mail sau sunați-ne: " + tel + ".",
  nap2Kraj: "Dacă v-ați răzgândit, nu trebuie să faceți nimic: despre această comandă nu vă mai scriem.",
  butonPlati: "Plătesc și începeți cântecul",
  garanciya: "Cântecul ajunge la dumneavoastră în cel mult 24 de ore de la plată – sau primiți banii înapoi.",

  dokTema: (doc) => "Bonul " + doc + " – " + MARKA.ro,
  dok1: (doc, nomer) => "Am primit plata dumneavoastră. Iată bonul <strong>" + doc + "</strong> pentru comanda <strong>" + nomer + "</strong>:",
  dokButon: "Deschideți bonul",
  dok2: "Este un bon fiscal bulgăresc, de aceea este în limba bulgară.",
  dok3: "Cântecul vine în cel mult 24 de ore la această adresă, împreună cu versurile.",

  vrTema: (nomer, cyala) => (cyala ? "V-am returnat plata" : "V-am returnat o parte din plată") + " – comanda " + nomer + " – " + MARKA.ro,
  vr1: (nomer, cyala) => cyala
    ? "Plata pentru comanda <strong>" + nomer + "</strong> a fost returnată integral."
    : "O parte din plata pentru comanda <strong>" + nomer + "</strong> a fost returnată.",
  vr2: (suma, doc) => "Suma returnată: <strong>" + suma + "</strong><br>Bon: <strong>" + doc + "</strong>",
  vr3: "Banii se întorc pe același card cu care ați plătit. De obicei, banca îi trece în cont în câteva zile lucrătoare.",
  vr4: "Dacă a fost o greșeală sau vreți să mai încercăm o dată, răspundeți pur și simplu la acest e-mail.",

  demo: {
    tema: "Ascultați refrenul cântecului dumneavoastră ♪",
    nadzaglavie: "Cântec personalizat · prima ascultare",
    /* za: именителен/винителен падеж без предлог, както при dostavka по-долу. */
    zaglavie: (za) => za ? "Cântecul pentru " + za + " sună deja" : "Cântecul dumneavoastră sună deja",
    uvod: "Am început. Iată refrenul – ascultați-l:",
    uvodStr: "Iată refrenul – ascultați-l:",
    pripev: "Refren",
    poveche: "Cântecele ies cel mai frumos când știm mai multe: nume, întâmplări, obiceiuri, glume. Răspundeți la acest e-mail cu câteva rânduri și le punem în strofe.",
    cyala: "Cântecul întreg, cu strofele din povestea dumneavoastră, ajunge la dumneavoastră în cel mult 24 de ore de la plată.",
    samoPripev: "Acesta este doar refrenul.",
    buton: "Să-l cântăm tot!",
    kod: "Codul este deja în link, nu trebuie să îl introduceți.",
    prikachen: "Refrenul este atașat și la acest e-mail. Dacă nu mai aveți nevoie de cântec, nu trebuie să faceți nimic.",
    lozung: "pesenta.bg · cântece cu poveste",
    pusni: "Redați refrenul", spri: "Opriți", porachka: "Comanda", nyama: "Această pagină nu mai există."
  },

  /* za — ВИНИТЕЛЕН падеж БЕЗ предлог: предлогът „pentru“ е в шаблона. В румънския винителният
     на имената и на съществителните съвпада с именителния, затова za остава така, както го дава
     формата: „Nelu“, „bunica Maria“, „Ana și Mihai“, „soțul meu“, „mama“, „șeful nostru“.
     Важно: БЕЗ „pe“ отпред (НЕ „pe Nelu“) и БЕЗ родителен/дателен („lui Nelu“, „Mariei“, „mamei“).
     Пример: za = „soțul meu Nelu“ → „Cântecul pentru soțul meu Nelu este gata“.
     При temaMn / gotoviMn е същото: „Cântecele pentru Ana și Mihai sunt gata“. */
  dostavka: {
    tema: (za, zag) => "Cântecul pentru " + za + " este gata – „" + zag + "”",
    temaMn: (za) => "Cântecele pentru " + za + " sunt gata",
    gotova: (za, zag) => "Cântecul pentru " + za + " este gata. Se numește " + zag + ".",
    gotoviMn: (za) => "Cântecele pentru " + za + " sunt gata.",
    prikacheno: "Fișierul MP3 este atașat la acest e-mail. Cântecul are și o pagină proprie: cu imagine, versuri și un buton de descărcare.",
    prikachenoMn: "Fișierele MP3 sunt atașate la acest e-mail. Fiecare cântec are și o pagină proprie: cu imagine, versuri și un buton de descărcare.",
    buton: "Ascultați cântecul", butonMn: (zag) => "Ascultați „" + zag + "”",
    savet1: "Un sfat înainte să puneți cântecul.", savet2: "Găsiți un moment liniștit, doar dumneavoastră doi. Nu explicați nimic înainte.",
    savet3: "Întindeți telefonul și spuneți doar:", savet4: "„Ascultă.”",
    korekciya: "Dacă un cuvânt sau un accent este cântat greșit, răspundeți-ne și scrieți-ne care este cuvântul. O corectură este gratuită.",
    tp: "Și o mică rugăminte, dacă vă este la îndemână: scrieți o recenzie pe Trustpilot. Durează un minut și îi ajută pe alții să ne găsească.",
    tpButon: "Recenzie pe", kav: ["„", "”"], alt: (zag) => "„" + zag + "”"
  },

  stranica: {
    lang: "ro", locale: "ro_RO", marka: MARKA.ro,
    /* za: именителен/винителен без предлог („Pentru Nelu“, „Pentru soțul meu“).
       ot: също без промяна след „de la“ („de la Ana“, „de la copiii tăi“). */
    za: (za) => "Pentru " + za, ot: (ot) => "de la " + ot,
    opisanie: "Un cântec în dar. Ascultați-l, citiți versurile și descărcați-l.",
    pusni: (zag) => "Redați „" + zag + "”", svali: "Descărcați", znak: "Cântec personalizat · pesenta.bg", znakAria: MARKA.ro + " – cântec personalizat", uslt: "ron"
  }
};
