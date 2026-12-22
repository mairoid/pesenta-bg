#!/usr/bin/env node
// Прави /ru/ и /el/ (17.12.2026): index.html и thank-you.html за всеки език.
//   node tools/ezici-stranici.mjs
// Текстовете са ТУК, не в HTML-а: правиш промяната тук и пускаш пак. Всяка страница предлага само
// песен на своя език (решение на Мирослав). Формата е assets/js/forma-ezik.js.
// Не се твърди, че ударенията се проверяват на слух: руските и гръцките не се проверяват от човек,
// който говори езика. Пише се, че една поправка е безплатна.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { NOVI, hreflangRedove, ezikoviVrazki, povodHreflang, POVODI, POVODI_EN } from "./ezici/spisak.mjs";
import { langKod, naglasiEzik } from "../worker/src/ezik-html.js";
import { ZAGLAVIYA } from "./ezici/zaglaviya.mjs";
import { MARKA, OT_PESENTA } from "../worker/src/marka.js";
import { FORMI, forma as formaPlochki, nachalo } from "./ezici/forma.mjs";

const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const KARTA = new Map(JSON.parse(fs.readFileSync(path.join(R, "tools/en/karta.json"), "utf8")).map((x) => [x.en, x.bg]));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const bezTagove = (s) => s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ");
const MEIL = '<a href="mailto:sales@pesenta.bg" style="color:var(--orange);text-decoration:underline;">sales@pesenta.bg</a>';
const VR = (href, t) => `<a href="${href}" target="_blank" rel="noopener" style="color:var(--orange);text-decoration:underline;">${t}</a>`;

const EZICI = {
  ru: {
    locale: "ru_RU", shrift: ["unbounded-cyrillic", "manrope-cyrillic"],
    title: "Песня на заказ в подарок на русском — 19,90 €, за 24 часа | {MARKA}",
    opis: "Персональная песня на русском по вашей истории: с именем, шутками и воспоминаниями. 19,90 €, готова за 24 часа после оплаты или вернём деньги. Отрывок припева бесплатно.",
    kamSadarjanie: "К содержанию", nachalo: "{MARKA} — главная", menu: "Меню", nav: "Основная навигация",
    navv: [["#primer", "Пример"], ["#kak", "Как это работает"], ["#cena", "Цена"], ["#vaprosi", "Вопросы"]],
    poruchay: "Заказать песню", poruchayKus: "Заказать",
    kicker: "Подарок, который поют за столом",
    h1: 'Песня на заказ <span class="grad-text">на русском</span> по вашей истории за 19,90&nbsp;€',
    lead: 'Расскажите о человеке и поводе. Мы напишем слова с именем, шутками и воспоминаниями и сделаем песню в нужном стиле. <strong class="garancia">Готова за 24 часа после оплаты — или вернём деньги.</strong>',
    probaStrong: "Послушайте припев",
    formaZag: "Расскажите о песне",
    razkaz: "Ваша история *", razkazHint: "Кто этот человек, какой повод, привычки, любимые фразы, смешные случаи. Чем больше деталей, тем точнее песня.",
    razkazPh: "Например: маме Наташе 50. Солит двадцать банок огурцов, за рулём поёт громче радио и спорит с навигатором…",
    za: "Для кого песня", zaHint: "Имя так, как его надо спеть", zaPh: "Наташа",
    povod: "Повод", data: "Дата праздника", dataHint: "Необязательно",
    stil: "Стиль музыки", izberi: "Выбрать…", neznam: "Выберите за меня",
    povodi: [["Рожден ден", "День рождения"], ["Юбилей", "Юбилей"], ["Сватба", "Свадьба"], ["Годишнина", "Годовщина"], ["За мама", "Для мамы"], ["За татко", "Для папы"], ["Нова година", "Новый год"], ["Друг повод", "Другой повод"]],
    stilove: [["Поп", "Поп"], ["Шансон", "Шансон"], ["Руска дискотека от 90-те (евроденс, синтезатори)", "Дискотека 90-х"], ["Балада", "Лирическая баллада"], ["Ретро / естрада", "Ретро, эстрада"], ["Рок", "Рок"], ["Рап / Хип-хоп", "Рэп"], ["Весела песен за трапеза (застолна)", "Застольная"], ["Руска народна (гармошка, баян)", "Народная, под гармонь"], ["Авторска песен с китара (бардове)", "Бардовская, под гитару"], ["Руски романс", "Романс"], ["Детска песен", "Детская песня"]],
    ime: "Ваше имя", imeHint: "Необязательно", email: "Email, на который прислать песню *",
    saglasie: `Я прочитал(а) ${VR("../en/terms.html", "условия")} и ${VR("../en/privacy.html", "политику конфиденциальности")} (на английском) и согласен(на), что мои данные используются для создания песни. Прошу начать работу сразу после оплаты и понимаю, что <strong>теряю право на отказ в течение 14 дней</strong> (ст. 16(м) Директивы 2011/83/ЕС): песня делается лично для меня.`,
    butonPlati: "К оплате · 19,90 €", butonOtkas: "Сначала послушать отрывок бесплатно",
    podButona: `Оплата на защищённой странице Stripe. Отрывок — это припев вашей песни, до 30 секунд, один на адрес; платить за него не нужно. Нужен счёт на фирму? Напишите на ${MEIL} до оплаты.`,
    otkasLichni: `Запрашивая отрывок, вы соглашаетесь, что мы используем историю и email, чтобы сделать его и написать вам о заказе (${VR("../en/privacy.html", "конфиденциальность, на английском")}).`,
    gotovoZag: "Мы получили вашу историю 🎶",
    gotovo: 'Отрывок припева пришлём на <strong id="f-gotovo-email"></strong>. Если письма нет, проверьте папку «Спам».',
    gotovo2: "Не хотите ждать отрывок? Оплатите сейчас, и целая песня будет у вас за 24 часа.",
    gotovoPravo: `Оплачивая, вы просите начать работу сразу и теряете право на отказ в течение 14 дней (${VR("../en/terms.html", "условия, на английском")}).`,
    js: { razkaz: "Напишите пару предложений: для кого песня и какой повод.", email: "Проверьте email: на него придёт песня.", saglasie: "Отметьте согласие с условиями, чтобы перейти к оплате.", mrezha: "Не получилось отправить историю. Текст сохранён в форме, попробуйте ещё раз или напишите на sales@pesenta.bg.", otvaryam: "Открываем оплату…", prashtam: "Отправляем…" },
    primerKicker: "Пример", primerH2: "Так звучит припев",
    primerP: "Наташа и её история придуманы для примера. В вашей песне будут ваши имена и ваши истории.",
    pesenIme: "Наташа, танцуем", pesenPod: "50 лет · поп с аккордеоном и гитарой", pesenVreme: "0:19", pusni: "Включить отрывок «Наташа, танцуем»",
    audio: "ru-natasha-tantsuem.mp3",
    stihoveZag: "Припев", stihove: ["Наташа, Наташа, сегодня пятьдесят!", "И дети, и внуки за столом сидят!", "Ты смейся, как раньше, до слёз, до утра,", "Наташа, Наташа, танцуем, пора!"],
    ot: "Из чего он вырос", otTekst: "«Маме Наташе 50. Приехала из Самары в Мюнхен, солит двадцать банок огурцов, за рулём поёт громче всех и спорит с навигатором. Всё откладывает на потом, хотим, чтобы этот вечер был её».",
    kakKicker: "Всё просто", kakH2: "Как это работает",
    stapki: ["<strong>Вы рассказываете.</strong> Имя, повод и несколько живых деталей в форме на этой странице.", "<strong>Мы делаем песню.</strong> Слова по вашей истории, музыка в выбранном стиле.", "<strong>Вы получаете её на email</strong> за 24 часа после оплаты: MP3, слова и личную страницу песни с обложкой."],
    cenaKicker: "Одна цена", cenaH2: "Сколько стоит песня на заказ", cenaIme: "Песня на русском", cenaPod: "окончательная цена",
    cenaSp: ["Слова по вашей истории, с именем", "Целая песня в выбранном стиле", "MP3 и текст на email за 24 часа", "Личная страница песни с обложкой", "Одна бесплатная правка"],
    cenaGar: "Не получили за 24 часа после оплаты? Вернём деньги.",
    vaprosiKicker: "Коротко и честно", vaprosiH2: "Вопросы и ответы",
    vaprosi: [
      ["Сколько стоит песня на заказ?", "19,90 € за целую песню. Это окончательная цена: слова, музыка, MP3, личная страница с обложкой и одна бесплатная правка. Подписки нет."],
      ["Как быстро будет готова песня?", "За 24 часа после оплаты, часто раньше. Если за это время песни нет, вернём деньги."],
      ["Можно послушать до оплаты?", "Да. Заполните форму и нажмите «Сначала послушать отрывок бесплатно». Мы сделаем песню и пришлём на email припев, до 30 секунд. Понравится — оплатите и получите её целиком. Один отрывок на адрес."],
      ["Песню делает искусственный интеллект?", "Музыку и голос создаёт ИИ, при написании слов он нам тоже помогает. Говорим об этом прямо. Основа — ваша история, а песня уходит к вам только после того, как её одобрит Миро, основатель pesenta.bg."],
      ["А если ударение или имя прозвучит неверно?", "Напишите нам в течение 7 дней, какое слово исправить, и мы сделаем правку бесплатно. Мы небольшая студия из Болгарии, русский для нас не родной, поэтому такие замечания нам очень помогают."],
      ["Как оплатить?", "На защищённой странице Stripe, в евро: картой или другим способом, который она предложит (например, PayPal). Сразу после оплаты на email придёт документ о продаже. Карты, выпущенные российскими банками, Stripe не принимает."],
      ["Можно вернуть деньги?", `Если песня не пришла за 24 часа после оплаты, вернём всю сумму. Когда работа уже началась с вашего согласия, право на отказ в течение 14 дней не действует, потому что песня делается лично для вас. Вместо этого есть бесплатная правка. Подробности — в ${VR("../en/terms.html", "условиях (на английском)")}.`],
      ["Что можно делать с песней?", "Дарить, включать на празднике, выкладывать в соцсети. Для рекламы и другого коммерческого использования сначала напишите нам."],
      ["Кто вы?", "{MARKA} (pesenta.bg) — маленькая студия из Велико-Тырново, Болгария. Её ведёт Миро, а работает она через фирму BAUFIZIK EOOD. Пишите на sales@pesenta.bg, можно по-русски."]
    ],
    krajH2: "У кого скоро праздник?", krajP: "Расскажите о нём. Сначала пришлём припев, а решите потом.",
    fut: "Песни на заказ. Ваша история, наша музыка.", usloviya: "Условия (англ.)", poveritelnost: "Конфиденциальность (англ.)", prava: "Все права защищены.",
    usluga: "Песня на заказ на русском языке", uslugaOpis: "Персональная песня на русском по истории клиента: слова, музыка и запись. Готова за 24 часа после оплаты, 19,90 €, одна бесплатная правка.",
    blagoTitle: "Спасибо — {MARKA}", blagoOpis: "Ваш заказ получен.", blagoH: "Заказ получен! 🎶", blagoP: "Спасибо! Песня придёт на ваш email за 24 часа после оплаты: MP3 и слова.",
    blagoHok: "Оплата прошла! 🎶", blagoPok: "Спасибо! Мы получили оплату и начинаем работу. Документ о продаже уже идёт на ваш email. Песня придёт в течение 24 часов: MP3 и слова.",
    dokCh: "Оформляем документ о продаже…", dokB: "Открыть документ о продаже", dokH: "Это болгарский фискальный документ, поэтому он на болгарском языке.", dokK: `Документ придёт на ваш email. Если его нет, напишите на ${MEIL}.`, nazad: "← На главную",
    pishi: "Написать нам"
  },
  el: {
    locale: "el_GR", shrift: [],
    title: "Τραγούδι κατά παραγγελία για δώρο στα ελληνικά — 19,90 €, σε 24 ώρες | {MARKA}",
    opis: "Προσωπικό τραγούδι στα ελληνικά από τη δική σας ιστορία, με το όνομα και τα αστεία σας. 19,90 €, έτοιμο σε 24 ώρες από την πληρωμή ή επιστροφή χρημάτων. Δωρεάν απόσπασμα.",
    kamSadarjanie: "Στο περιεχόμενο", nachalo: "{MARKA} — αρχική", menu: "Μενού", nav: "Κύρια πλοήγηση",
    navv: [["#primer", "Παράδειγμα"], ["#kak", "Πώς γίνεται"], ["#cena", "Τιμή"], ["#vaprosi", "Ερωτήσεις"]],
    poruchay: "Παραγγείλτε τραγούδι", poruchayKus: "Παραγγελία",
    kicker: "Το δώρο που τραγουδάει όλη η παρέα",
    h1: 'Τραγούδι κατά παραγγελία <span class="grad-text">στα ελληνικά</span> από τη δική σας ιστορία, 19,90&nbsp;€',
    lead: 'Πείτε μας για τον άνθρωπο και την περίσταση. Γράφουμε τους στίχους με το όνομα, τα αστεία και τις αναμνήσεις σας και φτιάχνουμε το τραγούδι στο στιλ που θέλετε. <strong class="garancia">Έτοιμο σε 24 ώρες από την πληρωμή — ή επιστροφή χρημάτων.</strong>',
    probaStrong: "Ακούστε το ρεφρέν",
    formaZag: "Πείτε μας για το τραγούδι",
    razkaz: "Η ιστορία σας *", razkazHint: "Ποιος είναι, ποια είναι η περίσταση, συνήθειες, ατάκες, αστείες στιγμές. Όσο περισσότερες λεπτομέρειες, τόσο πιο δικό του θα είναι το τραγούδι.",
    razkazPh: "Π.χ. Ο Νίκος κλείνει τα 40. Ζει στον Βόλο, αργεί πάντα μισή ώρα και κάθε φορά που ψήνει μας καίει τα σουβλάκια…",
    za: "Για ποιον είναι", zaHint: "Το όνομα όπως θα τραγουδηθεί", zaPh: "Νίκος",
    povod: "Περίσταση", data: "Ημερομηνία", dataHint: "Προαιρετικά",
    stil: "Στιλ μουσικής", izberi: "Επιλέξτε…", neznam: "Διαλέξτε εσείς",
    povodi: [["Рожден ден", "Γενέθλια"], ["Имен ден", "Ονομαστική εορτή"], ["Сватба", "Γάμος"], ["Годишнина", "Επέτειος"], ["Кръщене", "Βάφτιση"], ["За мама", "Για τη μαμά"], ["За татко", "Για τον μπαμπά"], ["Друг повод", "Άλλη περίσταση"]],
    stilove: [["Гръцко лаико (бузуки)", "Λαϊκό με μπουζούκι"], ["Гръцко лаико-поп (съвременно, бузуки и модерен ритъм)", "Λαϊκοπόπ"], ["Поп", "Ποπ"], ["Балада", "Μπαλάντα"], ["Гръцко ентехно", "Έντεχνο"], ["Зейбекико (бузуки, бавно 9/8)", "Ζεϊμπέκικο"], ["Гръцка островна музика (нисиотика, цигулка и лауто)", "Νησιώτικο"], ["Гръцка народна музика (кларино и лауто)", "Παραδοσιακό, δημοτικό"], ["Рап / Хип-хоп", "Ραπ / Τραπ"], ["Рок", "Ροκ"], ["Акустична китара", "Με κιθάρα"], ["Детска песен", "Παιδικό τραγούδι"]],
    ime: "Το όνομά σας", imeHint: "Προαιρετικά", email: "Email για να σας στείλουμε το τραγούδι *",
    saglasie: `Διάβασα τους ${VR("../en/terms.html", "όρους")} και την ${VR("../en/privacy.html", "πολιτική απορρήτου")} (στα αγγλικά) και συμφωνώ να χρησιμοποιηθούν τα στοιχεία μου για τη δημιουργία του τραγουδιού. Ζητώ να ξεκινήσει η δουλειά αμέσως μετά την πληρωμή και γνωρίζω ότι <strong>χάνω το δικαίωμα υπαναχώρησης των 14 ημερών</strong> (άρθρο 16 στοιχείο ιγ΄ της Οδηγίας 2011/83/ΕΕ): το τραγούδι φτιάχνεται προσωπικά για μένα.`,
    butonPlati: "Στην πληρωμή · 19,90 €", butonOtkas: "Θέλω πρώτα ένα δωρεάν απόσπασμα",
    podButona: `Πληρωμή στην ασφαλή σελίδα της Stripe. Το απόσπασμα είναι το ρεφρέν του τραγουδιού σας, έως 30 δευτερόλεπτα, ένα ανά διεύθυνση· δεν πληρώνετε τίποτα γι’ αυτό. Θέλετε τιμολόγιο για εταιρεία; Γράψτε μας στο ${MEIL} πριν πληρώσετε.`,
    otkasLichni: `Ζητώντας το απόσπασμα, συμφωνείτε να χρησιμοποιήσουμε την ιστορία και το email σας για να το φτιάξουμε και να σας γράψουμε για την παραγγελία (${VR("../en/privacy.html", "απόρρητο, στα αγγλικά")}).`,
    gotovoZag: "Λάβαμε την ιστορία σας 🎶",
    gotovo: 'Θα στείλουμε το ρεφρέν στο <strong id="f-gotovo-email"></strong>. Αν δεν το βρείτε, κοιτάξτε και στα ανεπιθύμητα.',
    gotovo2: "Δεν θέλετε να περιμένετε; Πληρώστε τώρα και ολόκληρο το τραγούδι θα είναι κοντά σας σε 24 ώρες.",
    gotovoPravo: `Με την πληρωμή ζητάτε να ξεκινήσουμε αμέσως και χάνετε το δικαίωμα υπαναχώρησης των 14 ημερών (${VR("../en/terms.html", "όροι, στα αγγλικά")}).`,
    js: { razkaz: "Γράψτε μας δυο λόγια: για ποιον είναι το τραγούδι και ποια είναι η περίσταση.", email: "Ελέγξτε το email: εκεί θα έρθει το τραγούδι.", saglasie: "Σημειώστε ότι συμφωνείτε με τους όρους για να συνεχίσετε στην πληρωμή.", mrezha: "Δεν καταφέραμε να στείλουμε την ιστορία. Το κείμενο έμεινε στη φόρμα· δοκιμάστε ξανά ή γράψτε μας στο sales@pesenta.bg.", otvaryam: "Ανοίγουμε την πληρωμή…", prashtam: "Στέλνουμε…" },
    primerKicker: "Παράδειγμα", primerH2: "Έτσι ακούγεται ένα ρεφρέν",
    primerP: "Ο Νίκος και η ιστορία του είναι φανταστικοί. Στο δικό σας τραγούδι θα ακούγονται τα δικά σας ονόματα και οι δικές σας στιγμές.",
    pesenIme: "Σαράντα κεριά", pesenPod: "40ά γενέθλια · λαϊκό με μπουζούκι", pesenVreme: "0:19", pusni: "Αναπαραγωγή αποσπάσματος «Σαράντα κεριά»",
    audio: "el-saranta-keria.mp3",
    stihoveZag: "Ρεφρέν", stihove: ["Νίκο μου, Νίκο, σαράντα κεριά,", "σβήσε τα όλα με μια φυσηξιά!", "Όλη η παρέα φωνάζει μαζί:", "χρόνια πολλά σου, και πάντα γιορτή!"],
    ot: "Από πού βγήκε", otTekst: "«Ο Νίκος κλείνει τα 40. Μένει στον Βόλο, κυκλοφορεί με ένα παλιό παπάκι, λέει “σε πέντε λεπτά φτάνω” και αργεί μισή ώρα. Μας καίει πάντα τα σουβλάκια. Όταν τον χρειάστηκα, όμως, ήρθε στην ώρα του».",
    kakKicker: "Είναι απλό", kakH2: "Πώς γίνεται",
    stapki: ["<strong>Μας λέτε την ιστορία.</strong> Όνομα, περίσταση και μερικές ζωντανές λεπτομέρειες στη φόρμα αυτής της σελίδας.", "<strong>Φτιάχνουμε το τραγούδι.</strong> Στίχοι από την ιστορία σας, μουσική στο στιλ που διαλέξατε.", "<strong>Το παίρνετε με email</strong> σε 24 ώρες από την πληρωμή: MP3, στίχοι και προσωπική σελίδα του τραγουδιού με εξώφυλλο."],
    cenaKicker: "Μία τιμή", cenaH2: "Πόσο κοστίζει ένα τραγούδι κατά παραγγελία", cenaIme: "Τραγούδι στα ελληνικά", cenaPod: "τελική τιμή",
    cenaSp: ["Στίχοι από την ιστορία σας, με το όνομα", "Ολόκληρο τραγούδι στο στιλ που θέλετε", "MP3 και στίχοι με email σε 24 ώρες", "Προσωπική σελίδα τραγουδιού με εξώφυλλο", "Μία δωρεάν διόρθωση"],
    cenaGar: "Δεν ήρθε σε 24 ώρες από την πληρωμή; Σας επιστρέφουμε τα χρήματα.",
    vaprosiKicker: "Σύντομα και ειλικρινά", vaprosiH2: "Ερωτήσεις και απαντήσεις",
    vaprosi: [
      ["Πόσο κοστίζει ένα τραγούδι κατά παραγγελία;", "19,90 € για ολόκληρο το τραγούδι. Είναι η τελική τιμή: στίχοι, μουσική, MP3, προσωπική σελίδα με εξώφυλλο και μία δωρεάν διόρθωση. Δεν υπάρχει συνδρομή."],
      ["Σε πόση ώρα είναι έτοιμο;", "Σε 24 ώρες από την πληρωμή, συχνά νωρίτερα. Αν δεν έχει έρθει ως τότε, σας επιστρέφουμε τα χρήματα."],
      ["Μπορώ να ακούσω κάτι πριν πληρώσω;", "Ναι. Συμπληρώστε τη φόρμα και πατήστε «Θέλω πρώτα ένα δωρεάν απόσπασμα». Φτιάχνουμε το τραγούδι και σας στέλνουμε με email το ρεφρέν, έως 30 δευτερόλεπτα. Αν σας αρέσει, πληρώνετε και παίρνετε ολόκληρο το τραγούδι. Ένα απόσπασμα ανά διεύθυνση."],
      ["Το φτιάχνει τεχνητή νοημοσύνη;", "Τη μουσική και τη φωνή τις δημιουργεί τεχνητή νοημοσύνη, και μας βοηθά και στους στίχους. Το λέμε ανοιχτά. Η βάση είναι η δική σας ιστορία, και το τραγούδι φεύγει μόνο αφού το εγκρίνει ο Μίρο, ο ιδρυτής του pesenta.bg."],
      ["Κι αν ένα όνομα ή ένας τόνος ακουστεί λάθος;", "Γράψτε μας μέσα σε 7 ημέρες ποια λέξη να διορθώσουμε και το κάνουμε δωρεάν. Είμαστε μικρό στούντιο από τη Βουλγαρία και τα ελληνικά δεν είναι η μητρική μας γλώσσα, γι’ αυτό τέτοιες παρατηρήσεις μας βοηθούν πολύ."],
      ["Πώς πληρώνω;", "Στην ασφαλή σελίδα της Stripe, σε ευρώ: με κάρτα ή με άλλον τρόπο που θα σας προτείνει (π.χ. PayPal). Αμέσως μετά λαμβάνετε με email το παραστατικό πώλησης."],
      ["Μπορώ να πάρω πίσω τα χρήματά μου;", `Αν το τραγούδι δεν έρθει σε 24 ώρες από την πληρωμή, σας επιστρέφουμε όλο το ποσό. Όταν η δουλειά έχει ξεκινήσει με τη συγκατάθεσή σας, το δικαίωμα υπαναχώρησης των 14 ημερών δεν ισχύει, γιατί το τραγούδι φτιάχνεται προσωπικά για εσάς. Έχετε όμως δωρεάν διόρθωση. Λεπτομέρειες στους ${VR("../en/terms.html", "όρους (στα αγγλικά)")}.`],
      ["Τι μπορώ να κάνω με το τραγούδι;", "Να το χαρίσετε, να το παίξετε στη γιορτή, να το ανεβάσετε στα social. Για διαφήμιση ή άλλη εμπορική χρήση, γράψτε μας πρώτα."],
      ["Ποιοι είστε;", "{MARKA} (pesenta.bg) είναι ένα μικρό στούντιο από το Βελίκο Τάρνοβο της Βουλγαρίας. Το τρέχει ο Μίρο, μέσω της εταιρείας BAUFIZIK EOOD. Γράψτε μας στο sales@pesenta.bg, και στα ελληνικά."]
    ],
    krajH2: "Ποιος γιορτάζει σύντομα;", krajP: "Πείτε μας γι’ αυτόν. Πρώτα ακούτε το ρεφρέν, μετά αποφασίζετε.",
    fut: "Τραγούδια κατά παραγγελία. Η ιστορία σας, η μουσική μας.", usloviya: "Όροι (αγγλικά)", poveritelnost: "Απόρρητο (αγγλικά)", prava: "Με επιφύλαξη παντός δικαιώματος.",
    usluga: "Τραγούδι κατά παραγγελία στα ελληνικά", uslugaOpis: "Προσωπικό τραγούδι στα ελληνικά από την ιστορία του πελάτη: στίχοι, μουσική και ηχογράφηση. Έτοιμο σε 24 ώρες από την πληρωμή, 19,90 €, μία δωρεάν διόρθωση.",
    blagoTitle: "Ευχαριστούμε — {MARKA}", blagoOpis: "Λάβαμε την παραγγελία σας.", blagoH: "Λάβαμε την παραγγελία σας! 🎶", blagoP: "Ευχαριστούμε! Το τραγούδι θα έρθει στο email σας σε 24 ώρες από την πληρωμή: MP3 και στίχοι.",
    blagoHok: "Η πληρωμή ολοκληρώθηκε! 🎶", blagoPok: "Ευχαριστούμε! Λάβαμε την πληρωμή και ξεκινάμε. Το παραστατικό πώλησης έρχεται στο email σας. Το τραγούδι θα το έχετε μέσα σε 24 ώρες: MP3 και στίχοι.",
    dokCh: "Εκδίδουμε το παραστατικό…", dokB: "Άνοιγμα παραστατικού", dokH: "Είναι βουλγαρικό φορολογικό έγγραφο, γι’ αυτό είναι στα βουλγαρικά.", dokK: `Το παραστατικό θα έρθει στο email σας. Αν δεν έρθει, γράψτε μας στο ${MEIL}.`, nazad: "← Αρχική σελίδα",
    pishi: "Γράψτε μας"
  }
};

const IGRAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const HREFLANG_NACHALO = `  <!-- hreflang -->
  <link rel="alternate" hreflang="bg" href="https://pesenta.bg/">
  <link rel="alternate" hreflang="en" href="https://pesenta.bg/en/">
${hreflangRedove().join("\n")}
  <link rel="alternate" hreflang="x-default" href="https://pesenta.bg/en/">
  <!-- /hreflang -->`;

/* Новите езици (20.12.2026): текстовете са в tools/ezici/<код>.mjs, по един файл на език. */
for (const k of NOVI) {
  const f = path.join(R, "tools/ezici", k + ".mjs");
  const L = (await import(pathToFileURL(f).href)).default({ MEIL, VR });
  EZICI[k] = { shrift: k === "ar" || k === "zh" ? [] : ["unbounded-latin", "manrope-latin"], ...L };
}
for (const [k, [title, opis]] of Object.entries(ZAGLAVIYA)) {
  if (title.length > 60 || opis.length > 155) throw new Error(`zaglaviya.mjs ${k}: ${title.length}/60, ${opis.length}/155`);
  Object.assign(EZICI[k], { title, opis });
}

const glava = (z, L, o) => `<!DOCTYPE html>
<html lang="${langKod(z)}">
<head>
  <meta charset="UTF-8">
  <!-- Прави се от tools/ezici-stranici.mjs — промените се правят там. -->
  <script>document.documentElement.classList.add("js");setTimeout(function(){if(!window.__reveal)document.documentElement.classList.remove("js")},4000)</script>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, interactive-widget=resizes-content">
  <meta name="theme-color" content="#0b0a1a">
  <meta name="application-name" content="${MARKA[z]}">
  <meta name="apple-mobile-web-app-title" content="${MARKA[z]}">
  <title>${esc(o.title)}</title>
  <meta name="description" content="${esc(o.opis)}">
  <link rel="canonical" href="https://pesenta.bg/${z}/${o.fail}">
${o.noindex ? '  <meta name="robots" content="noindex">' : o.hreflang || HREFLANG_NACHALO}
  <link rel="icon" type="image/svg+xml" href="../assets/img/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="../assets/img/favicon-32.png">
  <link rel="apple-touch-icon" href="../assets/img/apple-touch-icon.png">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${L.locale}">
  <meta property="og:site_name" content="${MARKA[z]}">
  <meta property="og:title" content="${esc(o.title)}">
  <meta property="og:description" content="${esc(o.opis)}">
  <meta property="og:url" content="https://pesenta.bg/${z}/${o.fail}">
  <meta property="og:image" content="https://pesenta.bg/assets/img/og-image.jpg">
  <meta name="twitter:card" content="summary_large_image">
${L.shrift.map((s) => `  <link rel="preload" href="../assets/fonts/${s}.woff2" as="font" type="font/woff2" crossorigin>`).join("\n")}
  <link rel="stylesheet" href="../assets/css/fonts.css">
  <link rel="stylesheet" href="../assets/css/style.css">
${z === "el" ? SHRIFT_EL : z === "zh" ? SHRIFT_ZH : z === "ar" ? `  <link rel="stylesheet" href="../assets/css/rtl.css">\n` : ""}${o.dop || ""}  <script type="module" src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "902a1340b733442da0ef0ebfe90903dc"}'></script>
</head>`;

const SHIRINA = JSON.parse(fs.readFileSync(path.join(R, "tools/ezici/logo-shirini.json"), "utf8"));
const zaglavka = (z, L, kam, vrazki) => `<a class="skip-link" href="#main">${L.kamSadarjanie}</a>
<header class="site-header">
  <div class="container header-in">
    <a class="logo" href="./" aria-label="${L.nachalo}">
      <img src="../assets/img/logo-${z}.svg" alt="${MARKA[z]}" width="${SHIRINA[z]}" height="44">
    </a>
    <a class="btn btn-primary nav-cta" href="${kam}#order" aria-label="${L.poruchay}">${L.poruchayKus}</a>
    <button class="nav-toggle" aria-label="${L.menu}" aria-expanded="false">☰</button>
    <nav class="main-nav" aria-label="${L.nav}">
${vrazki.map(([h, t]) => `      <a href="${kam}${h}">${t}</a>`).join("\n")}
      <a class="btn btn-primary" href="${kam}#order">${L.poruchay}</a>
    </nav>
  </div>
</header>`;

const podval = (z, L) => `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-col" style="max-width:320px;">
        <img src="../assets/img/logo-${z}.svg" alt="${MARKA[z]}" width="${Math.round(SHIRINA[z] * 37 / 44)}" height="37" loading="lazy">
        <p class="ot-pesenta"><a href="../${z}/" dir="auto">${OT_PESENTA[z]}</a></p>
        <p>${L.fut}</p>
      </div>
      <div class="footer-col">
        <div class="footer-links">
          <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>
          <a href="../en/terms.html" hreflang="en">${L.usloviya}</a>
          <a href="../en/privacy.html" hreflang="en">${L.poveritelnost}</a>
        </div>
      </div>
      <div class="footer-col">
        <div class="footer-links">
          <a href="../" hreflang="bg" lang="bg">Български</a>
          <a href="../en/" hreflang="en" lang="en">English</a>
          <a href="./">${L.nachalo}</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      © <span id="year">2026</span> Pesenta.bg — BAUFIZIK EOOD, ЕИК 207427793, Veliko Tarnovo, Bulgaria. ${L.prava}
    </div>
    <div class="footer-bottom footer-ezici">${ezikoviVrazki(z)}</div>
  </div>
</footer>`;

/* В кои държави се търси на този език; availableLanguage е на какво пишем и отговаряме. */
const DARZHAVI = { ru: ["BG", "DE", "EE", "LV", "LT", "CY"], el: ["GR", "CY"], de: ["DE", "AT", "CH", "LI", "LU"], lt: ["LT"], et: ["EE"], lv: ["LV"], sk: ["SK"], hr: ["HR"],
  ro: ["RO", "MD"], hu: ["HU"], pl: ["PL"], cs: ["CZ"], sl: ["SI"], fi: ["FI"], pt: ["PT"], it: ["IT", "CH", "SM"], es: ["ES"], fr: ["FR", "BE", "CH", "LU"], nl: ["NL", "BE"], sv: ["SE", "FI"], da: ["DK"],
  tr: ["TR", "DE", "BG"], uk: ["UA", "PL", "DE", "CZ", "BG"], ar: ["AE", "SA", "EG", "LB", "JO"], zh: ["TW"], "pt-br": ["BR", "PT", "DE", "IE", "US"] };
const usluga = (z, L) => ({ "@type": "Service", "@id": `https://pesenta.bg/${z}/#service`, name: L.usluga, serviceType: L.usluga, provider: { "@id": "https://pesenta.bg/#org" }, description: L.uslugaOpis, url: `https://pesenta.bg/${z}/`,
      areaServed: DARZHAVI[z].map((name) => ({ "@type": "Country", name })), availableLanguage: langKod(z),
      offers: { "@type": "Offer", price: "19.90", priceCurrency: "EUR", url: `https://pesenta.bg/${z}/#order`, availability: "https://schema.org/InStock" } });
const jsonld = (z, L) => JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://pesenta.bg/#org", name: "Pesenta", alternateName: ["Песента", MARKA[z]], url: "https://pesenta.bg/", email: "sales@pesenta.bg",
      logo: { "@type": "ImageObject", url: "https://pesenta.bg/assets/img/favicon-512.png", width: 512, height: 512 },
      sameAs: ["https://www.tiktok.com/@pesentabg", "https://www.instagram.com/pesenta.bg/", "https://www.facebook.com/pesenta.bg", "https://www.youtube.com/@pesenta", "https://www.trustpilot.com/review/pesenta.bg"] },
    { "@type": "WebPage", "@id": `https://pesenta.bg/${z}/#page`, url: `https://pesenta.bg/${z}/`, name: L.title, description: L.opis, inLanguage: langKod(z), publisher: { "@id": "https://pesenta.bg/#org" } },
    usluga(z, L),
    { "@type": "AudioObject", "@id": `https://pesenta.bg/${z}/#primer`, name: L.pesenIme, description: L.pesenPod, contentUrl: `https://pesenta.bg/assets/audio/${L.audio}`, encodingFormat: "audio/mpeg",
      duration: "PT" + L.pesenVreme.split(":").map((n, i) => Number(n) + "MS"[i]).join(""), inLanguage: langKod(z), creator: { "@id": "https://pesenta.bg/#org" } },
    { "@type": "FAQPage", inLanguage: langKod(z), mainEntity: L.vaprosi.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: bezTagove(a) } })) }
  ]
}, null, 1).replace(/</g, "\\u003c");

const opcii = (L, sp, izbran) => [`<option value="">${L.izberi}</option>`, ...sp.map(([v, t]) => `<option value="${esc(v)}"${v === izbran ? " selected" : ""}>${esc(t)}</option>`)].join("");
const sekciya = (id, kicker, h2, p) => `<section class="section" id="${id}">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-eyebrow"><span class="kicker">${kicker}</span></span>
        <h2>${h2}</h2>${p ? `\n        <p>${p}</p>` : ""}
      </div>`;

// Unbounded и Manrope в assets/fonts нямат гръцки букви: цифрите излизат в един шрифт, думите в друг.
// Затова гръцката страница е изцяло със системния шрифт.
const SHRIFT_EL = `  <style>
    :root { --font-display: system-ui, "Segoe UI", Roboto, sans-serif; --font-body: system-ui, "Segoe UI", Roboto, sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.2; letter-spacing: -0.01em; }
  </style>
`;
const SHRIFT_ZH = `  <style>
    :root { --font-display: "PingFang TC", "Microsoft JhengHei UI", "Microsoft JhengHei", "Noto Sans TC", "Noto Sans CJK TC", system-ui, sans-serif; --font-body: var(--font-display); }
    h1, h2, h3 { font-weight: 700; line-height: 1.35; letter-spacing: 0; text-wrap: balance; }
    body { line-height: 1.75; }
  </style>
`;
const STIL = `  <style>
    .nav-cta { white-space: nowrap; }
    .ez-primer { display: grid; grid-template-columns: 1fr 1fr; gap: var(--sp-8); align-items: start; max-width: 900px; margin: 0 auto; }
    .ez-primer h3 { margin: 0 0 var(--sp-3); }
    .ez-primer blockquote { margin: 0; color: var(--muted); }
    .ez-stih { font-size: var(--fs-xl); line-height: 1.6; margin: 0; }
    .ez-pleyar { margin-top: var(--sp-8); max-width: 34rem; background: var(--surface-strong); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: var(--sp-4); }
    .ez-pleyar .player { margin: 0; cursor: pointer; }
    .ez-pleyar .play-btn { width: 56px; height: 56px; }
    .ez-ime { flex: 1; min-width: 0; }
    .ez-ime span { display: block; color: var(--muted); font-size: var(--fs-sm); margin: 2px 0 var(--sp-3); }
    .ez-forma { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: var(--sp-6); scroll-margin-top: 90px; }
    .ez-forma h2 { font-size: var(--fs-2xl); margin: 0 0 var(--sp-5); }
    .ez-forma .btn { width: 100%; }
    .ez-forma .btn + .btn { margin-top: var(--sp-3); }
    .ez-forma .hint { color: var(--muted); font-size: var(--fs-sm); margin: var(--sp-3) 0 0; }
    .hero-grid.ez { align-items: start; }
    .ez-forma.nachalo { margin: 0; }
    .ez-forma .nachalo-zag { margin: 0 0 var(--sp-1); }
    .ez-forma .nachalo-plochki { grid-template-columns: repeat(3, minmax(0, 1fr)); max-width: none; }
    .ez-forma .nachalo-plochka { min-height: 88px; font-size: var(--fs-sm); padding: 10px 4px; hyphens: auto; }
    .nachalo-cena { margin: var(--sp-5) 0 0; text-align: center; }
    .ez-kraj { text-align: center; }
    .ez-povodi { display: flex; flex-wrap: wrap; gap: var(--sp-3); justify-content: center; margin: var(--sp-5) 0 0; }
    .ez-tekst { max-width: 760px; }
    .ez-tekst h2 { margin: 0 0 var(--sp-4); }
    .ez-tekst p, .ez-tekst ul { margin: 0 0 var(--sp-4); }
    .ez-tekst ul { padding-inline-start: 1.25em; }
    .ez-tekst li + li { margin-top: var(--sp-2); }
    .ez-tekst .ez-stih { margin: 0 0 var(--sp-3); }
    @media (max-width: 768px) { .ez-primer { grid-template-columns: 1fr; } .ez-forma { padding: var(--sp-5) var(--sp-4); } }
    @media (max-width: 480px) { .ez-forma .field-row { grid-template-columns: 1fr; gap: 0; } }
  </style>
`;

const pleyar = (L) => `        <div class="ez-pleyar">
          <div class="player" data-src="../assets/audio/${L.audio}" role="button" tabindex="0" aria-label="${esc(L.pusni)}">
            <button class="play-btn" tabindex="-1" aria-hidden="true">${IGRAY}</button>
            <div class="ez-ime"><strong>${L.probaStrong}</strong><span>${L.pesenIme} · ${L.pesenPod}</span>
              <div class="progress" aria-hidden="true"><div class="progress-fill"></div></div></div>
            <span class="time">${L.pesenVreme}</span>
          </div>
        </div>`;
/* 22.12.2026: език с превод в tools/ezici/forma/ има формата с плочки (<код>/order.html); другите — късата. */
const forma = (z, L, p = {}) => FORMI[z] ? nachalo(z, L, FORMI[z], p) : `      <div class="ez-forma" id="order">
        <form id="forma-ezik" novalidate>
          <h2>${L.formaZag}</h2>
          <div class="field">
            <label for="f-razkaz">${L.razkaz} <span class="hint">${L.razkazHint}</span></label>
            <textarea id="f-razkaz" rows="6" maxlength="7500" aria-describedby="f-err" placeholder="${esc(p.razkazPh || L.razkazPh)}" required></textarea>
          </div>
          <div class="field-row">
            <div class="field"><label for="f-za">${L.za} <span class="hint">${L.zaHint}</span></label><input type="text" id="f-za" maxlength="120" placeholder="${esc(p.zaPh || L.zaPh)}" autocomplete="off"></div>
            <div class="field"><label for="f-data">${L.data} <span class="hint">${L.dataHint}</span></label><input type="date" id="f-data"></div>
          </div>
          <div class="field-row">
            <div class="field"><label for="f-povod">${L.povod}</label><select id="f-povod">${opcii(L, p.povodIme ? [[p.povod, p.povodIme], ...L.povodi] : L.povodi, p.povod)}</select></div>
            <div class="field"><label for="f-stil">${L.stil}</label><select id="f-stil">${opcii({ izberi: L.neznam }, L.stilove)}</select></div>
          </div>
          <div class="field"><label for="f-email">${L.email}</label><input type="email" id="f-email" autocomplete="email" inputmode="email" maxlength="200" aria-describedby="f-err" placeholder="you@example.com" required></div>
          <div class="field"><label for="f-ime">${L.ime} <span class="hint">${L.imeHint}</span></label><input type="text" id="f-ime" autocomplete="given-name" maxlength="80"></div>
          <label class="consent"><input type="checkbox" id="f-saglasie" aria-describedby="f-err"><span>${L.saglasie}</span></label>
          <div class="form-error" id="f-err" role="alert"></div>
          <button type="submit" class="btn btn-primary btn-lg" id="f-plati">${L.butonPlati}</button>
          <button type="button" class="btn btn-ghost btn-lg" id="f-otkas">${L.butonOtkas}</button>
          <p class="hint">${L.podButona}</p>
          <p class="hint">${L.otkasLichni}</p>
        </form>
        <div id="f-gotovo" tabindex="-1" hidden>
          <h2>${L.gotovoZag}</h2>
          <p>${L.gotovo}</p>
          <p>${L.gotovo2}</p>
          <a class="btn btn-primary btn-lg" id="f-gotovo-kasa" href="#order">${L.butonPlati}</a>
          <p class="hint">${L.gotovoPravo}</p>
        </div>
        <script type="application/json" id="forma-tekst">${JSON.stringify(L.js).replace(/</g, "\\u003c")}</script>
      </div>`;

/* Връзките към страниците по повод: на началната на езика и под всяка от тях. */
const POVODI_ZAG = { pl: "Piosenka na konkretną okazję", it: "Una canzone per ogni occasione", es: "Una canción para cada ocasión", de: "Ein Lied für jeden Anlass" };
const povodiVrazki = (z, bez) => !POVODI[z] || !POVODI[z].some((p) => p.key !== bez) ? "" : `
  <section class="section">
    <div class="container ez-kraj reveal">
      <h2>${POVODI_ZAG[z] || POVODI[z][0].zagPovodi}</h2>
      <p class="ez-povodi">${POVODI[z].filter((p) => p.key !== bez).map((p) => `<a class="btn btn-ghost" href="${p.fail}">${p.ime}</a>`).join("\n      ")}</p>
    </div>
  </section>
`;

function nachalna(z, L) {
  return `${glava(z, L, { title: L.title, opis: L.opis, fail: "", dop: STIL + `  <script type="application/ld+json">\n${jsonld(z, L)}\n  </script>\n` })}
<body>
${zaglavka(z, L, "", L.navv)}

<main id="main">
  <section class="hero">
    <div class="container hero-grid ez">
      <div>
        <span class="kicker">${L.kicker}</span>
        <h1>${L.h1}</h1>
        <p class="lead">${L.lead}</p>
${pleyar(L)}
      </div>
${forma(z, L)}
    </div>
  </section>

  ${sekciya("primer", L.primerKicker, L.primerH2, L.primerP)}
      <div class="ez-primer reveal">
        <div><h3>${L.ot}</h3><blockquote>${L.otTekst}</blockquote></div>
        <div><h3>${L.stihoveZag}</h3><p class="ez-stih">${L.stihove.join("<br>")}</p></div>
      </div>
    </div>
  </section>

  ${sekciya("kak", L.kakKicker, L.kakH2)}
      <ol class="steps-short reveal" style="margin:0 auto;">
${L.stapki.map((s, i) => `        <li><span class="step-num" aria-hidden="true">${i + 1}</span><p>${s}</p></li>`).join("\n")}
      </ol>
    </div>
  </section>

  ${sekciya("cena", L.cenaKicker, L.cenaH2)}
      <div class="pricing-grid pricing-single">
        <div class="price-card featured reveal">
          <h3>${L.cenaIme}</h3>
          <div class="price-line"><span class="amount">19,90 €</span></div>
          <div class="price-note">${L.cenaPod}</div>
          <ul>
${L.cenaSp.map((s) => `            <li>${s}</li>`).join("\n")}
          </ul>
          <a class="btn btn-primary" href="#order">${L.poruchay}</a>
          <p class="price-guarantee">${L.cenaGar}</p>
        </div>
      </div>
    </div>
  </section>

  ${sekciya("vaprosi", L.vaprosiKicker, L.vaprosiH2)}
      <div class="faq-list reveal">
${L.vaprosi.map(([q, a]) => `        <details class="faq-item"><summary>${q}</summary><div class="faq-body">${a}</div></details>`).join("\n")}
      </div>
    </div>
  </section>

${povodiVrazki(z)}
  <section class="section">
    <div class="container ez-kraj reveal">
      <h2>${L.krajH2}</h2>
      <p>${L.krajP}</p>
      <p><a class="btn btn-primary btn-lg" href="#order">${L.poruchay}</a></p>
    </div>
  </section>
</main>

${podval(z, L)}

<script src="../assets/js/main.js" defer></script>
${FORMI[z] ? "" : `<script src="../assets/js/forma-ezik.js" defer></script>\n`}</body>
</html>
`;
}

/* Страница за един повод (22.12.2026): същата форма с избран повод, собствен текст. */
function povodna(z, L, p) {
  const adres = `https://pesenta.bg/${z}/${p.fail}`, en = POVODI_EN[p.key];
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": adres + "#page", url: adres, name: p.title, description: p.opis, inLanguage: langKod(z), publisher: { "@id": "https://pesenta.bg/#org" }, about: { "@id": `https://pesenta.bg/${z}/#service` } },
    usluga(z, L),
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: L.usluga, item: `https://pesenta.bg/${z}/` },
      { "@type": "ListItem", position: 2, name: p.ime, item: adres }] },
    { "@type": "FAQPage", inLanguage: langKod(z), mainEntity: p.vaprosi.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: bezTagove(a) } })) }
  ] }, null, 1).replace(/</g, "\\u003c");
  const hreflang = ["  <!-- hreflang -->", `  <link rel="alternate" hreflang="bg" href="https://pesenta.bg/${KARTA.get(en)}">`, `  <link rel="alternate" hreflang="en" href="https://pesenta.bg/en/${en}">`,
    ...povodHreflang(en), `  <link rel="alternate" hreflang="x-default" href="https://pesenta.bg/en/${en}">`, "  <!-- /hreflang -->"].join("\n");
  const chast = (h2, vatre) => `
  <section class="section">
    <div class="container ez-tekst reveal">
      <h2>${h2}</h2>
${vatre}
    </div>
  </section>
`;
  const ps = (sp) => sp.map((t) => `      <p>${t}</p>`).join("\n");
  const ul = (sp) => `      <ul>\n${sp.map((t) => `        <li>${t}</li>`).join("\n")}\n      </ul>`;
  return `${glava(z, L, { title: p.title, opis: p.opis, fail: p.fail, hreflang, dop: STIL + `  <script type="application/ld+json">\n${ld}\n  </script>\n` })}
<body>
${zaglavka(z, L, "", L.navv.map(([h, t]) => ["./" + h, t]))}

<main id="main">
  <section class="hero">
    <div class="container hero-grid ez">
      <div>
        <span class="kicker">${p.ime}</span>
        <h1>${p.h1}</h1>
        <p class="lead">${p.lead}</p>
${pleyar(L)}
      </div>
${forma(z, L, p)}
    </div>
  </section>
${chast(p.uvod.h2, ps(p.uvod.p))}${chast(p.kakvo.h2, ul(p.kakvo.tochki))}${chast(p.stihove.h2, `      <p class="ez-stih">${p.stihove.red.join("<br>")}</p>\n      <p class="hint">${p.stihove.belezhka}</p>`)}${chast(p.stil.h2, ul(p.stil.tochki.map(([s, t]) => `<strong>${s}</strong>: ${t}`)))}${chast(p.koga.h2, ps(p.koga.p))}
  ${sekciya("vaprosi", L.vaprosiKicker, L.vaprosiH2)}
      <div class="faq-list reveal">
${p.vaprosi.map(([q, a]) => `        <details class="faq-item"><summary>${q}</summary><div class="faq-body">${a}</div></details>`).join("\n")}
      </div>
    </div>
  </section>
${povodiVrazki(z, p.key)}
  <section class="section">
    <div class="container ez-kraj reveal">
      <h2>${p.krajH2}</h2>
      <p>${p.krajP}</p>
      <p><a class="btn btn-primary btn-lg" href="#order">${L.poruchay}</a></p>
    </div>
  </section>
</main>

${podval(z, L)}

<script src="../assets/js/main.js" defer></script>
${FORMI[z] ? "" : `<script src="../assets/js/forma-ezik.js" defer></script>\n`}</body>
</html>
`;
}

function blagodarim(z, L) {
  return `${glava(z, L, { title: L.blagoTitle, opis: L.blagoOpis, fail: "thank-you.html", noindex: true })}
<body>
${zaglavka(z, L, "./", L.navv)}

<main id="main" class="container order-wrap">
  <div class="success-box">
    <div class="check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg></div>
    <h1 id="b-zag" style="font-size:var(--fs-3xl);">${L.blagoH}</h1>
    <p id="b-tekst">${L.blagoP}</p>
    <div id="b-dok" hidden style="margin-top:1.5rem;">
      <p id="b-chakam">${L.dokCh}</p>
      <p id="b-ima" hidden><a class="btn btn-primary" id="b-vrazka" href="#" target="_blank" rel="noopener">${L.dokB}</a><span class="hint" style="display:block;margin-top:.5rem;">${L.dokH}</span></p>
      <p id="b-kasno" hidden class="hint">${L.dokK}</p>
    </div>
    <p style="margin-top:1.5rem;"><a class="btn btn-ghost" href="./">${L.nazad}</a></p>
  </div>
</main>

${podval(z, L)}

<script src="../assets/js/main.js" defer></script>
<script>
/* 21.12.2026: платено е — номерът и черновата на формата вече не трябват (пази ги forma-ezik.js). */
try {
  if (/[?&]session_id=/.test(location.search)) {
    localStorage.removeItem("pesenta_draft_${z}");
    sessionStorage.removeItem("psn_ez_no_${z}");
  }
} catch (e) { /* без достъп до паметта — нищо за чистене */ }
</script>
<script>
/* Както в en/thank-you.html: webhook-ът, който издава документа, може да закъснее — питаме няколко пъти. */
(function () {
  "use strict";
  var sid = new URLSearchParams(location.search).get("session_id"), g = function (i) { return document.getElementById(i); };
  if (!sid) return;
  g("b-zag").textContent = ${JSON.stringify(L.blagoHok)};
  g("b-tekst").textContent = ${JSON.stringify(L.blagoPok)};
  g("b-dok").hidden = false;
  var pauzi = [800, 1500, 2500, 4000, 6000], i = 0;
  function pitay() {
    fetch("https://pesenta-nap.pesenta-nap.workers.dev/beleshka-link?session=" + encodeURIComponent(sid))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.ready && d.url) { g("b-vrazka").href = d.url; g("b-chakam").hidden = true; g("b-ima").hidden = false; return; }
        pak();
      }).catch(pak);
  }
  function pak() {
    if (i >= pauzi.length) { g("b-chakam").hidden = true; g("b-kasno").hidden = false; return; }
    setTimeout(pitay, pauzi[i++]);
  }
  pitay();
})();
</script>
</body>
</html>
`;
}

/* {MARKA} в текстовете е името на сайта на този език (worker/src/marka.js). */
const slozhi = (h, z) => naglasiEzik(h.replaceAll("{MARKA}", MARKA[z]), z);

/* BEZ_AUDIO=1 само за локален преглед, преди пробната песен да е готова. */
for (const [z, L] of Object.entries(EZICI)) {
  const mp3 = path.join(R, "assets/audio", L.audio);
  if (!fs.existsSync(mp3) && process.env.BEZ_AUDIO !== "1") throw new Error("липсва " + mp3);
  fs.mkdirSync(path.join(R, z), { recursive: true });
  fs.writeFileSync(path.join(R, z, "index.html"), slozhi(nachalna(z, L), z));
  fs.writeFileSync(path.join(R, z, "thank-you.html"), slozhi(blagodarim(z, L), z));
  if (FORMI[z]) {
    const lipsvat = new Set();
    const h = formaPlochki(z, L, FORMI[z], z === "el" ? SHRIFT_EL : z === "zh" ? SHRIFT_ZH : z === "ar" ? `  <link rel="stylesheet" href="../assets/css/rtl.css">\n` : "", lipsvat);
    if (lipsvat.size) throw new Error(`tools/ezici/forma/${z}.mjs: няма превод за:\n` + [...lipsvat].join("\n"));
    fs.writeFileSync(path.join(R, z, "order.html"), slozhi(h, z));
  }
  for (const p of POVODI[z] || []) {
    if (!p.povodIme && !L.povodi.some(([v]) => v === p.povod)) throw new Error(z + ": няма повод " + p.povod);
    if (p.title.replace("{MARKA}", MARKA[z]).length > 64 || p.opis.length > 155) throw new Error(`${z}/${p.fail}: ${p.title.length}/60, ${p.opis.length}/155`);
    fs.writeFileSync(path.join(R, z, p.fail), slozhi(povodna(z, L, p), z));
  }
  console.log(`${z}/: начална, благодарим, поводи ${(POVODI[z] || []).length}`);
}

/* sitemap.xml и llms.txt: блок за новите езици между маркери EZICI:… (руски и гръцки са вписани
   на ръка над тях и не се пипат). Датата се сменя само когато страницата на езика е променена. */
{
  const dnes = new Date().toISOString().slice(0, 10);
  const smPat = path.join(R, "sitemap.xml");
  let sm = fs.readFileSync(smPat, "utf8");
  const nl = sm.includes("\r\n") ? "\r\n" : "\n";
  const stari = Object.fromEntries([...sm.matchAll(/<loc>https:\/\/pesenta\.bg\/([a-z]{2}(?:-[a-z]{2})?)\/<\/loc>\s*<lastmod>([0-9-]+)<\/lastmod>/g)].map((m) => [m[1], m[2]]));
  const smeneni = new Set(String(process.env.SMENENI || "").split(",").filter(Boolean));
  const url = (k) => ["  <url>", "    <loc>https://pesenta.bg/" + k + "/</loc>", "    <lastmod>" + (smeneni.has(k) || !stari[k] ? dnes : stari[k]) + "</lastmod>",
    "    <changefreq>monthly</changefreq>", "    <priority>0.8</priority>", "  </url>"].join(nl);
  /* страниците по повод: датата е от първото им качване; при промяна — SMENENI=<код> */
  const starP = Object.fromEntries([...sm.matchAll(/<loc>https:\/\/pesenta\.bg\/([a-z]{2}(?:-[a-z]{2})?\/[^<]+\.html)<\/loc>\s*<lastmod>([0-9-]+)<\/lastmod>/g)].map((m) => [m[1], m[2]]));
  const urlP = Object.entries(POVODI).flatMap(([k, sp]) => sp.map((p) => ["  <url>", `    <loc>https://pesenta.bg/${k}/${p.fail}</loc>`,
    "    <lastmod>" + (smeneni.has(k) ? dnes : starP[k + "/" + p.fail] || dnes) + "</lastmod>", "    <changefreq>monthly</changefreq>", "    <priority>0.7</priority>", "  </url>"].join(nl)));
  const blok = "  <!-- EZICI:SITEMAP — пише го tools/ezici-stranici.mjs; не пипай на ръка -->" + nl + [...NOVI.map(url), ...urlP].join(nl) + nl + "  <!-- /EZICI:SITEMAP -->" + nl;
  sm = sm.replace(/  <!-- EZICI:SITEMAP[\s\S]*?<!-- \/EZICI:SITEMAP -->\r?\n/, "");
  const kotva = "  <!-- EN:SITEMAP";
  if (!sm.includes(kotva)) throw new Error("sitemap.xml: няма маркер EN:SITEMAP");
  fs.writeFileSync(smPat, sm.replace(kotva, () => blok + kotva));

  const llPat = path.join(R, "llms.txt");
  let ll = fs.readFileSync(llPat, "utf8");
  const n2 = ll.includes("\r\n") ? "\r\n" : "\n";
  const razdel = NOVI.map((k) => { const L = EZICI[k]; return ["## " + L.llmsVrazka, "", "> " + L.llmsOpis, "", "- [" + L.llmsVrazka + "](https://pesenta.bg/" + k + "/): " + L.llmsPod, ...(POVODI[k] || []).map((p) => `- [${p.ime}](https://pesenta.bg/${k}/${p.fail}): ${p.opis}`)].join(n2); }).join(n2 + n2);
  const lblok = "<!-- EZICI:LLMS -->" + n2 + razdel + n2 + "<!-- /EZICI:LLMS -->" + n2 + n2;
  ll = ll.replace(/<!-- EZICI:LLMS -->[\s\S]*?<!-- \/EZICI:LLMS -->(\r?\n)*/, "");
  /* руски и гръцки са вписани на ръка: страниците им по повод се слагат под реда на началната */
  for (const k of ["ru", "el"]) {
    ll = ll.split(n2).filter((r) => !r.includes("(https://pesenta.bg/" + k + "/") || r.includes("(https://pesenta.bg/" + k + "/)")).join(n2);
    ll = ll.split(n2).flatMap((r) => r.includes("(https://pesenta.bg/" + k + "/):") ? [r, ...(POVODI[k] || []).map((p) => `- [${p.ime}](https://pesenta.bg/${k}/${p.fail}): ${p.opis}`)] : [r]).join(n2);
  }
  if (!ll.includes("<!-- EN:LLMS -->")) throw new Error("llms.txt: няма маркер EN:LLMS");
  fs.writeFileSync(llPat, ll.replace("<!-- EN:LLMS -->", () => lblok + "<!-- EN:LLMS -->"));
  console.log("sitemap.xml и llms.txt: " + NOVI.join(", "));
}
