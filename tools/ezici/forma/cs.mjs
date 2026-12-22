// Чешки: на „vy“, като /cs/. (22.12.2026) Формата с плочки, /cs/order.html; образецът е de.mjs.
// Ключът е английският надпис от en/order.html или от order.js / forma.js; „#“ е число, „{x}“ — името или цената.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Чешки", locale: "cs-CZ", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici/cs.mjs */
  kusi: { "Детска песен": "Dětská" },
  t: {
    "Order a song | Pesenta": "Objednat písničku | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Pár krátkých otázek a písnička je objednaná: 19,90 €, hotová do 24 hodin od zaplacení, jinak vrátíme peníze.",
    "Skip to content": "Přeskočit na obsah", "Hear samples": "Poslechnout ukázku", "Pesenta — home": "{MARKA} – úvod",
    "Back to the home page": "Zpět na úvod", "Back": "Zpět", "Progress": "Průběh", "1 of 9": "1 z 9", "of": "z",
    "Ready within 24 hours — or your money back": "Hotová do 24 hodin od zaplacení, jinak vrátíme peníze",
    "One revision is free": "Jedna oprava je zdarma",
    "A free photo collage with the song": "K písničce zdarma koláž z fotek",
    "Your song": "Vaše písnička", "It comes together as you answer": "Skládá se s každou odpovědí",

    "Who is the song for?": "Pro koho je písnička?", "Who is it for?": "Pro koho je?", "Pick one and we'll go on.": "Stačí vybrat a jdeme dál.",
    "Partner": "Partner / Partnerka", "Mom / Dad": "Máma / Táta", "Friend": "Kamarád / Kamarádka", "Sibling": "Bratr / Sestra", "Grandparent": "Babička / Děda",
    "Son / Daughter": "Syn / Dcera", "Coworker": "Kolega / Kolegyně", "For me": "Pro mě", "Boss": "Šéf / Šéfová", "Godparent": "Kmotr / Kmotra",
    "Teacher": "Učitel / Učitelka", "Best man / Maid of honour": "Svědek / Svědkyně", "Hunter": "Myslivec", "Coach": "Trenér / Trenérka", "Someone else": "Někdo jiný",

    "What's their name?": "Jak se jmenuje?", "What's your name?": "Jak se jmenujete?",
    "A name or a nickname — the way it should sound in the song.": "Jméno nebo přezdívka, tak jak se má v písničce zpívat.",
    "e.g. Sam, Grandma Rose": "např. Jarda, babička Věra",

    "What's the occasion?": "Jaká je příležitost?",
    "Christmas": "Vánoce", "Birthday": "Narozeniny", "Anniversary": "Výročí", "Wedding": "Svatba", "Milestone": "Kulatiny", "Milestone birthday": "Kulatiny",
    "Love": "Vyznání lásky", "Declaration of love": "Vyznání lásky", "New baby": "Narození miminka", "Just for fun": "Jen tak", "Just for fun / surprise": "Jen tak / překvapení",
    "New Year": "Nový rok", "Valentine's": "Valentýn", "Valentine's Day": "Valentýn", "Graduation": "Promoce", "Bachelor party": "Rozlučka ženicha", "Bachelorette party": "Rozlučka nevěsty",
    "Christening": "Křtiny", "Retirement": "Odchod do důchodu", "Engagement": "Zásnuby", "Prom / school graduation": "Maturita", "18th birthday": "18. narozeniny",
    "Company event": "Firemní akce", "Housewarming": "Kolaudace", "Something else": "Jiná příležitost", "More occasions": "Další příležitosti",

    "What mood?": "Jaká nálada?", "How it should feel when they hear it.": "Jak má písnička při poslechu působit?",
    "Upbeat": "Veselá", "Touching": "Dojemná", "Romantic": "Romantická", "Funny": "Vtipná", "Epic": "Epická", "Nostalgic": "Nostalgická",

    "Who should sing?": "Kdo má zpívat?", "You can just go on — we'll choose.": "Můžete jít rovnou dál, hlas pak vybereme my.",
    "You choose": "Nechám na vás", "Male voice": "Muž", "Female voice": "Žena", "Duet": "Duet",

    "What style of music?": "Jaký hudební styl?", "Up to two styles. Not sure? Leave it to us.": "Nejvýše dva styly. Nevíte? Nechte to na nás.", "More styles": "Další styly",

    "Tell us about them": "Povězte nám o tom člověku", "Tell us about": "Povězte nám, kdo je {x}", "Tell us about yourself": "Povězte nám o sobě",
    "Three or four sentences are enough. Write the way you talk.": "Stačí tři čtyři věty. Pište tak, jak mluvíte.",
    "How you met": "Odkud se znáte", "What they love": "Co má nejradši", "A funny moment": "Něco veselého", "Nickname or catchphrase": "Přezdívka nebo hláška",
    "What you're thankful for": "Za co chcete poděkovat", "Be sure to mention": "Určitě zmínit", "Don't mention": "Nezmiňovat",
    "We met …": "Známe se", "More than anything they love …": "Největší vášeň:", "The funniest thing that happened to us was …": "Nejveselejší věc, která se nám stala:",
    "Everyone knows them for …": "Všichni znají tuhle hlášku:", "I want to say thank you for …": "Chci poděkovat za", "Be sure to mention …": "Určitě prosím zmiňte:", "Please don't mention …": "Prosím, nezmiňujte:",
    "Moments, in-jokes, memories…": "Zážitky, vaše vtípky, vzpomínky…",
    "Say it out loud": "Raději to řeknu nahlas", "You talk — your words appear in the box above.": "Vy mluvíte a slova se objevují v poli nahoře.", "Delete the recording": "Smazat nahrávku",
    "Record again": "Nahrát znovu", "Stop recording": "Ukončit nahrávání",
    "Done. Check the text above — you can keep editing it.": "Hotovo. Přečtěte si text nahoře, můžete ho ještě upravit.",
    "The recording is ready (# KB) and travels with your order.": "Nahrávka je hotová (# KB) a odešle se s objednávkou.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Diktování není povolené, ale nahrávání běží. Nebo to prostě napište.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Posloucháme, nespěchejte. Na konci klepněte na „Ukončit nahrávání“.",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Nahráváme váš hlas. Automatický přepis funguje v Chromu, jinak příběh napište.",
    "No access to the microphone. Allow it in your browser or type the story.": "Mikrofon není přístupný. Povolte ho v prohlížeči, nebo příběh napište.",
    "Recording deleted. Record again or type the story.": "Nahrávka je smazaná. Nahrajte ji znovu, nebo příběh napište.",

    "Got any photos?": "Máte fotky?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Ke každé písničce patří zdarma koláž z fotek. S vašimi fotkami bude osobní.",
    "Add photos": "Přidat fotky", "Add more": "Přidat další", "Up to 30 photos from your phone — of the person or the group. Optional.": "Až 30 fotek z mobilu, toho člověka nebo celé party. Nepovinné.",
    "Photo": "Fotka", "Remove photo": "Odebrat: fotka", "# photo, # KB — they travel with your order.": "# fotka, # KB, odešle se s objednávkou.", "# photos, # KB — they travel with your order.": "Fotky: #, celkem # KB, odešlou se s objednávkou.",
    "JPG or PNG from your phone — we resize them for you.": "JPG nebo PNG z mobilu, zmenšíme je za vás.", "Up to # photos — we took the first #.": "Nejvyšší počet fotek je #. Přidali jsme prvních #.",
    "“{f}” won't open or is over # MB — try another one.": "Soubor „{f}“ nejde otevřít nebo má přes # MB. Zkuste prosím jinou fotku.",

    "Where should we send it?": "Kam ji máme poslat?", "The song arrives in your inbox.": "Písnička přijde e-mailem.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>U vás do 24 hodin od zaplacení, jinak vrátíme peníze.</strong> Něco nesedí? Jedna oprava je zdarma.",
    "One last thing: what should we sing about?": "Ještě poslední věc: o čem má písnička být?", "One or two sentences are enough.": "Stačí jedna dvě věty.",
    "Email": "E-mail", "Your name (optional)": "Vaše jméno (nepovinné)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Písničky jsou nejhezčí, když víme víc. Přidejte větu nebo dvě, nebo klepněte znovu a ukázku pošleme.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Napište o tom člověku aspoň jednu větu. Pokud ji raději pošlete později, klepněte znovu na tlačítko platby.",
    "Enter a valid email — that's where the song arrives.": "Zkontrolujte prosím e-mail: na něj přijde písnička.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Chcete-li pokračovat k platbě, zaškrtněte souhlas s podmínkami.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "Hudbu a hlas vytváří umělá inteligence a pomáhá nám i s textem. Základem je váš příběh.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      "Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), reg. č. 207427793, Veliko Tarnovo, Bulharsko · " + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Pro koho", "Occasion": "Příležitost", "Sound": "Hudba", "style of our choice": "styl vybereme my", "other": "jiný",
    "Custom song": "Písnička na míru", "Total": "Celkem", "Paid when you order — receipt by email right away": "Platí se při objednávce, účtenka přijde hned e-mailem",

    "Next": "Dál", "Next →": "Dál →", "Skip": "Přeskočit", "Pay": "Zaplatit {x}", "Continue to payment": "K platbě", "Not sure yet? Hear a free sample first": "Nejdřív si chci zdarma poslechnout ukázku",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · do 24 hodin od zaplacení, jinak vrátíme peníze",
    "Secure payment by Stripe. We never see your card details.": "Bezpečná platba přes Stripe. Údaje o vaší kartě nikdy neuvidíme.",
    "Sending…": "Odesíláme…", "Uploading photos…": "Nahráváme fotky…", "Uploading your recording…": "Odesíláme nahrávku…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Objednávku se nepodařilo odeslat. Zkuste to prosím za chvíli znovu nebo nám napište na sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Server teď neodpovídá. Vaše odpovědi jsou uložené v tomto zařízení, zkuste to za minutu znovu.",
    "Or send the order from your email app →": "Nebo pošlete objednávku ze své e-mailové aplikace →", "Download your recording to send it yourself →": "Stáhnout nahrávku a poslat ji e-mailem →",

    "Your request is in": "Váš příběh už máme",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Uděláme vaši písničku a refrén, nejvýše 30 sekund, pošleme na <strong id="otkas-email"></strong>. Pokud e-mail nenajdete, podívejte se i do spamu.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Nechcete čekat? Zaplaťte teď a celou písničku budete mít do 24 hodin.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">K platbě · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Ukázka zdarma je refrén vaší vlastní písničky, jedna na e-mailovou adresu. Máte otázky? Napište nám na " + MAIL + ".",
    "We've got your story": "Váš příběh už máme",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Váš příběh k nám dorazil. Platba teď není dostupná, brzy vám e-mailem pošleme odkaz k zaplacení. Písnička bude hotová do 24 hodin od zaplacení.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Máte otázky? Napište nám na " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Zpět na úvod</a>',
    "My orders": "Moje objednávky", "Received": "Přijatá", "Done": "Hotovo", "Close": "Zavřít",
    "A song for": "Písnička: {x}", "A song for you": "Písnička pro vás"
  }
};
