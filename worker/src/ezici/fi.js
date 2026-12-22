/* Фински (21.12.2026): какво пише сайтът на клиент от /fi/. Същите ключове като T.ru в ../ezici.js,
   плюс kasaTekst и imena. Чисти данни и функции, без мрежа.

   Обръщението е на „te“ (учтива форма, с малка буква). Финският няма звателен падеж: при поздрав
   името е в именителен („Hei Pekka!“), затова zdravey ползва името така, както го дава формата.
   Но „за кого“ се скланя с редуване на съгласните (Pekka → Pekalle, Matti → Matille, äiti → äidille)
   и не се познава от именителния без грешки — затова „za“ идва вече склонено от автомата
   (виж над dostavka). Кавичките са финските ”…” (един и същ знак отпред и отзад). */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["фински", "suomi", "suomeksi", "suomen kieli"],
  kasaTekst: "Maksatte pesenta.bg:ltä tilaamanne laulun (tilauksessa se lukee bulgariaksi: «Песен по поръчка»). Laulu tulee sähköpostiinne 24 tunnin kuluessa, tai saatte rahanne takaisin. Yksi korjaus on maksuton.",

  podatel: podatelMarka("fi"),
  podzaglavie: "Oma laulunne",
  pozdrav: "Ystävällisin terveisin", podpis: "Miro",
  zdravey: (ime) => ime ? "Hei " + ime + "!" : "Hei!",

  nap1Tema: "Laulunne odottaa vielä 🎶",
  nap1: (nomer, tel) => [
    "Tilausta <strong>" + nomer + "</strong> ei ole vielä maksettu, joten emme ole vielä aloittaneet.",
    "Tuliko maksamisessa ongelma? Jos kortti ei toiminut, sivu ei auennut tai jokin jäi epäselväksi, " +
      "vastatkaa tähän viestiin yhdellä rivillä, niin hoidamme asian. Voitte myös soittaa: " + tel + "."
  ],
  nap1Data: (d) => "Juhlapäivä on " + d + ". Jos maksatte tänään, laulu ehtii ajoissa.",
  nap2Tema: (nomer) => "Aloitammeko laulunne? – " + nomer,
  nap2: (nomer) => "Kirjoitamme viimeisen kerran tilauksesta <strong>" + nomer + "</strong>: tarinanne meillä jo on, vain maksu puuttuu.",
  nap2Pomosht: (tel) => "Jos maksamisessa tuli jotain eteen, vastatkaa tähän viestiin tai soittakaa: " + tel + ".",
  nap2Kraj: "Jos muutitte mielenne, teidän ei tarvitse tehdä mitään: emme kirjoita tästä tilauksesta enää.",
  butonPlati: "Maksan, ja laulu lähtee tekoon",
  garanciya: "Laulu on teillä 24 tunnin kuluessa maksusta – tai saatte rahanne takaisin.",

  dokTema: (doc) => "Ostokuitti " + doc + " – " + MARKA.fi,
  dok1: (doc, nomer) => "Saimme maksunne. Tässä on ostokuitti <strong>" + doc + "</strong> tilaukseen <strong>" + nomer + "</strong>:",
  dokButon: "Avaa kuitti",
  dok2: "Kuitti on bulgarialainen kassakuitti, siksi se on bulgariaksi.",
  dok3: "Laulu tulee tähän osoitteeseen 24 tunnin kuluessa, sanojen kanssa.",

  vrTema: (nomer, cyala) => (cyala ? "Palautimme maksunne" : "Palautimme osan maksustanne") + " – tilaus " + nomer + " – " + MARKA.fi,
  vr1: (nomer, cyala) => cyala
    ? "Tilauksen <strong>" + nomer + "</strong> maksu on palautettu kokonaan."
    : "Osa tilauksen <strong>" + nomer + "</strong> maksusta on palautettu.",
  vr2: (suma, doc) => "Palautettu summa: <strong>" + suma + "</strong><br>Ostokuitti: <strong>" + doc + "</strong>",
  vr3: "Rahat palautuvat samalle kortille, jolla maksoitte. Yleensä pankki hyvittää ne muutaman pankkipäivän kuluessa.",
  vr4: "Jos tämä oli vahinko tai haluatte, että yritämme uudelleen, vastatkaa tähän viestiin.",

  demo: {
    tema: "Kuunnelkaa laulunne kertosäe ♪",
    nadzaglavie: "Oma laulu · ensimmäinen kuuntelu",
    /* za: в алатив, както при dostavka („Pekalle“). */
    zaglavie: (za) => za ? "Laulu " + za + " soi jo" : "Laulunne soi jo",
    uvod: "Olemme aloittaneet. Tässä on kertosäe – kuunnelkaa:",
    uvodStr: "Tässä on kertosäe – kuunnelkaa:",
    pripev: "Kertosäe",
    poveche: "Lauluista tulee kauneimpia, kun tiedämme enemmän: nimiä, tarinoita, tapoja, yhteisiä vitsejä. Vastatkaa tähän viestiin muutamalla rivillä, niin punomme ne säkeistöihin.",
    cyala: "Koko laulu, säkeistöineen teidän tarinastanne, on teillä 24 tunnin kuluessa maksusta.",
    samoPripev: "Tämä on vasta kertosäe.",
    buton: "Lauletaan se loppuun!",
    kod: "Koodi on jo linkissä, sitä ei tarvitse kirjoittaa.",
    prikachen: "Kertosäe on myös tämän viestin liitteenä. Jos ette enää tarvitse laulua, teidän ei tarvitse tehdä mitään.",
    lozung: "pesenta.bg · lauluja, joilla on tarina",
    pusni: "Toista kertosäe", spri: "Pysäytä", porachka: "Tilaus", nyama: "Tätä sivua ei enää ole."
  },

  /* „za“ (в demo.zaglavie, dostavka.tema/temaMn/gotova/gotoviMn и stranica.za) трябва да е в
     АЛАТИВ (allatiivi, въпрос „kenelle?“ — „на кого / за кого“), БЕЗ предлог: окончание -lle
     върху слабата основа (с редуване на съгласните). Примери: Pekka → „Pekalle“, Matti → „Matille“,
     Liisa → „Liisalle“, Antti → „Antille“, Helena → „Helenalle“, äiti → „äidille“, isä → „isälle“,
     mummo → „mummolle“, vaimoni → „vaimolleni“, двама: „Pekalle ja Liisalle“.
     Излиза: „Laulu Pekalle on valmis“. Собствените имена остават с главна буква, нарицателните с малка
     („äidille“); stranica.za сама прави първата буква главна. */
  dostavka: {
    tema: (za, zag) => "Laulu " + za + " on valmis – ”" + zag + "”",
    temaMn: (za) => "Laulut " + za + " ovat valmiit",
    gotova: (za, zag) => "Laulu " + za + " on valmis. Sen nimi on " + zag + ".",
    gotoviMn: (za) => "Laulut " + za + " ovat valmiit.",
    prikacheno: "MP3 on tämän viestin liitteenä. Laululla on myös oma sivu: kuva, sanat ja latauspainike.",
    prikachenoMn: "MP3-tiedostot ovat tämän viestin liitteenä. Jokaisella laululla on myös oma sivu: kuva, sanat ja latauspainike.",
    buton: "Kuuntele laulu", butonMn: (zag) => "Kuuntele: ”" + zag + "”",
    savet1: "Yksi vinkki, ennen kuin soitatte laulun.", savet2: "Valitkaa rauhallinen hetki kahden kesken. Älkää selittäkö mitään etukäteen.",
    savet3: "Ojentakaa puhelin ja sanokaa vain:", savet4: "”Kuuntele vain.”",
    korekciya: "Jos jokin sana tai paino on laulettu väärin, vastatkaa meille ja kertokaa, mikä sana se on. Yksi korjaus on maksuton.",
    tp: "Ja pieni pyyntö, jos teille sopii: kirjoittakaa arvostelu Trustpilotiin. Siihen menee minuutti, ja se auttaa muita löytämään meidät.",
    tpButon: "Arvostelu palveluun", kav: ["”", "”"], alt: (zag) => "”" + zag + "”"
  },

  stranica: {
    lang: "fi", locale: "fi_FI", marka: MARKA.fi,
    /* za: алатив („Pekalle“, „äidille“ → „Äidille“). ot: името на подарителя в именителен; „от Х“ на
       фински иска падеж (Liisalta), затова е „Terveisin Liisa“ — върви и за няколко души („Terveisin lapset“). */
    za: (za) => String(za).charAt(0).toUpperCase() + String(za).slice(1), ot: (ot) => "Terveisin " + ot,
    opisanie: "Laulu lahjaksi. Kuunnelkaa se, lukekaa sanat ja ladatkaa se itsellenne.",
    pusni: (zag) => "Toista ”" + zag + "”", svali: "Lataa", znak: "Oma laulu · pesenta.bg", znakAria: MARKA.fi + " – oma laulu", uslt: "fin"
  }
};
