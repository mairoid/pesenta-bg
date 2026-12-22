/* Немски (20.12.2026): какво пише сайтът на клиент от /de/ (Германия, Австрия, Швейцария).
   Същите ключове като T.ru в worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни, без мрежа.
   Обръщението е на „Sie“. Немският не скланя собствените имена след „für“ и при поздрав,
   затова zdravey ползва името, както го дава формата (именителен падеж). */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["немски", "deutsch"],
  kasaTekst: "Sie bezahlen ein persönliches Lied von pesenta.bg (in der Bestellung steht es auf Bulgarisch: «Песен по поръчка»). Das Lied kommt innerhalb von 24 Stunden per E-Mail, sonst bekommen Sie Ihr Geld zurück. Eine Korrektur ist kostenlos.",

  podatel: podatelMarka("de"),
  podzaglavie: "Ihr persönliches Lied",
  /* В немско писмо след поздрава накрая няма запетая. */
  pozdrav: "Herzliche Grüße", podpis: "Miro",
  zdravey: (ime) => ime ? "Hallo " + ime + "!" : "Guten Tag!",

  nap1Tema: "Ihr Lied wartet noch 🎶",
  nap1: (nomer, tel) => [
    "Die Bestellung <strong>" + nomer + "</strong> ist noch nicht bezahlt, deshalb haben wir noch nicht angefangen.",
    "Gab es ein Problem bei der Zahlung? Wenn die Karte nicht funktioniert hat, die Seite nicht aufging oder etwas unklar war, " +
      "antworten Sie einfach mit einer Zeile auf diese E-Mail, und wir kümmern uns darum. Sie können uns auch anrufen: " + tel + "."
  ],
  nap1Data: (d) => "Die Feier ist am " + d + ". Wenn Sie heute bezahlen, kommt das Lied rechtzeitig.",
  nap2Tema: (nomer) => "Sollen wir mit Ihrem Lied anfangen? – " + nomer,
  nap2: (nomer) => "Wir schreiben Ihnen zum letzten Mal wegen der Bestellung <strong>" + nomer + "</strong>: Ihre Geschichte haben wir, es fehlt nur noch die Zahlung.",
  nap2Pomosht: (tel) => "Falls bei der Zahlung etwas dazwischenkam, antworten Sie auf diese E-Mail oder rufen Sie uns an: " + tel + ".",
  nap2Kraj: "Wenn Sie es sich anders überlegt haben, müssen Sie nichts tun: Zu dieser Bestellung schreiben wir Ihnen nicht mehr.",
  butonPlati: "Bezahlen und Lied starten",
  garanciya: "Das Lied ist innerhalb von 24 Stunden nach Zahlung bei Ihnen – oder Sie bekommen Ihr Geld zurück.",

  dokTema: (doc) => "Kaufbeleg " + doc + " – " + MARKA.de,
  dok1: (doc, nomer) => "Wir haben Ihre Zahlung erhalten. Hier ist der Kaufbeleg <strong>" + doc + "</strong> zur Bestellung <strong>" + nomer + "</strong>:",
  dokButon: "Kaufbeleg öffnen",
  dok2: "Das ist ein bulgarischer Kassenbeleg, deshalb ist er auf Bulgarisch.",
  dok3: "Das Lied kommt innerhalb von 24 Stunden an diese Adresse, zusammen mit dem Liedtext.",

  vrTema: (nomer, cyala) => (cyala ? "Wir haben Ihre Zahlung erstattet" : "Wir haben einen Teil Ihrer Zahlung erstattet") + " – Bestellung " + nomer + " – " + MARKA.de,
  vr1: (nomer, cyala) => cyala
    ? "Die Zahlung zur Bestellung <strong>" + nomer + "</strong> wurde vollständig erstattet."
    : "Ein Teil der Zahlung zur Bestellung <strong>" + nomer + "</strong> wurde erstattet.",
  vr2: (suma, doc) => "Erstatteter Betrag: <strong>" + suma + "</strong><br>Kaufbeleg: <strong>" + doc + "</strong>",
  vr3: "Das Geld geht auf dieselbe Karte zurück, mit der Sie bezahlt haben. In der Regel schreibt die Bank es innerhalb weniger Werktage gut.",
  vr4: "Falls das ein Versehen war oder wir es noch einmal versuchen sollen, antworten Sie einfach auf diese E-Mail.",

  demo: {
    tema: "Hören Sie den Refrain Ihres Liedes ♪",
    nadzaglavie: "Persönliches Lied · erstes Reinhören",
    /* za: винителен падеж без предлог, както при dostavka по-долу. */
    zaglavie: (za) => za ? "Das Lied für " + za + " klingt schon" : "Ihr Lied klingt schon",
    uvod: "Wir haben angefangen. Hier ist der Refrain – hören Sie rein:",
    uvodStr: "Hier ist der Refrain – hören Sie rein:",
    pripev: "Refrain",
    poveche: "Am schönsten werden Lieder, wenn wir mehr wissen: Namen, Erlebnisse, Gewohnheiten, Insiderwitze. Antworten Sie einfach mit ein paar Zeilen auf diese E-Mail, und wir bauen sie in die Strophen ein.",
    cyala: "Das ganze Lied, mit den Strophen aus Ihrer Geschichte, ist innerhalb von 24 Stunden nach Zahlung bei Ihnen.",
    samoPripev: "Das ist nur der Refrain.",
    buton: "Singen wir es ganz!",
    kod: "Der Code steckt schon im Link, Sie müssen ihn nicht eingeben.",
    prikachen: "Der Refrain hängt auch an dieser E-Mail. Wenn Sie das Lied nicht mehr brauchen, müssen Sie nichts tun.",
    lozung: "pesenta.bg · Lieder mit Geschichte",
    pusni: "Refrain abspielen", spri: "Anhalten", porachka: "Bestellung", nyama: "Diese Seite gibt es nicht mehr."
  },

  /* za — ВИНИТЕЛЕН падеж (Akkusativ), БЕЗ предлог: предлогът „für“ е в шаблона.
     Собствените имена остават както са в именителен: „Jürgen“, „Oma Helga“, „Anna und Paul“.
     Думи с член или притежателно местоимение се скланят: „meinen Mann“, „unseren Papa“,
     „den besten Chef“, „meine Schwester“, „die Oma“ (НЕ „mein Mann“, „unser Papa“, „der Chef“).
     Пример: za = „meinen Mann Jürgen“ → „Das Lied für meinen Mann Jürgen ist fertig“.
     При temaMn / gotoviMn е същото: „Die Lieder für Anna und Paul sind fertig“. */
  dostavka: {
    tema: (za, zag) => "Das Lied für " + za + " ist fertig – „" + zag + "“",
    temaMn: (za) => "Die Lieder für " + za + " sind fertig",
    gotova: (za, zag) => "Das Lied für " + za + " ist fertig. Es heißt " + zag + ".",
    gotoviMn: (za) => "Die Lieder für " + za + " sind fertig.",
    prikacheno: "Die MP3 hängt an dieser E-Mail. Das Lied hat auch eine eigene Seite: mit Bild, Liedtext und einem Knopf zum Herunterladen.",
    prikachenoMn: "Die MP3-Dateien hängen an dieser E-Mail. Jedes Lied hat auch eine eigene Seite: mit Bild, Liedtext und einem Knopf zum Herunterladen.",
    buton: "Lied anhören", butonMn: (zag) => "„" + zag + "“ anhören",
    savet1: "Ein Tipp, bevor Sie das Lied abspielen.", savet2: "Suchen Sie sich einen ruhigen Moment zu zweit. Erklären Sie vorher nichts.",
    savet3: "Geben Sie das Handy weiter und sagen Sie nur:", savet4: "„Hör einfach zu.“",
    korekciya: "Wenn ein Wort oder eine Betonung falsch gesungen ist, antworten Sie uns und schreiben Sie, welches Wort es ist. Eine Korrektur ist kostenlos.",
    tp: "Und eine kleine Bitte, wenn es Ihnen passt: Schreiben Sie eine Bewertung auf Trustpilot. Das dauert eine Minute und hilft anderen, uns zu finden.",
    tpButon: "Bewertung auf", kav: ["„", "“"], alt: (zag) => "„" + zag + "“"
  },

  stranica: {
    lang: "de", locale: "de_DE", marka: MARKA.de,
    /* za: винителен падеж без предлог („Für meinen Mann“, „Für Jürgen“). ot: дателен след „von“; името не се променя. */
    za: (za) => "Für " + za, ot: (ot) => "von " + ot,
    opisanie: "Ein Lied als Geschenk. Hören Sie es an, lesen Sie den Text und laden Sie es herunter.",
    pusni: (zag) => "„" + zag + "“ abspielen", svali: "Herunterladen", znak: "Persönliches Lied · pesenta.bg", znakAria: MARKA.de + " – persönliches Lied", uslt: "deu"
  }
};
