// Руски (22.12.2026): формата с плочки, /ru/order.html. Ключът е английският надпис от en/order.html
// или от order.js / forma.js; „#“ е число, „{x}“ — името (остава в именителен). На „вы“, като останалата част от /ru/.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Руски", locale: "ru-RU", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici-stranici.mjs */
  kusi: { "Балада": "Баллада", "Руска народна (гармошка, баян)": "Народная", "Авторска песен с китара (бардове)": "Бардовская" },
  t: {
    "Order a song | Pesenta": "Заказать песню | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Несколько коротких вопросов, и песня заказана: 19,90 €, готова за 24 часа после оплаты или вернём деньги.",
    "Skip to content": "К содержанию", "Hear samples": "Послушать пример", "Pesenta — home": "{MARKA} – главная",
    "Back to the home page": "На главную", "Back": "Назад", "Progress": "Ход заказа", "1 of 9": "1 из 9", "of": "из",
    "Ready within 24 hours — or your money back": "Готова за 24 часа после оплаты, иначе вернём деньги",
    "One revision is free": "Одна правка бесплатно",
    "A free photo collage with the song": "Фотоколлаж к песне в подарок",
    "Your song": "Ваша песня", "It comes together as you answer": "Складывается из ваших ответов",

    "Who is the song for?": "Для кого песня?", "Who is it for?": "Для кого она?", "Pick one and we'll go on.": "Нажмите, и пойдём дальше.",
    "Partner": "Вторая половинка", "Mom / Dad": "Мама / папа", "Friend": "Друг / подруга", "Sibling": "Брат / сестра", "Grandparent": "Бабушка / дедушка",
    "Son / Daughter": "Сын / дочь", "Coworker": "Коллега", "For me": "Для меня", "Boss": "Шеф", "Godparent": "Крёстный / крёстная",
    "Teacher": "Учитель", "Best man / Maid of honour": "Свидетели на свадьбе", "Hunter": "Охотник", "Coach": "Тренер", "Someone else": "Другой человек",

    "What's their name?": "Как зовут этого человека?", "What's your name?": "Как вас зовут?",
    "A name or a nickname — the way it should sound in the song.": "Имя или прозвище, так, как его надо спеть.",
    "e.g. Sam, Grandma Rose": "например, Серёжа, бабушка Нина",

    "What's the occasion?": "Какой повод?",
    "Christmas": "Рождество", "Birthday": "День рождения", "Anniversary": "Годовщина", "Wedding": "Свадьба", "Milestone": "Юбилей", "Milestone birthday": "Юбилей",
    "Love": "Признание в любви", "Declaration of love": "Признание в любви", "New baby": "Рождение малыша", "Just for fun": "Просто так", "Just for fun / surprise": "Просто так / сюрприз",
    "New Year": "Новый год", "Valentine's": "День влюблённых", "Valentine's Day": "День влюблённых", "Graduation": "Диплом", "Bachelor party": "Мальчишник", "Bachelorette party": "Девичник",
    "Christening": "Крестины", "Retirement": "Выход на пенсию", "Engagement": "Помолвка", "Prom / school graduation": "Школьный выпускной", "18th birthday": "18-летие",
    "Company event": "Корпоратив", "Housewarming": "Новоселье", "Something else": "Другой повод", "More occasions": "Ещё поводы",

    "What mood?": "Какое настроение?", "How it should feel when they hear it.": "Что хочется почувствовать, когда звучит песня?",
    "Upbeat": "Весёлое", "Touching": "Трогательное", "Romantic": "Романтичное", "Funny": "Шутливое", "Epic": "Эпичное", "Nostalgic": "Ностальгичное",

    "Who should sing?": "Кто будет петь?", "You can just go on — we'll choose.": "Можно просто идти дальше, тогда выберем мы.",
    "You choose": "Неважно", "Male voice": "Мужской голос", "Female voice": "Женский голос", "Duet": "Дуэт",

    "What style of music?": "Какой стиль музыки?", "Up to two styles. Not sure? Leave it to us.": "До двух стилей. Не уверены? Доверьте выбор нам.", "More styles": "Ещё стили",

    "Tell us about them": "Расскажите об этом человеке", "Tell us about": "{x}: расскажите нам больше", "Tell us about yourself": "Расскажите о себе",
    "Three or four sentences are enough. Write the way you talk.": "Хватит трёх-четырёх предложений. Пишите так, как говорите.",
    "How you met": "Как познакомились", "What they love": "Что любит", "A funny moment": "Смешной случай", "Nickname or catchphrase": "Прозвище или любимая фраза",
    "What you're thankful for": "За что вы благодарны", "Be sure to mention": "Обязательно упомянуть", "Don't mention": "Не упоминать",
    "We met …": "Мы познакомились", "More than anything they love …": "Больше всего на свете любит", "The funniest thing that happened to us was …": "Самое смешное, что с нами случилось:",
    "Everyone knows them for …": "Все знают коронную фразу:", "I want to say thank you for …": "Хочу сказать спасибо за", "Be sure to mention …": "Обязательно упомяните:", "Please don't mention …": "Пожалуйста, не упоминайте:",
    "Moments, in-jokes, memories…": "Случаи из жизни, ваши шутки, воспоминания…",
    "Say it out loud": "Рассказать голосом", "You talk — your words appear in the box above.": "Вы говорите, а слова появляются в поле выше.", "Delete the recording": "Удалить запись",
    "Record again": "Записать заново", "Stop recording": "Остановить запись",
    "Done. Check the text above — you can keep editing it.": "Готово. Проверьте текст выше, его можно править дальше.",
    "The recording is ready (# KB) and travels with your order.": "Запись готова (# КБ), мы получим её вместе с заказом.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Диктовка не разрешена, но запись идёт. Или просто напишите текст.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Слушаем вас, не торопитесь. Когда закончите, нажмите «Остановить запись».",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Записываем ваш голос. Автоматический текст работает в Chrome, или напишите историю сами.",
    "No access to the microphone. Allow it in your browser or type the story.": "Нет доступа к микрофону. Разрешите его в браузере или напишите историю.",
    "Recording deleted. Record again or type the story.": "Запись удалена. Запишите заново или напишите историю.",

    "Got any photos?": "Есть фотографии?", "Every song comes with a free photo collage. With your photos it becomes personal.": "К каждой песне мы бесплатно делаем фотоколлаж. С вашими снимками он станет личным.",
    "Add photos": "Добавить фото", "Add more": "Добавить ещё", "Up to 30 photos from your phone — of the person or the group. Optional.": "До 30 фото с телефона: сам человек или вся компания. Необязательно.",
    "Photo": "Фото", "Remove photo": "Удалить фото", "# photo, # KB — they travel with your order.": "# фото, # КБ, отправим вместе с заказом.", "# photos, # KB — they travel with your order.": "# фото, # КБ, отправим вместе с заказом.",
    "JPG or PNG from your phone — we resize them for you.": "JPG или PNG с телефона, уменьшим их сами.", "Up to # photos — we took the first #.": "Не больше # фото. Мы взяли первые #.",
    "“{f}” won't open or is over # MB — try another one.": "Файл «{f}» не открывается или больше # МБ. Попробуйте другое фото.",

    "Where should we send it?": "Куда прислать песню?", "The song arrives in your inbox.": "Песня придёт на email.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>У вас за 24 часа после оплаты, иначе вернём деньги.</strong> Что-то не так? Одна правка бесплатно.",
    "One last thing: what should we sing about?": "И последнее: о чём будет песня?", "One or two sentences are enough.": "Хватит одного-двух предложений.",
    "Email": "Email", "Your name (optional)": "Ваше имя (необязательно)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Песни получаются лучше всего, когда мы знаем больше. Добавьте одно-два предложения или нажмите ещё раз, и мы пришлём отрывок.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Напишите об этом человеке хотя бы одно предложение. Если удобнее прислать позже, нажмите кнопку оплаты ещё раз.",
    "Enter a valid email — that's where the song arrives.": "Проверьте email: на него придёт песня.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Отметьте согласие с условиями, чтобы перейти к оплате.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "Музыку и голос создаёт ИИ, при написании слов он нам тоже помогает. Основа песни: ваша история.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      'Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), рег. № 207427793, Велико-Тырново, Болгария · ' + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Для кого", "Occasion": "Повод", "Sound": "Звучание", "style of our choice": "стиль на наш выбор", "other": "другой",
    "Custom song": "Песня на заказ", "Total": "Итого", "Paid when you order — receipt by email right away": "Оплата при заказе, документ о продаже сразу придёт на email",

    "Next": "Дальше", "Next →": "Дальше →", "Skip": "Пропустить", "Pay": "Оплатить {x}", "Continue to payment": "К оплате", "Not sure yet? Hear a free sample first": "Сначала послушать отрывок бесплатно",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · за 24 часа после оплаты или вернём деньги",
    "Secure payment by Stripe. We never see your card details.": "Безопасная оплата через Stripe. Данных вашей карты мы не видим.",
    "Sending…": "Отправляем…", "Uploading photos…": "Загружаем фото…", "Uploading your recording…": "Загружаем запись…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Не получилось отправить заявку. Попробуйте ещё раз чуть позже или напишите на sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Сервер сейчас не отвечает. Ваши ответы сохранены на этом устройстве, попробуйте ещё раз через минуту.",
    "Or send the order from your email app →": "Или отправить заказ из почтового приложения →", "Download your recording to send it yourself →": "Скачать запись и отправить её самостоятельно →",

    "Your request is in": "Мы получили вашу историю",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Мы сделаем песню и пришлём припев, до 30 секунд, на <strong id="otkas-email"></strong>. Если письма нет, проверьте папку «Спам».',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Не хотите ждать? Оплатите сейчас, и целая песня будет у вас за 24 часа.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">К оплате · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Бесплатный отрывок: это припев вашей собственной песни, один на адрес. Есть вопросы? Напишите на " + MAIL + ".",
    "We've got your story": "Мы получили вашу историю",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Ваша история у нас. Оплата сейчас недоступна, скоро пришлём ссылку на оплату на ваш email. Песня будет готова за 24 часа после оплаты.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Есть вопросы? Напишите на " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← На главную</a>',
    "My orders": "Мои заказы", "Received": "Получен", "Done": "Готово", "Close": "Закрыть",
    "A song for": "Песня: {x}", "A song for you": "Песня для вас"
  }
};
