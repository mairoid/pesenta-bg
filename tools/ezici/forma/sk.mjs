// Словашки: на „vy“, като /sk/. (22.12.2026) Формата с плочки, /sk/order.html; образецът е de.mjs.
// Ключът е английският надпис от en/order.html или от order.js / forma.js; „#“ е число, „{x}“ — името или цената.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Словашки", locale: "sk-SK", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici/sk.mjs */
  kusi: { "Детска песен": "Detská" },
  t: {
    "Order a song | Pesenta": "Objednať pieseň | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Pár krátkych otázok a pieseň je objednaná: 19,90 €, hotová do 24 hodín od zaplatenia, inak vrátime peniaze.",
    "Skip to content": "Preskočiť na obsah", "Hear samples": "Vypočuť ukážku", "Pesenta — home": "{MARKA} – úvod",
    "Back to the home page": "Späť na úvod", "Back": "Späť", "Progress": "Priebeh", "1 of 9": "1 z 9", "of": "z",
    "Ready within 24 hours — or your money back": "Hotová do 24 hodín od zaplatenia, inak vrátime peniaze",
    "One revision is free": "Jedna oprava je zadarmo",
    "A free photo collage with the song": "K piesni zadarmo koláž z fotiek",
    "Your song": "Vaša pieseň", "It comes together as you answer": "Skladá sa s každou odpoveďou",

    "Who is the song for?": "Pre koho je pieseň?", "Who is it for?": "Pre koho je?", "Pick one and we'll go on.": "Stačí vybrať a ideme ďalej.",
    "Partner": "Partner / Partnerka", "Mom / Dad": "Mama / Otec", "Friend": "Kamarát / Kamarátka", "Sibling": "Brat / Sestra", "Grandparent": "Babka / Dedko",
    "Son / Daughter": "Syn / Dcéra", "Coworker": "Kolega / Kolegyňa", "For me": "Pre mňa", "Boss": "Šéf / Šéfka", "Godparent": "Krstný / Krstná",
    "Teacher": "Učiteľ / Učiteľka", "Best man / Maid of honour": "Svedok / Svedkyňa", "Hunter": "Poľovník", "Coach": "Tréner / Trénerka", "Someone else": "Niekto iný",

    "What's their name?": "Ako sa volá?", "What's your name?": "Ako sa voláte?",
    "A name or a nickname — the way it should sound in the song.": "Meno alebo prezývka, tak ako sa má v piesni spievať.",
    "e.g. Sam, Grandma Rose": "napr. Fero, babka Anka",

    "What's the occasion?": "Aká je príležitosť?",
    "Christmas": "Vianoce", "Birthday": "Narodeniny", "Anniversary": "Výročie", "Wedding": "Svadba", "Milestone": "Okrúhle narodeniny", "Milestone birthday": "Okrúhle narodeniny",
    "Love": "Vyznanie lásky", "Declaration of love": "Vyznanie lásky", "New baby": "Narodenie bábätka", "Just for fun": "Len tak", "Just for fun / surprise": "Len tak / prekvapenie",
    "New Year": "Nový rok", "Valentine's": "Valentín", "Valentine's Day": "Valentín", "Graduation": "Promócie", "Bachelor party": "Rozlúčka ženícha", "Bachelorette party": "Rozlúčka nevesty",
    "Christening": "Krstiny", "Retirement": "Odchod do dôchodku", "Engagement": "Zásnuby", "Prom / school graduation": "Maturita", "18th birthday": "18. narodeniny",
    "Company event": "Firemná akcia", "Housewarming": "Kolaudácia", "Something else": "Iná príležitosť", "More occasions": "Ďalšie príležitosti",

    "What mood?": "Aká nálada?", "How it should feel when they hear it.": "Ako má pieseň pri počúvaní pôsobiť?",
    "Upbeat": "Veselá", "Touching": "Dojímavá", "Romantic": "Romantická", "Funny": "Vtipná", "Epic": "Epická", "Nostalgic": "Nostalgická",

    "Who should sing?": "Kto má spievať?", "You can just go on — we'll choose.": "Môžete ísť rovno ďalej, hlas potom vyberieme my.",
    "You choose": "Nechám na vás", "Male voice": "Muž", "Female voice": "Žena", "Duet": "Duet",

    "What style of music?": "Aký hudobný štýl?", "Up to two styles. Not sure? Leave it to us.": "Najviac dva štýly. Neviete? Nechajte to na nás.", "More styles": "Ďalšie štýly",

    "Tell us about them": "Povedzte nám o tom človeku", "Tell us about": "Povedzte nám, kto je {x}", "Tell us about yourself": "Povedzte nám o sebe",
    "Three or four sentences are enough. Write the way you talk.": "Stačia tri-štyri vety. Píšte tak, ako hovoríte.",
    "How you met": "Odkiaľ sa poznáte", "What they love": "Čo má najradšej", "A funny moment": "Niečo veselé", "Nickname or catchphrase": "Prezývka alebo hláška",
    "What you're thankful for": "Za čo chcete poďakovať", "Be sure to mention": "Určite spomenúť", "Don't mention": "Nespomínať",
    "We met …": "Poznáme sa", "More than anything they love …": "Najväčšia vášeň:", "The funniest thing that happened to us was …": "Najveselšia vec, ktorá sa nám stala:",
    "Everyone knows them for …": "Všetci poznajú túto hlášku:", "I want to say thank you for …": "Chcem sa poďakovať za", "Be sure to mention …": "Určite, prosím, spomeňte:", "Please don't mention …": "Prosím, nespomínajte:",
    "Moments, in-jokes, memories…": "Zážitky, vaše vtipy, spomienky…",
    "Say it out loud": "Radšej to poviem nahlas", "You talk — your words appear in the box above.": "Vy hovoríte a slová sa objavujú v poli hore.", "Delete the recording": "Vymazať nahrávku",
    "Record again": "Nahrať znova", "Stop recording": "Ukončiť nahrávanie",
    "Done. Check the text above — you can keep editing it.": "Hotovo. Prečítajte si text hore, môžete ho ešte upraviť.",
    "The recording is ready (# KB) and travels with your order.": "Nahrávka je hotová (# KB) a odošle sa s objednávkou.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Diktovanie nie je povolené, ale nahrávanie beží. Alebo to jednoducho napíšte.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Počúvame, neponáhľajte sa. Na konci ťuknite na „Ukončiť nahrávanie“.",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Nahrávame váš hlas. Automatický prepis funguje v prehliadači Chrome, inak príbeh napíšte.",
    "No access to the microphone. Allow it in your browser or type the story.": "Mikrofón nie je prístupný. Povoľte ho v prehliadači alebo príbeh napíšte.",
    "Recording deleted. Record again or type the story.": "Nahrávka je vymazaná. Nahrajte ju znova alebo príbeh napíšte.",

    "Got any photos?": "Máte fotky?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Ku každej piesni patrí zadarmo koláž z fotiek. S vašimi fotkami bude osobná.",
    "Add photos": "Pridať fotky", "Add more": "Pridať ďalšie", "Up to 30 photos from your phone — of the person or the group. Optional.": "Najviac 30 fotiek z mobilu, toho človeka alebo celej partie. Nepovinné.",
    "Photo": "Fotka", "Remove photo": "Odstrániť: fotka", "# photo, # KB — they travel with your order.": "# fotka, # KB, odošle sa s objednávkou.", "# photos, # KB — they travel with your order.": "Fotky: #, spolu # KB, odošlú sa s objednávkou.",
    "JPG or PNG from your phone — we resize them for you.": "JPG alebo PNG z mobilu, zmenšíme ich za vás.", "Up to # photos — we took the first #.": "Najvyšší počet fotiek je #. Pridali sme prvých #.",
    "“{f}” won't open or is over # MB — try another one.": "Súbor „{f}“ sa nedá otvoriť alebo má viac ako # MB. Skúste, prosím, inú fotku.",

    "Where should we send it?": "Kam ju máme poslať?", "The song arrives in your inbox.": "Pieseň príde e-mailom.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>U vás do 24 hodín od zaplatenia, inak vrátime peniaze.</strong> Niečo nesedí? Jedna oprava je zadarmo.",
    "One last thing: what should we sing about?": "Ešte posledná vec: o čom má pieseň byť?", "One or two sentences are enough.": "Stačí jedna-dve vety.",
    "Email": "E-mail", "Your name (optional)": "Vaše meno (nepovinné)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Piesne sú najkrajšie, keď vieme viac. Pridajte vetu či dve, alebo ťuknite znova a úryvok pošleme.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Napíšte o tom človeku aspoň jednu vetu. Ak ju radšej pošlete neskôr, ťuknite znova na tlačidlo platby.",
    "Enter a valid email — that's where the song arrives.": "Skontrolujte e-mail: naň príde pieseň.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Ak chcete pokračovať k platbe, označte súhlas s podmienkami.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "Hudbu a hlas vytvára umelá inteligencia a pomáha nám aj pri texte. Základom je váš príbeh.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      "Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), reg. č. 207427793, Veliko Tarnovo, Bulharsko · " + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Pre koho", "Occasion": "Príležitosť", "Sound": "Hudba", "style of our choice": "štýl vyberieme my", "other": "iný",
    "Custom song": "Pieseň na mieru", "Total": "Spolu", "Paid when you order — receipt by email right away": "Platí sa pri objednávke, doklad príde hneď e-mailom",

    "Next": "Ďalej", "Next →": "Ďalej →", "Skip": "Preskočiť", "Pay": "Zaplatiť {x}", "Continue to payment": "K platbe", "Not sure yet? Hear a free sample first": "Najprv si chcem zadarmo vypočuť úryvok",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · do 24 hodín od zaplatenia, inak vrátime peniaze",
    "Secure payment by Stripe. We never see your card details.": "Bezpečná platba cez Stripe. Údaje o vašej karte nikdy neuvidíme.",
    "Sending…": "Odosielame…", "Uploading photos…": "Nahrávame fotky…", "Uploading your recording…": "Odosielame nahrávku…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Objednávku sa nepodarilo odoslať. Skúste to o chvíľu znova alebo nám napíšte na sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Server teraz neodpovedá. Vaše odpovede sú uložené v tomto zariadení, skúste to o minútu znova.",
    "Or send the order from your email app →": "Alebo pošlite objednávku zo svojej e-mailovej aplikácie →", "Download your recording to send it yourself →": "Stiahnuť nahrávku a poslať ju e-mailom →",

    "Your request is in": "Váš príbeh je u nás",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Urobíme vašu pieseň a refrén, najviac 30 sekúnd, pošleme na <strong id="otkas-email"></strong>. Ak e-mail nenájdete, pozrite sa aj do spamu.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Nechcete čakať? Zaplaťte teraz a celú pieseň budete mať do 24 hodín.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">K platbe · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Úryvok zadarmo je refrén vašej vlastnej piesne, jeden na e-mailovú adresu. Máte otázky? Napíšte nám na " + MAIL + ".",
    "We've got your story": "Váš príbeh je u nás",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Váš príbeh k nám dorazil. Platba teraz nie je dostupná, čoskoro vám e-mailom pošleme odkaz na zaplatenie. Pieseň bude hotová do 24 hodín od zaplatenia.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Máte otázky? Napíšte nám na " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Späť na úvod</a>',
    "My orders": "Moje objednávky", "Received": "Prijatá", "Done": "Hotovo", "Close": "Zavrieť",
    "A song for": "Pieseň: {x}", "A song for you": "Pieseň pre vás"
  }
};
