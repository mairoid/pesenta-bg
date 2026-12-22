// Украински (22.12.2026): формата с плочки, /uk/order.html. Ключът е английският надпис от en/order.html
// или от order.js / forma.js; „#“ е число, „{x}“ — името (остава в именителен). На „ви“, като останалата част от /uk/.
// Апострофът е ’ (U+2019), както в tools/ezici/uk.mjs.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Украински", locale: "uk-UA", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici/uk.mjs */
  kusi: { "Акустична китара": "Під гітару", "Украинска народна музика (троисти музики: цигулка, цимбали и бубон)": "Народна" },
  t: {
    "Order a song | Pesenta": "Замовити пісню | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Кілька коротких запитань, і пісню замовлено: 19,90 €, готова за 24 години після оплати або повернемо гроші.",
    "Skip to content": "До змісту", "Hear samples": "Послухати приклад", "Pesenta — home": "{MARKA} – головна",
    "Back to the home page": "На головну", "Back": "Назад", "Progress": "Хід замовлення", "1 of 9": "1 з 9", "of": "з",
    "Ready within 24 hours — or your money back": "Готова за 24 години після оплати, інакше повернемо гроші",
    "One revision is free": "Одне виправлення безкоштовно",
    "A free photo collage with the song": "Фотоколаж до пісні в подарунок",
    "Your song": "Ваша пісня", "It comes together as you answer": "Складається з ваших відповідей",

    "Who is the song for?": "Для кого пісня?", "Who is it for?": "Для кого вона?", "Pick one and we'll go on.": "Натисніть, і підемо далі.",
    "Partner": "Друга половинка", "Mom / Dad": "Мама / тато", "Friend": "Друг / подруга", "Sibling": "Брат / сестра", "Grandparent": "Бабуся / дідусь",
    "Son / Daughter": "Син / донька", "Coworker": "Колега", "For me": "Для мене", "Boss": "Шеф / шефиня", "Godparent": "Хрещений / хрещена",
    "Teacher": "Вчитель / вчителька", "Best man / Maid of honour": "Свідки на весіллі", "Hunter": "Мисливець", "Coach": "Тренер / тренерка", "Someone else": "Інша людина",

    "What's their name?": "Як звати цю людину?", "What's your name?": "Як вас звати?",
    "A name or a nickname — the way it should sound in the song.": "Ім’я або прізвисько, так, як його треба заспівати.",
    "e.g. Sam, Grandma Rose": "наприклад, Сашко, бабуся Ганна",

    "What's the occasion?": "Яка нагода?",
    "Christmas": "Різдво", "Birthday": "День народження", "Anniversary": "Річниця", "Wedding": "Весілля", "Milestone": "Ювілей", "Milestone birthday": "Ювілей",
    "Love": "Освідчення в коханні", "Declaration of love": "Освідчення в коханні", "New baby": "Народження дитини", "Just for fun": "Просто так", "Just for fun / surprise": "Просто так / сюрприз",
    "New Year": "Новий рік", "Valentine's": "День закоханих", "Valentine's Day": "День закоханих", "Graduation": "Диплом", "Bachelor party": "Парубочий вечір", "Bachelorette party": "Дівич-вечір",
    "Christening": "Хрестини", "Retirement": "Вихід на пенсію", "Engagement": "Заручини", "Prom / school graduation": "Шкільний випускний", "18th birthday": "18-річчя",
    "Company event": "Корпоратив", "Housewarming": "Новосілля", "Something else": "Інша нагода", "More occasions": "Ще нагоди",

    "What mood?": "Який настрій?", "How it should feel when they hear it.": "Що хочеться відчути, коли звучить пісня?",
    "Upbeat": "Веселий", "Touching": "Зворушливий", "Romantic": "Романтичний", "Funny": "Жартівливий", "Epic": "Епічний", "Nostalgic": "Ностальгічний",

    "Who should sing?": "Хто співатиме?", "You can just go on — we'll choose.": "Можна просто йти далі, тоді виберемо ми.",
    "You choose": "Без різниці", "Male voice": "Чоловічий голос", "Female voice": "Жіночий голос", "Duet": "Дует",

    "What style of music?": "Який стиль музики?", "Up to two styles. Not sure? Leave it to us.": "До двох стилів. Не впевнені? Довірте вибір нам.", "More styles": "Ще стилі",

    "Tell us about them": "Розкажіть про цю людину", "Tell us about": "{x}: розкажіть нам більше", "Tell us about yourself": "Розкажіть про себе",
    "Three or four sentences are enough. Write the way you talk.": "Вистачить трьох-чотирьох речень. Пишіть так, як говорите.",
    "How you met": "Як ви познайомилися", "What they love": "Що любить", "A funny moment": "Кумедний випадок", "Nickname or catchphrase": "Прізвисько чи улюблене слівце",
    "What you're thankful for": "За що ви вдячні", "Be sure to mention": "Обов’язково згадати", "Don't mention": "Не згадувати",
    "We met …": "Ми познайомилися", "More than anything they love …": "Понад усе на світі любить", "The funniest thing that happened to us was …": "Найсмішніше, що з нами сталося:",
    "Everyone knows them for …": "Усі знають коронну фразу:", "I want to say thank you for …": "Хочу подякувати за", "Be sure to mention …": "Обов’язково згадайте:", "Please don't mention …": "Будь ласка, не згадуйте:",
    "Moments, in-jokes, memories…": "Випадки з життя, ваші жарти, спогади…",
    "Say it out loud": "Розповісти голосом", "You talk — your words appear in the box above.": "Ви говорите, а слова з’являються в полі вище.", "Delete the recording": "Видалити запис",
    "Record again": "Записати знову", "Stop recording": "Зупинити запис",
    "Done. Check the text above — you can keep editing it.": "Готово. Перевірте текст вище, його можна правити далі.",
    "The recording is ready (# KB) and travels with your order.": "Запис готовий (# КБ), ми отримаємо його разом із замовленням.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Диктування не дозволено, але запис триває. Або просто напишіть текст.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Слухаємо вас, не поспішайте. Коли закінчите, натисніть «Зупинити запис».",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Записуємо ваш голос. Автоматичний текст працює в Chrome, або напишіть історію самі.",
    "No access to the microphone. Allow it in your browser or type the story.": "Немає доступу до мікрофона. Дозвольте його в браузері або напишіть історію.",
    "Recording deleted. Record again or type the story.": "Запис видалено. Запишіть знову або напишіть історію.",

    "Got any photos?": "Маєте фотографії?", "Every song comes with a free photo collage. With your photos it becomes personal.": "До кожної пісні ми безкоштовно робимо фотоколаж. З вашими світлинами він стане особистим.",
    "Add photos": "Додати фото", "Add more": "Додати ще", "Up to 30 photos from your phone — of the person or the group. Optional.": "До 30 фото з телефона: сама людина або вся компанія. Необов’язково.",
    "Photo": "Фото", "Remove photo": "Видалити фото", "# photo, # KB — they travel with your order.": "# фото, # КБ, надішлемо разом із замовленням.", "# photos, # KB — they travel with your order.": "# фото, # КБ, надішлемо разом із замовленням.",
    "JPG or PNG from your phone — we resize them for you.": "JPG або PNG з телефона, зменшимо їх самі.", "Up to # photos — we took the first #.": "Не більше # фото. Ми взяли перші #.",
    "“{f}” won't open or is over # MB — try another one.": "Файл «{f}» не відкривається або більший за # МБ. Спробуйте інше фото.",

    "Where should we send it?": "Куди надіслати пісню?", "The song arrives in your inbox.": "Пісня прийде електронною поштою.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>У вас за 24 години після оплати, інакше повернемо гроші.</strong> Щось не так? Одне виправлення безкоштовно.",
    "One last thing: what should we sing about?": "І останнє: про що буде пісня?", "One or two sentences are enough.": "Вистачить одного-двох речень.",
    "Email": "Електронна адреса", "Your name (optional)": "Ваше ім’я (необов’язково)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Пісні виходять найкращими, коли ми знаємо більше. Додайте одне-два речення або натисніть ще раз, і ми надішлемо уривок.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Напишіть про цю людину хоча б одне речення. Якщо зручніше надіслати пізніше, натисніть кнопку оплати ще раз.",
    "Enter a valid email — that's where the song arrives.": "Перевірте, будь ласка, електронну адресу: на неї прийде пісня.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Щоб перейти до оплати, позначте, що приймаєте умови.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "Музику і голос створює штучний інтелект, він допомагає нам і зі словами. Основа пісні: ваша історія.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      'Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), реєстр. № 207427793, Велико-Тирново, Болгарія · ' + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Для кого", "Occasion": "Нагода", "Sound": "Звучання", "style of our choice": "стиль на наш вибір", "other": "інша",
    "Custom song": "Пісня на замовлення", "Total": "Разом", "Paid when you order — receipt by email right away": "Оплата під час замовлення, документ про продаж одразу прийде на електронну адресу",

    "Next": "Далі", "Next →": "Далі →", "Skip": "Пропустити", "Pay": "Оплатити {x}", "Continue to payment": "До оплати", "Not sure yet? Hear a free sample first": "Спершу послухати уривок безкоштовно",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · за 24 години після оплати або повернемо гроші",
    "Secure payment by Stripe. We never see your card details.": "Безпечна оплата через Stripe. Даних вашої картки ми не бачимо.",
    "Sending…": "Надсилаємо…", "Uploading photos…": "Завантажуємо фото…", "Uploading your recording…": "Завантажуємо запис…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Не вдалося надіслати запит. Спробуйте ще раз трохи згодом або напишіть на sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Сервер зараз не відповідає. Ваші відповіді збережено на цьому пристрої, спробуйте ще раз за хвилину.",
    "Or send the order from your email app →": "Або надіслати замовлення з поштового застосунку →", "Download your recording to send it yourself →": "Завантажити запис і надіслати його самостійно →",

    "Your request is in": "Ми отримали вашу історію",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Ми зробимо пісню і надішлемо приспів, до 30 секунд, на <strong id="otkas-email"></strong>. Якщо листа немає, перевірте, будь ласка, теку «Спам».',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Не хочете чекати? Оплатіть зараз, і вся пісня буде у вас за 24 години.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">До оплати · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Безкоштовний уривок: це приспів вашої власної пісні, один на адресу. Маєте запитання? Напишіть на " + MAIL + ".",
    "We've got your story": "Ми отримали вашу історію",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Ваша історія вже в нас. Оплата зараз недоступна, невдовзі надішлемо посилання на оплату на вашу електронну адресу. Пісня буде готова за 24 години після оплати.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Маєте запитання? Напишіть на " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← На головну</a>',
    "My orders": "Мої замовлення", "Received": "Отримано", "Done": "Готово", "Close": "Закрити",
    "A song for": "Пісня: {x}", "A song for you": "Пісня для вас"
  }
};
