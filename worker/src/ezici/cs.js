/* Чешки (21.12.2026): какво пише сайтът на клиент от /cs/. Същите ключове като T.ru в
   worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни и функции, без мрежа.
   Обръщението е на „vy“. Чешкият има ЖИВ звателен падеж („Dobrý den, Jano!“, „Petře“, „Jardo“),
   а формата дава името в именителен („Jana“, „Petr“). Затова zdravey НЕ ползва името. */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["чешки", "čeština", "česky", "český", "cestina", "cesky"],
  kasaTekst: "Platíte za písničku na míru od pesenta.bg (v objednávce je uvedena bulharsky: «Песен по поръчка»). Písnička přijde na váš e-mail do 24 hodin, jinak vám vrátíme peníze. Jedna oprava je zdarma.",

  podatel: podatelMarka("cs"),
  podzaglavie: "Písnička na míru",
  pozdrav: "S pozdravem", podpis: "Miro",
  zdravey: (ime) => "Dobrý den!",

  nap1Tema: "Vaše písnička ještě čeká 🎶",
  nap1: (nomer, tel) => [
    "Objednávka <strong>" + nomer + "</strong> zatím není zaplacená, proto jsme ještě nezačali.",
    "Objevil se problém s platbou? Pokud karta neprošla, stránka se neotevřela nebo něco nebylo jasné, " +
      "odpovězte na tento e-mail jednou větou a dáme to do pořádku. Můžete nám i zavolat: " + tel + "."
  ],
  nap1Data: (d) => "Datum oslavy: " + d + ". Když zaplatíte dnes, písnička přijde včas.",
  nap2Tema: (nomer) => "Pustíme se do vaší písničky? – " + nomer,
  nap2: (nomer) => "O objednávce <strong>" + nomer + "</strong> vám píšeme naposledy: váš příběh máme, chybí už jen platba.",
  nap2Pomosht: (tel) => "Pokud vám při platbě něco překáželo, odpovězte na tento e-mail nebo nám zavolejte: " + tel + ".",
  nap2Kraj: "Pokud jste si to rozmysleli, nemusíte dělat nic: o této objednávce vám už nenapíšeme.",
  butonPlati: "Zaplatit a začít písničku",
  garanciya: "Písničku budete mít do 24 hodin od zaplacení – jinak vám vrátíme peníze.",

  dokTema: (doc) => "Účtenka " + doc + " – " + MARKA.cs,
  dok1: (doc, nomer) => "Platbu jsme přijali. Tady je účtenka <strong>" + doc + "</strong> k objednávce <strong>" + nomer + "</strong>:",
  dokButon: "Otevřít účtenku",
  dok2: "Je to bulharská účtenka, proto je v bulharštině.",
  dok3: "Písnička přijde na tuto adresu do 24 hodin, spolu s textem.",

  vrTema: (nomer, cyala) => (cyala ? "Vrátili jsme vám platbu" : "Vrátili jsme vám část platby") + " za objednávku " + nomer + " – " + MARKA.cs,
  vr1: (nomer, cyala) => cyala
    ? "Platbu za objednávku <strong>" + nomer + "</strong> jsme vrátili v plné výši."
    : "Část platby za objednávku <strong>" + nomer + "</strong> jsme vrátili.",
  vr2: (suma, doc) => "Vrácená částka: <strong>" + suma + "</strong><br>Účtenka: <strong>" + doc + "</strong>",
  vr3: "Peníze se vracejí na stejnou kartu, kterou jste platili. Banka je obvykle připíše během několika pracovních dnů.",
  vr4: "Pokud se to stalo omylem nebo chcete, abychom to zkusili ještě jednou, jednoduše odpovězte na tento e-mail.",

  /* za (и тук, и в dostavka, и в stranica.za): ВИНИТЕЛЕН падеж, БЕЗ предлог — предлогът „pro“
     е в шаблона. Вижте бележката над dostavka. */
  demo: {
    tema: "Poslechněte si refrén vaší písničky ♪",
    nadzaglavie: "Písnička na míru · první poslech",
    zaglavie: (za) => za ? "Písnička pro " + za + " už hraje" : "Vaše písnička už hraje",
    uvod: "Začali jsme. Tady je refrén – pusťte si ho:",
    uvodStr: "Tady je refrén – pusťte si ho:",
    pripev: "Refrén",
    poveche: "Písničky jsou nejhezčí, když víme víc: jména, příhody, zvyky, vaše vtípky. Odpovězte na tento e-mail pár řádky a my je vpleteme do slok.",
    cyala: "Celou písničku, se slokami z vašeho příběhu, budete mít do 24 hodin od zaplacení.",
    samoPripev: "Tohle je jen refrén.",
    buton: "Pojďme si ji zazpívat celou!",
    kod: "Kód je už v odkazu, nemusíte ho zadávat.",
    prikachen: "Refrén je i v příloze e-mailu. Pokud už písničku nepotřebujete, nemusíte dělat nic.",
    lozung: "pesenta.bg · písničky s příběhem",
    pusni: "Přehrát refrén", spri: "Zastavit", porachka: "Objednávka", nyama: "Tato stránka už neexistuje."
  },

  /* В какъв падеж е „za“: ВИНИТЕЛЕН (akuzativ, 4. pád), БЕЗ предлог. Предлогът „pro“ вече е в
     изречението („Písnička pro …“, „Pro …“), автоматът подава само името, склонено във винителен:
       Jana → Janu          („Písnička pro Janu je hotová“)
       Jarda → Jardu, Honza → Honzu (мъжки на -a също стават на -u)
       Petr → Petra, Pavel → Pavla, Karel → Karla, Tomáš → Tomáše, Lukáš → Lukáše
       Jiří → Jiřího, Marie → Marii, Lucie → Lucii
       máma → mámu, maminka → maminku, táta → tátu, babička → babičku, děda → dědu
       můj manžel → mého manžela, naše teta → naši tetu
       Marek a Zuzka → Marka a Zuzku
     Женски имена на съгласна (Dagmar, Ester, Carmen) не се скланят и остават както са.
     Именителният („pro Jana“, „pro Petr“) е грешка и се чува веднага. */
  dostavka: {
    tema: (za, zag) => "Písnička pro " + za + " je hotová – „" + zag + "“",
    temaMn: (za) => "Písničky pro " + za + " jsou hotové",
    gotova: (za, zag) => "Písnička pro " + za + " je hotová. Jmenuje se " + zag + ".",
    gotoviMn: (za) => "Písničky pro " + za + " jsou hotové.",
    prikacheno: "MP3 najdete v příloze e-mailu. Písnička má i vlastní stránku: s obrázkem, textem a tlačítkem ke stažení.",
    prikachenoMn: "MP3 soubory najdete v příloze e-mailu. Každá písnička má i vlastní stránku: s obrázkem, textem a tlačítkem ke stažení.",
    buton: "Poslechnout si písničku", butonMn: (zag) => "Poslechnout si „" + zag + "“",
    savet1: "Jedna rada, než písničku pustíte.", savet2: "Vyberte si klidnou chvíli, kdy budete jen vy dva. Předem nic nevysvětlujte.",
    savet3: "Podejte telefon a řekněte jen:", savet4: "„Jen poslouchej.“",
    korekciya: "Pokud některé slovo nebo jméno zazní špatně, napište nám v odpovědi, které to je. Jedna oprava je zdarma.",
    tp: "A ještě malá prosba, pokud vás to nebude obtěžovat: napište nám recenzi na Trustpilot. Zabere to minutu a pomůže to dalším lidem, aby nás našli.",
    tpButon: "Recenze na", kav: ["„", "“"], alt: (zag) => "„" + zag + "“"
  },

  stranica: {
    lang: "cs", locale: "cs_CZ", marka: MARKA.cs,
    /* za: винителен падеж без предлог („Pro Janu“, „Pro tátu“). ot: името идва в именителен,
       затова без предлог „od“ (той иска родителен: „od Petra“). */
    za: (za) => "Pro " + za, ot: (ot) => "S láskou, " + ot,
    opisanie: "Písnička jako dárek. Poslechněte si ji, přečtěte si text a stáhněte si ji.",
    pusni: (zag) => "Přehrát „" + zag + "“", svali: "Stáhnout", znak: "Písnička na míru · pesenta.bg", znakAria: MARKA.cs + " – písnička na míru", uslt: "ces"
  }
};
