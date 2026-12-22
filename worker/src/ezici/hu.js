/* Унгарски (21.12.2026): какво пише сайтът на клиент от /hu/ (Унгария).
   Същите ключове като T.ru в worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни, без мрежа.
   Обръщението е на учтива форма („Ön“). Унгарският няма звателен падеж и при поздрав името е
   в именителен („Kedves Laci!“), затова zdravey ползва името, както го дава формата.
   Унгарският няма предлози: „за някого“ се казва с наставка (-nak/-nek, според гласните на думата)
   и тя не може да се познае автоматично. Затова шаблоните са направени така, че za да остане
   в ИМЕНИТЕЛЕН падеж — виж коментара над dostavka. */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["унгарски", "magyar"],
  kasaTekst: "A pesenta.bg személyre szóló dalát fizeti ki (a rendelésben bolgárul szerepel: «Песен по поръчка»). A dal 24 órán belül megérkezik e-mailben, különben visszakapja a pénzét. Egy javítás ingyenes.",

  podatel: podatelMarka("hu"),
  podzaglavie: "Az Ön személyre szóló dala",
  /* В унгарско писмо след поздрава накрая стои двоеточие, не запетая. */
  pozdrav: "Szívélyes üdvözlettel:", podpis: "Miro",
  zdravey: (ime) => ime ? "Kedves " + ime + "!" : "Jó napot kívánunk!",

  nap1Tema: "A dala még várja Önt 🎶",
  /* Номерът е в скоби, за да не зависи членът „a/az“ от първата му буква. */
  nap1: (nomer, tel) => [
    "A rendelése (<strong>" + nomer + "</strong>) még nincs kifizetve, ezért még nem kezdtünk hozzá.",
    "Gond volt a fizetéssel? Ha a kártya nem működött, az oldal nem nyílt meg, vagy valami nem volt világos, " +
      "válaszoljon egyetlen sorban erre az e-mailre, és megoldjuk. Fel is hívhat minket: " + tel + "."
  ],
  nap1Data: (d) => "Az ünnep napja: " + d + ". Ha ma fizet, a dal időben megérkezik.",
  nap2Tema: (nomer) => "Elkezdjük a dalát? – " + nomer,
  nap2: (nomer) => "Utoljára írunk Önnek erről a rendelésről (<strong>" + nomer + "</strong>): a története megvan, már csak a fizetés hiányzik.",
  nap2Pomosht: (tel) => "Ha a fizetésnél valami közbejött, válaszoljon erre az e-mailre, vagy hívjon minket: " + tel + ".",
  nap2Kraj: "Ha meggondolta magát, nincs semmi teendője: erről a rendelésről többet nem írunk Önnek.",
  butonPlati: "Fizetek, induljon a dal",
  garanciya: "A dal a fizetéstől számított 24 órán belül Önnél lesz – vagy visszakapja a pénzét.",

  dokTema: (doc) => "Vásárlási bizonylat " + doc + " – " + MARKA.hu,
  dok1: (doc, nomer) => "Megkaptuk a befizetését. Itt a vásárlási bizonylat (<strong>" + doc + "</strong>) a rendeléséhez (<strong>" + nomer + "</strong>):",
  dokButon: "Bizonylat megnyitása",
  dok2: "Ez bolgár pénztári bizonylat, ezért bolgár nyelvű.",
  dok3: "A dal 24 órán belül erre a címre érkezik, a dalszöveggel együtt.",

  vrTema: (nomer, cyala) => (cyala ? "Visszatérítettük a befizetését" : "Visszatérítettük a befizetése egy részét") + " – rendelés: " + nomer + " – " + MARKA.hu,
  vr1: (nomer, cyala) => cyala
    ? "A rendelése (<strong>" + nomer + "</strong>) díját teljes egészében visszatérítettük."
    : "A rendelése (<strong>" + nomer + "</strong>) díjának egy részét visszatérítettük.",
  vr2: (suma, doc) => "Visszatérített összeg: <strong>" + suma + "</strong><br>Vásárlási bizonylat: <strong>" + doc + "</strong>",
  vr3: "A pénz ugyanarra a kártyára kerül vissza, amellyel fizetett. A bank általában néhány munkanapon belül írja jóvá.",
  vr4: "Ha ez tévedés volt, vagy szeretné, hogy újra megpróbáljuk, egyszerűen válaszoljon erre az e-mailre.",

  demo: {
    tema: "Hallgassa meg a dala refrénjét ♪",
    nadzaglavie: "Személyre szóló dal · első belehallgatás",
    /* za: именителен падеж, както при dostavka по-долу („Már szól Laci dala“). */
    zaglavie: (za) => za ? "Már szól " + za + " dala" : "Már szól az Ön dala",
    uvod: "Elkezdtük. Itt a refrén – hallgasson bele:",
    uvodStr: "Itt a refrén – hallgasson bele:",
    pripev: "Refrén",
    poveche: "A dalok akkor a legszebbek, ha többet tudunk: neveket, történeteket, szokásokat, közös vicceket. Válaszoljon erre az e-mailre néhány sorral, és beleszőjük a versszakokba.",
    cyala: "A teljes dal, az Ön történetéből írt versszakokkal, a fizetéstől számított 24 órán belül Önnél lesz.",
    samoPripev: "Ez csak a refrén.",
    buton: "Énekeljük végig!",
    kod: "A kód már benne van a linkben, nem kell beírnia.",
    prikachen: "A refrént csatoltuk is ehhez az e-mailhez. Ha már nincs szüksége a dalra, nincs semmi teendője.",
    lozung: "pesenta.bg · dalok, amelyek történetet mesélnek",
    pusni: "Refrén lejátszása", spri: "Megállítás", porachka: "Rendelés", nyama: "Ez az oldal már nem létezik."
  },

  /* za — ИМЕНИТЕЛЕН падеж, БЕЗ наставка и БЕЗ предлог (унгарският няма предлози).
     Шаблонът ползва притежателна конструкция: „<za> dala“ = „песента на/за <za>“; притежателят
     в унгарския остава в именителен, наставката е върху „dal“ и вече е в шаблона.
     Собствените имена се подават както са: „Laci“, „Kati néni“, „Anna és Pál“.
     Нарицателните — с определителен член и с малка буква (za стои в средата на изречението):
     „a férjem“, „a nagymamám“, „az édesanyám“, „a legjobb főnök“ (членът е „az“ пред гласна).
     НЕ се слага -nak/-nek: „Lacinak“, „a férjemnek“ са ГРЕШНИ тук.
     Пример: za = „a férjem“ → „Elkészült a férjem dala“; za = „Laci“ → „Elkészült Laci dala“.
     При temaMn / gotoviMn е същото: „Elkészültek Anna és Pál dalai“. */
  dostavka: {
    tema: (za, zag) => "Elkészült " + za + " dala – „" + zag + "”",
    temaMn: (za) => "Elkészültek " + za + " dalai",
    gotova: (za, zag) => "Elkészült " + za + " dala. A címe: " + zag + ".",
    gotoviMn: (za) => "Elkészültek " + za + " dalai.",
    prikacheno: "Az MP3-fájlt csatoltuk ehhez az e-mailhez. A dalnak saját oldala is van: képpel, dalszöveggel és letöltés gombbal.",
    prikachenoMn: "Az MP3-fájlokat csatoltuk ehhez az e-mailhez. Minden dalnak saját oldala is van: képpel, dalszöveggel és letöltés gombbal.",
    buton: "Dal meghallgatása", butonMn: (zag) => "„" + zag + "” meghallgatása",
    savet1: "Egy tanács, mielőtt lejátssza a dalt.", savet2: "Keressen egy nyugodt percet kettesben. Előre ne magyarázzon semmit.",
    savet3: "Adja át a telefont, és csak ennyit mondjon:", savet4: "„Csak hallgasd.”",
    korekciya: "Ha egy szó vagy egy hangsúly rosszul hangzik a dalban, válaszoljon nekünk, és írja meg, melyik szó az. Egy javítás ingyenes.",
    tp: "És egy apró kérés, ha belefér az idejébe: írjon értékelést a Trustpiloton. Egy perc az egész, és segít másoknak ránk találni.",
    tpButon: "Értékelés itt:", kav: ["„", "”"], alt: (zag) => "„" + zag + "”"
  },

  stranica: {
    lang: "hu", locale: "hu_HU", marka: MARKA.hu,
    /* za: именителен падеж без наставка; следлогът „számára“ („за“) е в шаблона: „Dal Laci számára“,
       „Dal a férjem számára“. ot: именителен; „Küldi:“ = „изпраща го:“, за да няма наставка -tól/-től. */
    za: (za) => "Dal " + za + " számára", ot: (ot) => "Küldi: " + ot,
    opisanie: "Egy dal ajándékba. Hallgassa meg, olvassa el a szövegét, és töltse le.",
    pusni: (zag) => "„" + zag + "” lejátszása", svali: "Letöltés", znak: "Személyre szóló dal · pesenta.bg", znakAria: MARKA.hu + " – személyre szóló dal", uslt: "hun"
  }
};
