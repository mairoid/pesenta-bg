/* Руски и гръцки (17.12.2026, решение на Мирослав): какво пише сайтът на клиент от /ru/ и /el/.
   Чисти данни и функции, без мрежа. Ползват го Worker-ът и tools/ (demo.mjs, odobrenie.mjs,
   pismo-ezik.mjs, stranica-ezik.mjs).

   ДВА различни езика:
     · на ПЕСЕНТА  — briefs.ezik („Руски“). Българин може да поръча руска песен.
     · на КЛИЕНТА  — briefs.vid: „пълна форма (RU)“, „(EL)“, „(EN)“. На него са писмата.

   Имената на хората НЕ влизат сами в изреченията: руският и гръцкият ги скланят („для Наташи“,
   „για τον Νίκο“), а формата дава само „Наташа“ и „Νίκος“. Затова автоматичните писма са без името
   на получателя, а в демото и доставката „zaKogo“ се подава вече в правилния падеж.
   Обръщението е на „вы“ / „εσείς“. */

import { MARKA, podatelMarka } from "./marka.js";
import de from "./ezici/de.js";
import lt from "./ezici/lt.js";
import et from "./ezici/et.js";
import lv from "./ezici/lv.js";
import sk from "./ezici/sk.js";
import hr from "./ezici/hr.js";
import ro from "./ezici/ro.js";
import hu from "./ezici/hu.js";
import pl from "./ezici/pl.js";
import cs from "./ezici/cs.js";
import sl from "./ezici/sl.js";
import fi from "./ezici/fi.js";
import pt from "./ezici/pt.js";
import it from "./ezici/it.js";
import es from "./ezici/es.js";
import fr from "./ezici/fr.js";
import nl from "./ezici/nl.js";
import sv from "./ezici/sv.js";
import da from "./ezici/da.js";
import tr from "./ezici/tr.js";
import uk from "./ezici/uk.js";
import ar from "./ezici/ar.js";
import zh from "./ezici/zh.js";
import ptBr from "./ezici/pt-br.js";

/* Нови езици (20.12.2026, „повече поръчки от европейски държави“): всеки е отделен файл в ezici/
   със същите ключове като T.ru плюс kasaTekst и imena. Нов език = нов файл + ред тук + ред в
   IME_NA_EZIK; страницата му е в tools/ezici/<код>.mjs. */
const NOVI = { de, lt, et, lv, sk, hr,
  /* втора вълна, 21.12.2026 */
  ro, hu, pl, cs, sl, fi, pt, it, es, fr, nl, sv, da,
  /* трета вълна, 22.12.2026: извън ЕС */
  tr, uk, ar, zh, "pt-br": ptBr };

export const IME_NA_EZIK = { bg: "български", ru: "руски", el: "гръцки", en: "английски",
  de: "немски", lt: "литовски", et: "естонски", lv: "латвийски", sk: "словашки", hr: "хърватски",
  ro: "румънски", hu: "унгарски", pl: "полски", cs: "чешки", sl: "словенски", fi: "фински", pt: "португалски", it: "италиански", es: "испански", fr: "френски", nl: "нидерландски", sv: "шведски", da: "датски",
  tr: "турски", uk: "украински", ar: "арабски", zh: "китайски", "pt-br": "португалски (Бразилия)" };
/* Езиците с пълен превод: страница, каса, писма, доставка. */
export const EZICI_PREVOD = ["ru", "el", ...Object.keys(NOVI)];

/* Език на песента: "bg" | "ru" | "el" или null — друг или смесен език. От 18.12.2026 (Мирослав:
   „да правим демото за всички езици“) null вече не спира демото; платената остава ръчна. */
export function ezikNaPesenta(ezik) {
  /* Чиповете дават „Гръцки“; руският се пише на ръка: „Друг: руски“, „руски език“. */
  const s = String(ezik || "").trim().toLowerCase().replace(/^друг\s*[:,+-]?\s*(?=\S)/, "").replace(/\s+език$/, "");
  if (!s) return "bg";
  const stari = { "български": "bg", "руски": "ru", "русский": "ru", "гръцки": "el", "ελληνικά": "el" }[s];
  if (stari) return stari;
  for (const k of Object.keys(NOVI)) if (IME_NA_EZIK[k].toLowerCase() === s || (NOVI[k].imena || []).includes(s)) return k;
  return null;
}

/* Език на клиента според формата, от която е поръчал. */
export function ezikOtVid(vid) {
  const m = /\(([A-Z]{2}(?:-[A-Z]{2})?)\)/.exec(String(vid || ""));
  const k = m ? m[1].toLowerCase() : "bg";
  return k === "en" || EZICI_PREVOD.includes(k) ? k : "bg";
}

export const imaPrevod = (e) => EZICI_PREVOD.includes(e);
/* Писмото и страницата с демото ги има и на английски. */
export const imaDemo = (e) => imaPrevod(e) || e === "en";
/* Как да се каже езикът на песента в съобщение: „руски“ или, за непознат, както го е писал клиентът. */
export const imeNaEzika = (kod, surov) => IME_NA_EZIK[kod] || ("„" + String(surov || "друг език").trim() + "“");

const T = {
  /* Английски (18.12.2026): само за писмото и страницата с демото. Напомнянията и бележката на
     английски са в index.js отпреди; доставката за английския сайт остава ръчна. */
  en: {
    podatel: "Pesenta",
    podzaglavie: "A song made for you",
    pozdrav: "Best,", podpis: "Miro",
    zdravey: (ime) => "Hi" + (ime ? " " + ime : "") + "!",
    demo: {
      tema: "Listen to the chorus of your song ♪",
      nadzaglavie: "Custom song · first listen",
      zaglavie: (za) => za ? "The song for " + za + " is already playing" : "Your song is already playing",
      uvod: "We have started. Here is the chorus — press play:",
      uvodStr: "Here is the chorus — press play:",
      pripev: "Chorus",
      poveche: "Songs turn out best when we know more: names, stories, habits, inside jokes. Reply to this email with a few lines and we’ll weave them into the verses.",
      cyala: "The full song, with the verses from your story, will be with you within 24 hours of payment.",
      samoPripev: "This is only the chorus.",
      buton: "Let's sing the whole song!",
      kod: "The code is already in the link, you don't need to type it.",
      prikachen: "The chorus is also attached to this email. If you no longer need the song, there is nothing you need to do.",
      lozung: "pesenta.bg · songs with a story",
      pusni: "Play the chorus", spri: "Stop", porachka: "Order", nyama: "This page is no longer here."
    }
  },

  ru: {
    podatel: podatelMarka("ru"),
    podzaglavie: "Песня на заказ",
    pozdrav: "С уважением,", podpis: "Миро",
    zdravey: (ime) => "Здравствуйте" + (ime ? ", " + ime : "") + "!",

    nap1Tema: "Ваша песня ещё ждёт 🎶",
    nap1: (nomer, tel) => [
      "Заказ <strong>" + nomer + "</strong> ещё не оплачен, поэтому мы пока не начали.",
      "Возникла проблема с оплатой? Если карта не прошла, страница не открылась или что-то было непонятно, " +
        "ответьте на это письмо одной строкой, и мы всё исправим. Можно и позвонить: " + tel + "."
    ],
    nap1Data: (d) => "Праздник " + d + ". Если оплатите сегодня, песня придёт вовремя.",
    nap2Tema: (nomer) => "Начинаем вашу песню? — " + nomer,
    nap2: (nomer) => "Пишем в последний раз о заказе <strong>" + nomer + "</strong>: ваша история у нас, не хватает только оплаты.",
    nap2Pomosht: (tel) => "Если что-то помешало при оплате, ответьте на это письмо или позвоните: " + tel + ".",
    nap2Kraj: "Если вы передумали, ничего делать не нужно: об этом заказе мы больше не напишем.",
    butonPlati: "Оплатить и начать песню",
    garanciya: "Песня будет у вас в течение 24 часов после оплаты — или мы вернём деньги.",

    dokTema: (doc) => "Документ о продаже " + doc + " — " + MARKA.ru,
    dok1: (doc, nomer) => "Мы получили оплату. Вот документ о продаже <strong>" + doc + "</strong> по заказу <strong>" + nomer + "</strong>:",
    dokButon: "Открыть документ",
    dok2: "Это болгарский фискальный документ, поэтому он на болгарском языке.",
    dok3: "Песня придёт на этот адрес в течение 24 часов вместе с текстом.",

    vrTema: (nomer, cyala) => (cyala ? "Мы вернули оплату" : "Мы вернули часть оплаты") + " по заказу " + nomer + " — " + MARKA.ru,
    vr1: (nomer, cyala) => cyala
      ? "Оплата по заказу <strong>" + nomer + "</strong> возвращена полностью."
      : "Часть оплаты по заказу <strong>" + nomer + "</strong> возвращена.",
    vr2: (suma, doc) => "Сумма возврата: <strong>" + suma + "</strong><br>Документ о продаже: <strong>" + doc + "</strong>",
    vr3: "Деньги возвращаются на ту же карту, с которой вы платили. Обычно банк зачисляет их за несколько рабочих дней.",
    vr4: "Если это произошло по ошибке или вы хотите, чтобы мы попробовали ещё раз, просто ответьте на это письмо.",

    demo: {
      tema: "Послушайте припев вашей песни ♪",
      nadzaglavie: "Песня на заказ · первое прослушивание",
      zaglavie: (za) => za ? "Песня для " + za + " уже звучит" : "Ваша песня уже звучит",
      uvod: "Мы начали. Вот припев — включите его:",
      uvodStr: "Вот припев — включите его:",
      pripev: "Припев",
      poveche: "Песни получаются лучше всего, когда мы знаем больше: имена, истории, привычки, семейные шутки. Ответьте на это письмо парой строк, и мы вплетём их в куплеты.",
      cyala: "Вся песня, с куплетами из вашей истории, будет у вас в течение 24 часов после оплаты.",
      samoPripev: "Это только припев.",
      buton: "Давайте споём её целиком!",
      kod: "Код уже в ссылке, вводить его не нужно.",
      prikachen: "Припев также приложен к письму. Если песня вам уже не нужна, ничего делать не надо.",
      lozung: "pesenta.bg · песни с историей",
      pusni: "Включить припев", spri: "Остановить", porachka: "Заказ", nyama: "Этой страницы больше нет."
    },

    dostavka: {
      tema: (za, zag) => "Песня для " + za + " готова — «" + zag + "»",
      temaMn: (za) => "Песни для " + za + " готовы",
      gotova: (za, zag) => "Песня для " + za + " готова. Она называется " + zag + ".",
      gotoviMn: (za) => "Песни для " + za + " готовы.",
      prikacheno: "MP3 приложен к письму. У песни есть и своя страница: с картинкой, текстом и кнопкой для скачивания.",
      prikachenoMn: "MP3-файлы приложены к письму. У каждой песни есть своя страница: с картинкой, текстом и кнопкой для скачивания.",
      buton: "Послушать песню", butonMn: (zag) => "Послушать «" + zag + "»",
      savet1: "Один совет, прежде чем включить песню.", savet2: "Выберите тихий момент, когда вы вдвоём. Ничего не объясняйте заранее.",
      savet3: "Дайте телефон и скажите только:", savet4: "«Просто послушай».",
      korekciya: "Если какое-то слово или ударение спето неправильно, напишите нам в ответ, какое именно. Одно исправление бесплатно.",
      tp: "И маленькая просьба, если вам удобно: оставьте отзыв на Trustpilot. Это займёт минуту и поможет другим людям нас найти.",
      tpButon: "Отзыв на", kav: ["«", "»"], alt: (zag) => "«" + zag + "»"
    },

    stranica: {
      lang: "ru", locale: "ru_RU", marka: MARKA.ru,
      za: (za) => "Для " + za, ot: (ot) => "от " + ot,
      opisanie: "Песня в подарок. Послушайте её, прочитайте текст и скачайте.",
      pusni: (zag) => "Включить «" + zag + "»", svali: "Скачать", znak: "Песня на заказ · pesenta.bg", znakAria: MARKA.ru + " — песня на заказ", uslt: "rus"
    }
  },

  el: {
    podatel: podatelMarka("el"),
    podzaglavie: "Τραγούδι κατά παραγγελία",
    pozdrav: "Με εκτίμηση,", podpis: "Miro",
    /* Без името: звателният падеж („Νίκο“) не се познава от „Νίκος“ без грешки. */
    zdravey: () => "Γεια σας!",

    nap1Tema: "Το τραγούδι σας ακόμα περιμένει 🎶",
    nap1: (nomer, tel) => [
      "Η παραγγελία <strong>" + nomer + "</strong> δεν έχει πληρωθεί ακόμα, γι’ αυτό δεν έχουμε ξεκινήσει.",
      "Υπήρξε πρόβλημα με την πληρωμή; Αν η κάρτα δεν πέρασε, η σελίδα δεν άνοιξε ή κάτι δεν ήταν σαφές, " +
        "απαντήστε σε αυτό το email με μία γραμμή και θα το διορθώσουμε. Μπορείτε και να μας τηλεφωνήσετε: " + tel + "."
    ],
    nap1Data: (d) => "Η γιορτή είναι στις " + d + ". Αν πληρώσετε σήμερα, το τραγούδι θα είναι έτοιμο εγκαίρως.",
    nap2Tema: (nomer) => "Να ξεκινήσουμε το τραγούδι σας; — " + nomer,
    nap2: (nomer) => "Σας γράφουμε για τελευταία φορά για την παραγγελία <strong>" + nomer + "</strong>: έχουμε την ιστορία σας και λείπει μόνο η πληρωμή.",
    nap2Pomosht: (tel) => "Αν κάτι σας σταμάτησε στην πληρωμή, απαντήστε σε αυτό το email ή τηλεφωνήστε μας: " + tel + ".",
    nap2Kraj: "Αν αλλάξατε γνώμη, δεν χρειάζεται να κάνετε τίποτα: δεν θα σας ξαναγράψουμε για αυτή την παραγγελία.",
    butonPlati: "Πληρωμή και ξεκινάμε",
    garanciya: "Το τραγούδι θα είναι στα χέρια σας μέσα σε 24 ώρες από την πληρωμή — αλλιώς σας επιστρέφουμε τα χρήματα.",

    dokTema: (doc) => "Απόδειξη πώλησης " + doc + " — " + MARKA.el,
    dok1: (doc, nomer) => "Λάβαμε την πληρωμή σας. Εδώ είναι η απόδειξη πώλησης <strong>" + doc + "</strong> για την παραγγελία <strong>" + nomer + "</strong>:",
    dokButon: "Άνοιγμα απόδειξης",
    dok2: "Είναι βουλγαρικό φορολογικό έγγραφο, γι’ αυτό είναι στα βουλγαρικά.",
    dok3: "Το τραγούδι θα έρθει σε αυτό το email μέσα σε 24 ώρες, μαζί με τους στίχους.",

    vrTema: (nomer, cyala) => (cyala ? "Σας επιστρέψαμε τα χρήματα" : "Σας επιστρέψαμε μέρος των χρημάτων") + " για την παραγγελία " + nomer + " — " + MARKA.el,
    vr1: (nomer, cyala) => cyala
      ? "Η πληρωμή για την παραγγελία <strong>" + nomer + "</strong> επιστράφηκε ολόκληρη."
      : "Μέρος της πληρωμής για την παραγγελία <strong>" + nomer + "</strong> επιστράφηκε.",
    vr2: (suma, doc) => "Ποσό επιστροφής: <strong>" + suma + "</strong><br>Απόδειξη πώλησης: <strong>" + doc + "</strong>",
    vr3: "Το ποσό επιστρέφεται στην ίδια κάρτα με την οποία πληρώσατε. Συνήθως η τράπεζα το εμφανίζει μέσα σε λίγες εργάσιμες ημέρες.",
    vr4: "Αν έγινε κατά λάθος ή θέλετε να προσπαθήσουμε ξανά, απλώς απαντήστε σε αυτό το email.",

    demo: {
      tema: "Ακούστε το ρεφρέν του τραγουδιού σας ♪",
      nadzaglavie: "Τραγούδι κατά παραγγελία · πρώτη ακρόαση",
      zaglavie: (za) => za ? "Το τραγούδι για " + za + " ήδη ακούγεται" : "Το τραγούδι σας ήδη ακούγεται",
      uvod: "Το ξεκινήσαμε. Εδώ είναι το ρεφρέν — πατήστε για να το ακούσετε:",
      uvodStr: "Εδώ είναι το ρεφρέν — πατήστε για να το ακούσετε:",
      pripev: "Ρεφρέν",
      poveche: "Τα τραγούδια βγαίνουν πιο όμορφα όταν ξέρουμε περισσότερα: ονόματα, ιστορίες, συνήθειες, αστεία. Απαντήστε σε αυτό το email με λίγες γραμμές και θα τις βάλουμε στα κουπλέ.",
      cyala: "Ολόκληρο το τραγούδι, με τα κουπλέ από την ιστορία σας, θα είναι στα χέρια σας μέσα σε 24 ώρες από την πληρωμή.",
      samoPripev: "Αυτό είναι μόνο το ρεφρέν.",
      buton: "Πάμε να το τραγουδήσουμε ολόκληρο!",
      kod: "Ο κωδικός είναι ήδη στον σύνδεσμο, δεν χρειάζεται να τον γράψετε.",
      prikachen: "Το ρεφρέν είναι και συνημμένο στο email. Αν δεν το χρειάζεστε πια, δεν χρειάζεται να κάνετε τίποτα.",
      lozung: "pesenta.bg · τραγούδια με ιστορία",
      pusni: "Αναπαραγωγή ρεφρέν", spri: "Διακοπή", porachka: "Παραγγελία", nyama: "Αυτή η σελίδα δεν υπάρχει πια."
    },

    dostavka: {
      tema: (za, zag) => "Το τραγούδι για " + za + " είναι έτοιμο — «" + zag + "»",
      temaMn: (za) => "Τα τραγούδια για " + za + " είναι έτοιμα",
      gotova: (za, zag) => "Το τραγούδι για " + za + " είναι έτοιμο. Λέγεται " + zag + ".",
      gotoviMn: (za) => "Τα τραγούδια για " + za + " είναι έτοιμα.",
      prikacheno: "Το MP3 είναι συνημμένο στο email. Το τραγούδι έχει και δική του σελίδα, με την εικόνα, τους στίχους και κουμπί για λήψη.",
      prikachenoMn: "Τα MP3 είναι συνημμένα στο email. Κάθε τραγούδι έχει και δική του σελίδα, με την εικόνα, τους στίχους και κουμπί για λήψη.",
      buton: "Ακούστε το τραγούδι", butonMn: (zag) => "Ακούστε «" + zag + "»",
      savet1: "Μια συμβουλή πριν βάλετε το τραγούδι.", savet2: "Διαλέξτε μια ήσυχη στιγμή, μόνο οι δυο σας. Μην εξηγήσετε τίποτα από πριν.",
      savet3: "Δώστε το κινητό και πείτε μόνο:", savet4: "«Απλώς άκου».",
      korekciya: "Αν κάποια λέξη ή κάποιος τόνος δεν ακούγεται σωστά, απαντήστε μας και πείτε μας ποια λέξη είναι. Μία διόρθωση είναι δωρεάν.",
      tp: "Και μια μικρή παράκληση, αν σας είναι εύκολο: γράψτε μια κριτική στο Trustpilot. Παίρνει ένα λεπτό και βοηθά άλλους ανθρώπους να μας βρουν.",
      tpButon: "Κριτική στο", kav: ["«", "»"], alt: (zag) => "«" + zag + "»"
    },

    stranica: {
      lang: "el", locale: "el_GR", marka: MARKA.el,
      za: (za) => "Για " + za, ot: (ot) => "από " + ot,
      opisanie: "Ένα τραγούδι για δώρο. Ακούστε το, διαβάστε τους στίχους και κατεβάστε το.",
      pusni: (zag) => "Αναπαραγωγή «" + zag + "»", svali: "Λήψη", znak: "Τραγούδι κατά παραγγελία · pesenta.bg", znakAria: MARKA.el + " — τραγούδι κατά παραγγελία", uslt: "gre"
    }
  }
};

Object.assign(T, NOVI);

/* Какво чете клиентът до бутона „Плати“ в Stripe (руският и гръцкият текст са в kasa.js). */
export const kasaTekstNa = (e) => (NOVI[e] && NOVI[e].kasaTekst) || "";

export function tekstoveDemo(e) {
  if (!imaDemo(e)) throw new Error("няма текст за демо на език " + e);
  return T[e];
}
export const podatelNa = (e) => (imaDemo(e) ? T[e].podatel : "");

export function tekstove(e) {
  if (!imaPrevod(e)) throw new Error("няма текстове за език " + e);
  return T[e];
}
