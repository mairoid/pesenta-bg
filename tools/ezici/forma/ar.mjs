// Арабски (22.12.2026): формата с плочки, /ar/order.html. Обръщение в мн. число, като останалата част от /ar/.
// U+2066 … U+2069 пазят „19,90 €“, „KB“ и имената на файлове отляво надясно; стрелките са обърнати, защото редът е отдясно наляво.
// Ключът е английският надпис от en/order.html или от order.js / forma.js; „#“ е число, „{x}“ — името или цената.
export default {
  ezik: "Арабски", locale: "ar-EG", cena: "\u2066# €\u2069",
  kusi: { "Египетски поп (египетски диалект)": "بوب مصري", "Халиджи поп (диалект от Залива)": "بوب خليجي", "Ливански поп (ливански диалект)": "بوب لبناني", "Арабска романтична балада (египетски диалект)": "رومانسي مصري", "Египетска шаби (весела народна градска музика, египетски диалект)": "شعبي مصري", "Дабке (левантинска танцова музика, левантински диалект)": "دبكة شامية", "Арабска сватбена зафа (шествие с барабани, левантински диалект)": "زفّة شامية", "Шейла (напевна поезия с ритъм, диалект от Залива)": "شيلة خليجية", "Тараб (класическа арабска песен с уд и канун, книжовен арабски)": "طرب بالفصحى", "Рап / Хип-хоп (египетски диалект)": "راب مصري", "Махраганат (египетска електронна парти музика, египетски диалект)": "مهرجانات مصرية", "Детска песен (лек книжовен арабски)": "أغنية أطفال" },
  t: {
    "Order a song | Pesenta": "اطلبوا أغنيتكم | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "بضعة أسئلة قصيرة ويكتمل طلبكم: \u206619,90 €\u2069، والأغنية جاهزة خلال 24 ساعة من الدفع أو نعيد إليكم المبلغ.",
    "Skip to content": "انتقل إلى المحتوى", "Hear samples": "استمعوا إلى مثال", "Pesenta — home": "{MARKA} – الصفحة الرئيسية",
    "Back to the home page": "العودة إلى الصفحة الرئيسية", "Back": "رجوع", "Progress": "التقدّم", "1 of 9": "1 من 9", "of": "من",
    "Ready within 24 hours — or your money back": "جاهزة خلال 24 ساعة من الدفع، أو نعيد إليكم المبلغ",
    "One revision is free": "تصحيح واحد مجاني",
    "A free photo collage with the song": "مع الأغنية ملصق من الصور مجانًا",
    "Your song": "أغنيتكم", "It comes together as you answer": "تكتمل مع كل إجابة",

    "Who is the song for?": "لمن الأغنية؟", "Who is it for?": "لمن هي؟", "Pick one and we'll go on.": "اختاروا واحدًا لننتقل إلى السؤال التالي.",
    "Partner": "زوج / زوجة", "Mom / Dad": "أمي / أبي", "Friend": "صديق / صديقة", "Sibling": "أخ / أخت", "Grandparent": "جدّي / جدّتي",
    "Son / Daughter": "ابن / ابنة", "Coworker": "زميل / زميلة", "For me": "لي أنا", "Boss": "مدير / مديرة", "Godparent": "عرّاب / عرّابة",
    "Teacher": "معلّم / معلّمة", "Best man / Maid of honour": "إشبين / وصيفة", "Hunter": "صيّاد / صيّادة", "Coach": "مدرّب / مدرّبة", "Someone else": "شخص آخر",

    "What's their name?": "ما اسم الشخص؟", "What's your name?": "ما اسمكم؟",
    "A name or a nickname — the way it should sound in the song.": "الاسم أو اسم الدلع كما تريدون سماعه في الأغنية.",
    "e.g. Sam, Grandma Rose": "مثلًا: كريم، ستّي سعاد",

    "What's the occasion?": "ما المناسبة؟",
    "Christmas": "عيد الميلاد المجيد", "Birthday": "عيد ميلاد", "Anniversary": "ذكرى زواج", "Wedding": "زفاف", "Milestone": "عيد ميلاد مميّز", "Milestone birthday": "عيد ميلاد مميّز",
    "Love": "بوح بالحب", "Declaration of love": "بوح بالحب", "New baby": "مولود جديد", "Just for fun": "بلا مناسبة", "Just for fun / surprise": "بلا مناسبة / مفاجأة",
    "New Year": "رأس السنة", "Valentine's": "عيد الحب", "Valentine's Day": "عيد الحب", "Graduation": "تخرّج", "Bachelor party": "وداع عزوبية العريس", "Bachelorette party": "وداع عزوبية العروس",
    "Christening": "معمودية", "Retirement": "تقاعد", "Engagement": "خطوبة", "Prom / school graduation": "تخرّج من المدرسة", "18th birthday": "بلوغ 18 عامًا",
    "Company event": "حفل شركة", "Housewarming": "بيت جديد", "Something else": "مناسبة أخرى", "More occasions": "مناسبات أكثر",

    "What mood?": "ما أجواء الأغنية؟", "How it should feel when they hear it.": "أي إحساس تريدون أن تتركه عند سماعها؟",
    "Upbeat": "مرحة", "Touching": "مؤثّرة", "Romantic": "رومانسية", "Funny": "مضحكة", "Epic": "ملحمية", "Nostalgic": "فيها حنين",

    "Who should sing?": "من يغنّي؟", "You can just go on — we'll choose.": "يمكنكم المتابعة مباشرة، وعندها نختار نحن.",
    "You choose": "لا فرق", "Male voice": "صوت رجل", "Female voice": "صوت امرأة", "Duet": "ثنائي",

    "What style of music?": "ما أسلوب الموسيقى؟", "Up to two styles. Not sure? Leave it to us.": "أسلوبان على الأكثر. لستم متأكدين؟ اتركوا الاختيار لنا.", "More styles": "أساليب أكثر",

    "Tell us about them": "احكوا لنا عن الشخص", "Tell us about": "احكوا لنا عن {x}", "Tell us about yourself": "احكوا لنا عن أنفسكم",
    "Three or four sentences are enough. Write the way you talk.": "تكفي ثلاث جمل أو أربع. اكتبوا كما تتكلمون.",
    "How you met": "كيف تعارفتم", "What they love": "ما يحبّه", "A funny moment": "موقف طريف", "Nickname or catchphrase": "لقب أو عبارة محببة",
    "What you're thankful for": "على ماذا تشكرونه", "Be sure to mention": "لا بدّ من ذكره", "Don't mention": "لا تذكروه",
    "We met …": "تعارفنا", "More than anything they love …": "أكثر ما يحبّه:", "The funniest thing that happened to us was …": "أطرف موقف حدث لنا:",
    "Everyone knows them for …": "عبارته التي يعرفها الجميع:", "I want to say thank you for …": "أريد أن أقول شكرًا على", "Be sure to mention …": "أرجو أن تذكروا:", "Please don't mention …": "أرجو ألا تذكروا:",
    "Moments, in-jokes, memories…": "مواقف، ونكات لا يفهمها غيركم، وذكريات…",
    "Say it out loud": "احكوا بصوتكم", "You talk — your words appear in the box above.": "أنتم تتكلمون، وكلماتكم تظهر في الخانة أعلاه.", "Delete the recording": "حذف التسجيل",
    "Record again": "تسجيل من جديد", "Stop recording": "إيقاف التسجيل",
    "Done. Check the text above — you can keep editing it.": "تم. راجعوا النص أعلاه، ويمكنكم مواصلة تعديله.",
    "The recording is ready (# KB) and travels with your order.": "التسجيل جاهز (\u2066# KB\u2069) وسيُرسل مع الطلب.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "الإملاء الصوتي غير مسموح به، لكن التسجيل مستمر. ويمكنكم الكتابة بدلًا من ذلك.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "نحن نستمع. خذوا وقتكم، واضغطوا على «إيقاف التسجيل» عندما تنتهون.",
    "Recording your voice. For automatic text use Chrome — or type the story.": "نسجّل صوتكم الآن. لتحويل الكلام إلى نص تلقائيًا استخدموا Chrome، أو اكتبوا القصة.",
    "No access to the microphone. Allow it in your browser or type the story.": "لا يمكن الوصول إلى الميكروفون. اسمحوا به في المتصفح أو اكتبوا القصة.",
    "Recording deleted. Record again or type the story.": "حُذف التسجيل. سجّلوا من جديد أو اكتبوا القصة.",

    "Got any photos?": "هل لديكم صور؟", "Every song comes with a free photo collage. With your photos it becomes personal.": "مع كل أغنية ملصق من الصور مجانًا. وبصوركم يصبح خاصًا بكم.",
    "Add photos": "إضافة صور", "Add more": "إضافة المزيد", "Up to 30 photos from your phone — of the person or the group. Optional.": "حتى 30 صورة من الهاتف، للشخص أو للمجموعة. اختياري.",
    "Photo": "صورة", "Remove photo": "حذف الصورة", "# photo, # KB — they travel with your order.": "عدد الصور: #، الحجم: \u2066# KB\u2069، وستُرسل مع الطلب.", "# photos, # KB — they travel with your order.": "عدد الصور: #، الحجم: \u2066# KB\u2069، وستُرسل مع الطلب.",
    "JPG or PNG from your phone — we resize them for you.": "صور JPG أو PNG من الهاتف، ونحن نصغّر حجمها.", "Up to # photos — we took the first #.": "الحد الأقصى للصور: #. عدد الصور التي أخذناها من البداية: #.",
    "“{f}” won't open or is over # MB — try another one.": "تعذّر فتح «\u2066{f}\u2069» أو أن حجمه يتجاوز \u2066# MB\u2069. يُرجى اختيار صورة أخرى.",

    "Where should we send it?": "إلى أين نرسل الأغنية؟", "The song arrives in your inbox.": "تصلكم الأغنية بالبريد الإلكتروني.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>تصلكم خلال 24 ساعة من الدفع، أو نعيد إليكم المبلغ.</strong> هل هناك ما لا يناسبكم؟ تصحيح واحد مجاني.",
    "One last thing: what should we sing about?": "بقي سؤال واحد: عمّ تتحدث الأغنية؟", "One or two sentences are enough.": "تكفي جملة أو جملتان.",
    "Email": "البريد الإلكتروني", "Your name (optional)": "اسمكم (اختياري)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "تكون الأغاني أجمل كلما زادت التفاصيل. أضيفوا جملة أو اثنتين، أو اضغطوا مرة أخرى للحصول على المقطع المجاني.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "يُرجى كتابة جملة واحدة على الأقل عن الشخص. وإن كنتم تفضّلون إرسالها لاحقًا فاضغطوا على زر الدفع مرة أخرى.",
    "Enter a valid email — that's where the song arrives.": "يُرجى التحقق من البريد الإلكتروني، فإليه سنرسل الأغنية.",
    "Please tick the box to agree to the Terms — we can't start without it.": "يُرجى الموافقة على الشروط للانتقال إلى الدفع.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "الموسيقى والصوت من إنتاج الذكاء الاصطناعي، ويساعدنا أيضًا في كتابة الكلمات. أما الأساس فهو قصتكم.",
    "Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href=\"mailto:sales@pesenta.bg\">sales@pesenta.bg</a> · <a href=\"tel:+359899456326\">+359 899 456 326</a> · <a href=\"/en/privacy.html#cookies\">Cookies</a>": "Pesenta.bg – \u2066BAUFIZIK EOOD („БАУФИЗИК“ ЕООД)\u2069، رقم الشركة 207427793، فيليكو تارنوفو، بلغاريا · <a href=\"mailto:sales@pesenta.bg\">sales@pesenta.bg</a> · <a href=\"/en/privacy.html#cookies\">Cookies</a>",
    "For": "لمن", "Occasion": "المناسبة", "Sound": "الموسيقى", "style of our choice": "أسلوب نختاره نحن", "other": "غير ذلك",
    "Custom song": "أغنية خاصة", "Total": "المجموع", "Paid when you order — receipt by email right away": "الدفع عند الطلب، ويصلكم الإيصال فورًا بالبريد الإلكتروني",

    "Next": "التالي", "Next →": "التالي ←", "Skip": "تخطّي", "Pay": "ادفعوا {x}", "Continue to payment": "إلى الدفع", "Not sure yet? Hear a free sample first": "أريد أولًا مقطعًا مجانيًا",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>\u206619,90 €\u2069</b> · خلال 24 ساعة من الدفع أو نعيد إليكم المبلغ",
    "Secure payment by Stripe. We never see your card details.": "دفع آمن عبر Stripe. لا نرى بيانات بطاقتكم أبدًا.",
    "Sending…": "جارٍ الإرسال…", "Uploading photos…": "جارٍ رفع الصور…", "Uploading your recording…": "جارٍ رفع التسجيل…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "تعذّر إرسال الطلب. يُرجى المحاولة مرة أخرى بعد قليل أو مراسلتنا على sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "لا يمكن الوصول إلى خادم الطلبات الآن. إجاباتكم محفوظة على هذا الجهاز، فحاولوا مرة أخرى بعد دقيقة.",
    "Or send the order from your email app →": "أو أرسلوا الطلب من تطبيق البريد الإلكتروني ←", "Download your recording to send it yourself →": "نزّلوا التسجيل وأرسلوه بأنفسكم ←",

    "Your request is in": "وصلتنا قصتكم",
    "We'll make your song and email the chorus, up to 30 seconds, to <strong id=\"otkas-email\"></strong>. If you can't find it, check your spam folder.": "سنصنع أغنيتكم ونرسل اللازمة، حتى 30 ثانية، إلى <strong id=\"otkas-email\"></strong>. إن لم تجدوا الرسالة فابحثوا أيضًا في مجلد الرسائل غير المرغوب فيها.",
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "لا تريدون الانتظار؟ ادفعوا الآن، وستصلكم الأغنية كاملة خلال 24 ساعة.",
    "<a class=\"btn btn-primary\" id=\"otkas-kasa\" href=\"./\">Pay now · €19.90</a>": "<a class=\"btn btn-primary\" id=\"otkas-kasa\" href=\"./\">إلى الدفع · \u206619,90 €\u2069</a>",
    "The free sample is the chorus of your own song, one per email address. Questions? Email <a href=\"mailto:sales@pesenta.bg\">sales@pesenta.bg</a>.": "المقطع المجاني هو لازمة أغنيتكم، ومقطع واحد لكل بريد إلكتروني. لديكم أسئلة؟ راسلونا على <a href=\"mailto:sales@pesenta.bg\">sales@pesenta.bg</a>.",
    "We've got your story": "وصلتنا قصتكم",
    "Your story reached us. Card payment isn't available right now — we'll email you a payment link shortly. The song is ready within 24 hours after payment.<span id=\"success-eta\" hidden></span>": "قصتكم وصلت إلينا. الدفع غير متاح الآن، وسنرسل إليكم قريبًا رابط الدفع بالبريد الإلكتروني. تكون الأغنية جاهزة خلال 24 ساعة من الدفع.<span id=\"success-eta\" hidden></span>",
    "Questions? Email <a href=\"mailto:sales@pesenta.bg\">sales@pesenta.bg</a>.": "لديكم أسئلة؟ راسلونا على <a href=\"mailto:sales@pesenta.bg\">sales@pesenta.bg</a>.",
    "<a class=\"btn btn-ghost\" href=\"./\">← Back to the home page</a>": "<a class=\"btn btn-ghost\" href=\"./\">→ العودة إلى الصفحة الرئيسية</a>",
    "My orders": "طلباتي", "Received": "وصل الطلب", "Done": "تم", "Close": "إغلاق",
    "A song for": "أغنية إلى {x}", "A song for you": "أغنية لكم"
  }
};
