/* Полски (21.12.2026): какво пише сайтът на клиент от /pl/ (Полша).
   Същите ключове като T.ru в worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни, без мрежа.
   Обръщението е учтиво и без род: „Proszę…“ + инфинитив и „Państwo / Państwa“.
   Полският има звателен падеж („Marku!“, „Aniu!“, „Pani Anno!“), който не се познава от името,
   затова zdravey НЕ ползва името. */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["полски", "polski"],
  kasaTekst: "Płacą Państwo za piosenkę na zamówienie od pesenta.bg (w zamówieniu jej nazwa jest po bułgarsku: «Песен по поръчка»). Piosenka przyjdzie e-mailem w ciągu 24 godzin, w przeciwnym razie zwracamy pieniądze. Jedna poprawka jest bezpłatna.",

  podatel: podatelMarka("pl"),
  podzaglavie: "Państwa piosenka na zamówienie",
  /* В полско писмо след „Pozdrawiam serdecznie“ не се слага запетая, подписът е на нов ред. */
  pozdrav: "Pozdrawiam serdecznie", podpis: "Miro",
  zdravey: () => "Dzień dobry!",

  nap1Tema: "Państwa piosenka wciąż czeka 🎶",
  nap1: (nomer, tel) => [
    "Zamówienie <strong>" + nomer + "</strong> nie zostało jeszcze opłacone, dlatego nie zaczęliśmy pracy.",
    "Czy przy płatności coś poszło nie tak? Jeśli karta nie zadziałała, strona się nie otworzyła albo coś było niejasne, " +
      "wystarczy odpowiedzieć jednym zdaniem na tę wiadomość, a zajmiemy się tym. Można też do nas zadzwonić: " + tel + "."
  ],
  nap1Data: (d) => "Data uroczystości: " + d + ". Jeśli zapłacą Państwo dzisiaj, piosenka dotrze na czas.",
  nap2Tema: (nomer) => "Czy mamy zacząć Państwa piosenkę? – " + nomer,
  nap2: (nomer) => "Piszemy po raz ostatni w sprawie zamówienia <strong>" + nomer + "</strong>: Państwa historię już mamy, brakuje tylko płatności.",
  nap2Pomosht: (tel) => "Jeśli przy płatności coś przeszkodziło, proszę odpowiedzieć na tę wiadomość albo zadzwonić: " + tel + ".",
  nap2Kraj: "Jeśli zmienili Państwo zdanie, nie trzeba nic robić: w sprawie tego zamówienia nie będziemy już pisać.",
  butonPlati: "Zapłać i zacznijmy piosenkę",
  garanciya: "Piosenka będzie u Państwa w ciągu 24 godzin od zapłaty – albo zwracamy pieniądze.",

  dokTema: (doc) => "Dowód zakupu " + doc + " – " + MARKA.pl,
  dok1: (doc, nomer) => "Otrzymaliśmy Państwa płatność. Oto dowód zakupu <strong>" + doc + "</strong> do zamówienia <strong>" + nomer + "</strong>:",
  dokButon: "Otwórz dowód zakupu",
  dok2: "To bułgarski paragon fiskalny, dlatego jest po bułgarsku.",
  dok3: "Piosenka przyjdzie na ten adres w ciągu 24 godzin, razem z tekstem.",

  vrTema: (nomer, cyala) => (cyala ? "Zwróciliśmy Państwa płatność" : "Zwróciliśmy część Państwa płatności") + " – zamówienie " + nomer + " – " + MARKA.pl,
  vr1: (nomer, cyala) => cyala
    ? "Płatność za zamówienie <strong>" + nomer + "</strong> została zwrócona w całości."
    : "Część płatności za zamówienie <strong>" + nomer + "</strong> została zwrócona.",
  vr2: (suma, doc) => "Zwrócona kwota: <strong>" + suma + "</strong><br>Dowód zakupu: <strong>" + doc + "</strong>",
  vr3: "Pieniądze wrócą na tę samą kartę, którą dokonano płatności. Zwykle bank księguje je w ciągu kilku dni roboczych.",
  vr4: "Jeśli to pomyłka albo mamy spróbować jeszcze raz, wystarczy odpowiedzieć na tę wiadomość.",

  demo: {
    tema: "Proszę posłuchać refrenu swojej piosenki ♪",
    nadzaglavie: "Piosenka na zamówienie · pierwsze słuchanie",
    /* za: родителен падеж (dopełniacz) без предлог, както при dostavka по-долу. */
    zaglavie: (za) => za ? "Piosenka dla " + za + " już brzmi" : "Państwa piosenka już brzmi",
    uvod: "Zaczęliśmy. Oto refren – proszę posłuchać:",
    uvodStr: "Oto refren – proszę posłuchać:",
    pripev: "Refren",
    poveche: "Piosenki wychodzą najpiękniej, gdy wiemy więcej: imiona, historie, zwyczaje, wspólne żarty. Wystarczy odpowiedzieć na tę wiadomość kilkoma zdaniami, a wpleciemy je w zwrotki.",
    cyala: "Cała piosenka, ze zwrotkami z Państwa historii, będzie u Państwa w ciągu 24 godzin od zapłaty.",
    samoPripev: "To tylko refren.",
    buton: "Zaśpiewajmy ją całą!",
    kod: "Kod jest już w linku, nie trzeba go wpisywać.",
    prikachen: "Refren jest też w załączniku do tej wiadomości. Jeśli piosenka nie jest już potrzebna, nie trzeba nic robić.",
    lozung: "pesenta.bg · piosenki z historią",
    pusni: "Odtwórz refren", spri: "Zatrzymaj", porachka: "Zamówienie", nyama: "Ta strona już nie istnieje."
  },

  /* za — РОДИТЕЛЕН падеж (dopełniacz, „kogo? czego?“), БЕЗ предлог: предлогът „dla“ е в шаблона.
     Собствените имена се скланят: Marek → „Marka“, Anna → „Anny“, Kasia → „Kasi“,
     Zbyszek → „Zbyszka“, Jan Kowalski → „Jana Kowalskiego“; „Ania i Paweł“ → „Ani i Pawła“.
     Нарицателните също: „mojego męża“, „naszego taty“, „babci Heleny“, „najlepszego szefa“,
     „mojej siostry“ (НЕ „mój mąż“, „nasz tata“, „babcia Helena“).
     Пример: za = „mojego męża Marka“ → „Piosenka dla mojego męża Marka jest gotowa“.
     При temaMn / gotoviMn е същото: „Piosenki dla Ani i Pawła są gotowe“. */
  dostavka: {
    tema: (za, zag) => "Piosenka dla " + za + " jest gotowa – „" + zag + "”",
    temaMn: (za) => "Piosenki dla " + za + " są gotowe",
    gotova: (za, zag) => "Piosenka dla " + za + " jest gotowa. Jej tytuł to " + zag + ".",
    gotoviMn: (za) => "Piosenki dla " + za + " są gotowe.",
    prikacheno: "Plik MP3 jest w załączniku do tej wiadomości. Piosenka ma też własną stronę: z obrazkiem, tekstem i przyciskiem do pobrania.",
    prikachenoMn: "Pliki MP3 są w załączniku do tej wiadomości. Każda piosenka ma też własną stronę: z obrazkiem, tekstem i przyciskiem do pobrania.",
    buton: "Posłuchaj piosenki", butonMn: (zag) => "Posłuchaj: „" + zag + "”",
    savet1: "Jedna rada, zanim puszczą Państwo piosenkę.", savet2: "Proszę znaleźć spokojną chwilę we dwoje. Niczego wcześniej nie tłumaczyć.",
    savet3: "Proszę podać telefon i powiedzieć tylko:", savet4: "„Po prostu posłuchaj.”",
    korekciya: "Jeśli jakieś słowo albo akcent zostały zaśpiewane źle, proszę odpowiedzieć na tę wiadomość i napisać, które to słowo. Jedna poprawka jest bezpłatna.",
    tp: "I mała prośba, jeśli znajdą Państwo chwilę: proszę napisać opinię w serwisie Trustpilot. To zajmuje minutę, a innym pomaga nas znaleźć.",
    tpButon: "Opinia w serwisie", kav: ["„", "”"], alt: (zag) => "„" + zag + "”"
  },

  stranica: {
    lang: "pl", locale: "pl_PL", marka: MARKA.pl,
    /* za: родителен падеж без предлог („Dla Marka“, „Dla mojego męża“). ot: именителен, както го дава формата
       („Z miłością, Kasia“) — нарочно без „od“, защото след „od“ името трябва да се склони. */
    za: (za) => "Dla " + za, ot: (ot) => "Z miłością, " + ot,
    opisanie: "Piosenka na prezent. Można jej posłuchać, przeczytać tekst i pobrać plik.",
    pusni: (zag) => "Odtwórz: „" + zag + "”", svali: "Pobierz", znak: "Piosenka na zamówienie · pesenta.bg", znakAria: MARKA.pl + " – piosenka na zamówienie", uslt: "pol"
  }
};
