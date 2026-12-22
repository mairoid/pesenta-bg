/* Хърватски (20.12.2026): какво пише сайтът на клиент от /hr/. Същите ключове като T.ru в
   worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни и функции, без мрежа.
   Обръщението е на учтива форма („Vi“, с главна буква в писмата). */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  /* По тези имена познаваме езика в брифа (с малки букви). */
  imena: ["хърватски", "hrvatski"],
  kasaTekst: "Plaćate pjesmu po narudžbi od pesenta.bg (u narudžbi je navedena na bugarskom: «Песен по поръчка»). Pjesma stiže na Vaš e-mail u roku od 24 sata ili vraćamo novac. Jedan ispravak je besplatan.",

  podatel: podatelMarka("hr"),
  podzaglavie: "Pjesma po narudžbi",
  pozdrav: "Srdačan pozdrav,", podpis: "Miro",
  /* Без името: хърватският има звателен падеж („Ivane“, „Marko“, „Ano“), който не се познава
     сигурно от именителния. */
  zdravey: () => "Dobar dan!",

  nap1Tema: "Vaša pjesma još čeka 🎶",
  nap1: (nomer, tel) => [
    "Narudžba <strong>" + nomer + "</strong> još nije plaćena, pa zato nismo počeli.",
    "Je li bilo problema s plaćanjem? Ako kartica nije prošla, stranica se nije otvorila ili nešto nije bilo jasno, " +
      "odgovorite na ovu poruku jednim retkom i sve ćemo riješiti. Možete nas i nazvati: " + tel + "."
  ],
  nap1Data: (d) => "Datum slavlja: " + d + ". Ako platite danas, pjesma stiže na vrijeme.",
  nap2Tema: (nomer) => "Krećemo s Vašom pjesmom? — " + nomer,
  nap2: (nomer) => "Pišemo Vam posljednji put o narudžbi <strong>" + nomer + "</strong>: Vaša je priča kod nas, nedostaje samo uplata.",
  nap2Pomosht: (tel) => "Ako Vas je nešto zaustavilo pri plaćanju, odgovorite na ovu poruku ili nas nazovite: " + tel + ".",
  nap2Kraj: "Ako ste se predomislili, ne trebate učiniti ništa: o ovoj narudžbi više Vam nećemo pisati.",
  butonPlati: "Plati i krećemo s pjesmom",
  garanciya: "Pjesma će biti kod Vas u roku od 24 sata nakon plaćanja — ili vraćamo novac.",

  dokTema: (doc) => "Račun " + doc + " — " + MARKA.hr,
  dok1: (doc, nomer) => "Primili smo Vašu uplatu. Ovdje je račun <strong>" + doc + "</strong> za narudžbu <strong>" + nomer + "</strong>:",
  dokButon: "Otvori račun",
  dok2: "To je bugarski fiskalni račun, zato je na bugarskom jeziku.",
  dok3: "Pjesma stiže na ovu adresu u roku od 24 sata, zajedno sa stihovima.",

  vrTema: (nomer, cyala) => (cyala ? "Vratili smo Vam uplatu" : "Vratili smo Vam dio uplate") + " za narudžbu " + nomer + " — " + MARKA.hr,
  vr1: (nomer, cyala) => cyala
    ? "Uplata za narudžbu <strong>" + nomer + "</strong> vraćena je u cijelosti."
    : "Dio uplate za narudžbu <strong>" + nomer + "</strong> je vraćen.",
  vr2: (suma, doc) => "Iznos povrata: <strong>" + suma + "</strong><br>Račun: <strong>" + doc + "</strong>",
  vr3: "Novac se vraća na istu karticu kojom ste platili. Banka ga obično proknjiži za nekoliko radnih dana.",
  vr4: "Ako se to dogodilo greškom ili želite da pokušamo ponovno, samo odgovorite na ovu poruku.",

  demo: {
    tema: "Poslušajte refren svoje pjesme ♪",
    nadzaglavie: "Pjesma po narudžbi · prvo slušanje",
    /* za: винителен падеж, идва след предлога „za“ (виж бележката над dostavka). */
    zaglavie: (za) => za ? "Pjesma za " + za + " već svira" : "Vaša pjesma već svira",
    uvod: "Počeli smo. Evo refrena — pustite ga:",
    uvodStr: "Evo refrena — pustite ga:",
    pripev: "Refren",
    poveche: "Pjesme ispadnu najljepše kad znamo više: imena, zgode, navike, interne šale. Odgovorite na ovaj e-mail s nekoliko redaka i uplest ćemo ih u strofe.",
    cyala: "Cijela pjesma, sa strofama iz Vaše priče, bit će kod Vas u roku od 24 sata nakon plaćanja.",
    samoPripev: "Ovo je samo refren.",
    buton: "Otpjevajmo je cijelu!",
    kod: "Kod je već u poveznici, ne trebate ga upisivati.",
    prikachen: "Refren je i u privitku ove poruke. Ako Vam pjesma više ne treba, ne morate učiniti ništa.",
    lozung: "pesenta.bg · pjesme s pričom",
    pusni: "Pusti refren", spri: "Zaustavi", porachka: "Narudžba", nyama: "Ove stranice više nema."
  },

  /* ПАДЕЖ НА „za“ (подава го автоматът): ВИНИТЕЛЕН падеж (akuzativ), БЕЗ предлог — предлогът
     „za“ е вече в текста тук. Примери: Ante → „Antu“, Marko → „Marka“, Ivan → „Ivana“,
     Ana → „Anu“, Marija → „Mariju“, baka Mara → „baku Maru“, mama → „mamu“, tata → „tatu“;
     женски имена на съгласна не се менят (Ines → „Ines“). Така излиза „Pjesma za Antu je gotova“.
     Същото важи за demo.zaglavie(za) и stranica.za(za). */
  dostavka: {
    tema: (za, zag) => "Pjesma za " + za + " je gotova — „" + zag + "”",
    temaMn: (za) => "Pjesme za " + za + " su gotove",
    gotova: (za, zag) => "Pjesma za " + za + " je gotova. Zove se " + zag + ".",
    gotoviMn: (za) => "Pjesme za " + za + " su gotove.",
    prikacheno: "MP3 je u privitku ove poruke. Pjesma ima i svoju stranicu: sa slikom, stihovima i gumbom za preuzimanje.",
    prikachenoMn: "MP3 datoteke su u privitku ove poruke. Svaka pjesma ima i svoju stranicu: sa slikom, stihovima i gumbom za preuzimanje.",
    buton: "Poslušajte pjesmu", butonMn: (zag) => "Poslušajte „" + zag + "”",
    savet1: "Jedan savjet prije nego što pustite pjesmu.", savet2: "Odaberite miran trenutak, kad ste samo vas dvoje. Ništa ne objašnjavajte unaprijed.",
    savet3: "Dajte mobitel i recite samo:", savet4: "„Samo poslušaj.”",
    korekciya: "Ako je neka riječ ili naglasak otpjevan pogrešno, odgovorite nam i napišite koja je to riječ. Jedan ispravak je besplatan.",
    tp: "I jedna mala molba, ako Vam nije teško: ostavite recenziju na Trustpilotu. Traje minutu, a drugima pomaže da nas pronađu.",
    tpButon: "Recenzija na", kav: ["„", "”"], alt: (zag) => "„" + zag + "”"
  },

  stranica: {
    lang: "hr", locale: "hr_HR", marka: MARKA.hr,
    /* ot идва в именителен падеж; „od“ иска родителен („od Marka“), затова подписът е без предлог. */
    za: (za) => "Za " + za, ot: (ot) => "S ljubavlju, " + ot,
    opisanie: "Pjesma na dar. Poslušajte je, pročitajte stihove i preuzmite je.",
    pusni: (zag) => "Pusti „" + zag + "”", svali: "Preuzmi", znak: "Pjesma po narudžbi · pesenta.bg", znakAria: MARKA.hr + " — pjesma po narudžbi", uslt: "hrv"
  }
};
