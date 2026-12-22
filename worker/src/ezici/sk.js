/* Словашки (20.12.2026): какво пише сайтът на клиент от /sk/. Същите ключове като T.ru в
   worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни и функции, без мрежа.
   Обръщението е на „vy“. Словашкият няма жив звателен падеж: при поздрав името стои в
   именителен („Dobrý deň, Jana!“), затова zdravey ползва името така, както го дава формата. */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["словашки", "slovenčina", "slovensky", "slovenský", "po slovensky"],
  kasaTekst: "Platíte za pieseň na mieru od pesenta.bg (v objednávke je uvedená po bulharsky: «Песен по поръчка»). Pieseň príde na váš e-mail do 24 hodín, inak vám vrátime peniaze. Jedna oprava zadarmo.",

  podatel: podatelMarka("sk"),
  podzaglavie: "Pieseň na mieru",
  pozdrav: "S pozdravom", podpis: "Miro",
  zdravey: (ime) => "Dobrý deň" + (ime ? ", " + ime : "") + "!",

  nap1Tema: "Vaša pieseň ešte čaká 🎶",
  nap1: (nomer, tel) => [
    "Objednávka <strong>" + nomer + "</strong> zatiaľ nie je zaplatená, preto sme ešte nezačali.",
    "Vyskytol sa problém s platbou? Ak karta neprešla, stránka sa neotvorila alebo niečo nebolo jasné, " +
      "odpovedzte na tento e-mail jednou vetou a dáme to do poriadku. Môžete nám aj zavolať: " + tel + "."
  ],
  nap1Data: (d) => "Dátum oslavy: " + d + ". Ak zaplatíte dnes, pieseň príde načas.",
  nap2Tema: (nomer) => "Pustíme sa do vašej piesne? – " + nomer,
  nap2: (nomer) => "O objednávke <strong>" + nomer + "</strong> vám píšeme naposledy: váš príbeh máme, chýba už len platba.",
  nap2Pomosht: (tel) => "Ak vám pri platbe niečo prekážalo, odpovedzte na tento e-mail alebo nám zavolajte: " + tel + ".",
  nap2Kraj: "Ak ste si to rozmysleli, nemusíte robiť nič: o tejto objednávke vám už nenapíšeme.",
  butonPlati: "Zaplatiť a začať pieseň",
  garanciya: "Pieseň budete mať do 24 hodín od zaplatenia – inak vám vrátime peniaze.",

  dokTema: (doc) => "Doklad o predaji " + doc + " – " + MARKA.sk,
  dok1: (doc, nomer) => "Platbu sme prijali. Tu je doklad o predaji <strong>" + doc + "</strong> k objednávke <strong>" + nomer + "</strong>:",
  dokButon: "Otvoriť doklad",
  dok2: "Je to bulharský fiškálny doklad, preto je v bulharčine.",
  dok3: "Pieseň príde na túto adresu do 24 hodín, spolu s textom.",

  vrTema: (nomer, cyala) => (cyala ? "Vrátili sme vám platbu" : "Vrátili sme vám časť platby") + " za objednávku " + nomer + " – " + MARKA.sk,
  vr1: (nomer, cyala) => cyala
    ? "Platbu za objednávku <strong>" + nomer + "</strong> sme vrátili v plnej výške."
    : "Časť platby za objednávku <strong>" + nomer + "</strong> sme vrátili.",
  vr2: (suma, doc) => "Vrátená suma: <strong>" + suma + "</strong><br>Doklad o predaji: <strong>" + doc + "</strong>",
  vr3: "Peniaze sa vracajú na tú istú kartu, ktorou ste platili. Banka ich zvyčajne pripíše do niekoľkých pracovných dní.",
  vr4: "Ak sa to stalo omylom alebo chcete, aby sme to skúsili ešte raz, jednoducho odpovedzte na tento e-mail.",

  /* za (и тук, и в dostavka, и в stranica.za): ВИНИТЕЛЕН падеж, БЕЗ предлог — предлогът „pre“
     е в шаблона. Вижте бележката над dostavka. */
  demo: {
    tema: "Vypočujte si refrén vašej piesne ♪",
    nadzaglavie: "Pieseň na mieru · prvé vypočutie",
    zaglavie: (za) => za ? "Pieseň pre " + za + " už hrá" : "Vaša pieseň už hrá",
    uvod: "Začali sme. Tu je refrén – pustite si ho:",
    uvodStr: "Tu je refrén – pustite si ho:",
    pripev: "Refrén",
    poveche: "Piesne sú najkrajšie, keď vieme viac: mená, príhody, zvyky, vaše vtipy. Odpovedzte na tento e-mail pár riadkami a my ich vpletieme do slôh.",
    cyala: "Celú pieseň, so slohami z vášho príbehu, budete mať do 24 hodín od zaplatenia.",
    samoPripev: "Toto je len refrén.",
    buton: "Poďme si ju zaspievať celú!",
    kod: "Kód je už v odkaze, nemusíte ho zadávať.",
    prikachen: "Refrén je aj v prílohe e-mailu. Ak už pieseň nepotrebujete, nemusíte robiť nič.",
    lozung: "pesenta.bg · piesne s príbehom",
    pusni: "Prehrať refrén", spri: "Zastaviť", porachka: "Objednávka", nyama: "Táto stránka už neexistuje."
  },

  /* В какъв падеж е „za“: ВИНИТЕЛЕН (akuzatív), БЕЗ предлог. Предлогът „pre“ вече е в изречението
     („Pieseň pre …“, „Pre …“), автоматът подава само името, склонено във винителен:
       Janka → Janku        („Pieseň pre Janku je hotová“)
       Fero → Fera, Peter → Petra, Tomáš → Tomáša
       mama → mamu, ocko → ocka, starý otec → starého otca
       Marek a Zuzka → Mareka a Zuzku
     Женски имена на -a: -a → -u (Nikoleta → Nikoletu, Mária → Máriu). Женски имена на съгласна
     (Ivett, Carmen, Dagmar) не се скланят и остават както са.
     Именителният („pre Janka“) е грешка и се чува веднага. */
  dostavka: {
    tema: (za, zag) => "Pieseň pre " + za + " je hotová – „" + zag + "“",
    temaMn: (za) => "Piesne pre " + za + " sú hotové",
    gotova: (za, zag) => "Pieseň pre " + za + " je hotová. Volá sa " + zag + ".",
    gotoviMn: (za) => "Piesne pre " + za + " sú hotové.",
    prikacheno: "MP3 nájdete v prílohe e-mailu. Pieseň má aj vlastnú stránku: s obrázkom, textom a tlačidlom na stiahnutie.",
    prikachenoMn: "MP3 súbory nájdete v prílohe e-mailu. Každá pieseň má aj vlastnú stránku: s obrázkom, textom a tlačidlom na stiahnutie.",
    buton: "Vypočuť si pieseň", butonMn: (zag) => "Vypočuť si „" + zag + "“",
    savet1: "Jedna rada, skôr než pieseň pustíte.", savet2: "Vyberte si tichú chvíľu, keď budete len vy dvaja. Vopred nič nevysvetľujte.",
    savet3: "Podajte telefón a povedzte len:", savet4: "„Len počúvaj.“",
    korekciya: "Ak niektoré slovo alebo meno zaznie nesprávne, napíšte nám v odpovedi, ktoré to je. Jedna oprava je zadarmo.",
    tp: "A ešte malá prosba, ak vám to nebude na ťarchu: napíšte nám recenziu na Trustpilot. Zaberie to minútu a pomôže to ďalším ľuďom nájsť nás.",
    tpButon: "Recenzia na", kav: ["„", "“"], alt: (zag) => "„" + zag + "“"
  },

  stranica: {
    lang: "sk", locale: "sk_SK", marka: MARKA.sk,
    /* ot: името идва в именителен, затова без предлог „od“ (той иска родителен: „od Petra“). */
    za: (za) => "Pre " + za, ot: (ot) => "S láskou, " + ot,
    opisanie: "Pieseň ako darček. Vypočujte si ju, prečítajte si text a stiahnite si ju.",
    pusni: (zag) => "Prehrať „" + zag + "“", svali: "Stiahnuť", znak: "Pieseň na mieru · pesenta.bg", znakAria: MARKA.sk + " – pieseň na mieru", uslt: "slk"
  }
};
