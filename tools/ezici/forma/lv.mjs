// Латвийски (22.12.2026): формата с плочки, /lv/order.html. Ключът е английският надпис от en/order.html
// или от order.js / forma.js; „#“ е число, „{x}“ — името (остава в именителен). На „jūs“, като останалата част от /lv/.
// „За кого“ е в дателен (Mammai / tētim), както отговаря на въпроса „Kam dziesma domāta?“.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Латвийски", locale: "lv-LV", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici/lv.mjs */
  kusi: { "Латвийска народна музика (кокле, акордеон)": "Tautiskā garā" },
  t: {
    "Order a song | Pesenta": "Pasūtīt dziesmu | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Daži īsi jautājumi, un dziesma ir pasūtīta: 19,90 €, gatava 24 stundu laikā pēc apmaksas vai atmaksāsim naudu.",
    "Skip to content": "Uz saturu", "Hear samples": "Noklausīties piemēru", "Pesenta — home": "{MARKA} – sākumlapa",
    "Back to the home page": "Uz sākumlapu", "Back": "Atpakaļ", "Progress": "Pasūtījuma gaita", "1 of 9": "1 no 9", "of": "no",
    "Ready within 24 hours — or your money back": "Gatava 24 stundu laikā pēc apmaksas vai atmaksāsim naudu",
    "One revision is free": "Viens labojums bez maksas",
    "A free photo collage with the song": "Fotokolāža pie dziesmas dāvanā",
    "Your song": "Jūsu dziesma", "It comes together as you answer": "Top no jūsu atbildēm",

    "Who is the song for?": "Kam dziesma domāta?", "Who is it for?": "Kam tā domāta?", "Pick one and we'll go on.": "Pieskarieties, un iesim tālāk.",
    "Partner": "Otrajai pusītei", "Mom / Dad": "Mammai / tētim", "Friend": "Draugam / draudzenei", "Sibling": "Brālim / māsai", "Grandparent": "Omītei / opim",
    "Son / Daughter": "Dēlam / meitai", "Coworker": "Kolēģim / kolēģei", "For me": "Man", "Boss": "Priekšniekam", "Godparent": "Krusttēvam / krustmātei",
    "Teacher": "Skolotājai / skolotājam", "Best man / Maid of honour": "Kāzu vedējiem", "Hunter": "Medniekam", "Coach": "Trenerim / trenerei", "Someone else": "Kādam citam",

    "What's their name?": "Kā šo cilvēku sauc?", "What's your name?": "Kā jūs sauc?",
    "A name or a nickname — the way it should sound in the song.": "Vārds vai iesauka tā, kā tas jādzied.",
    "e.g. Sam, Grandma Rose": "piem., Jānis, omīte Anna",

    "What's the occasion?": "Kāds ir notikums?",
    "Christmas": "Ziemassvētki", "Birthday": "Dzimšanas diena", "Anniversary": "Gadadiena", "Wedding": "Kāzas", "Milestone": "Jubileja", "Milestone birthday": "Jubileja",
    "Love": "Mīlestības atzīšanās", "Declaration of love": "Mīlestības atzīšanās", "New baby": "Mazuļa piedzimšana", "Just for fun": "Tāpat vien", "Just for fun / surprise": "Tāpat vien / pārsteigums",
    "New Year": "Jaunais gads", "Valentine's": "Valentīndiena", "Valentine's Day": "Valentīndiena", "Graduation": "Augstskolas izlaidums", "Bachelor party": "Vecpuišu ballīte", "Bachelorette party": "Vecmeitu ballīte",
    "Christening": "Kristības", "Retirement": "Došanās pensijā", "Engagement": "Saderināšanās", "Prom / school graduation": "Skolas izlaidums", "18th birthday": "18. dzimšanas diena",
    "Company event": "Uzņēmuma svētki", "Housewarming": "Sālsmaize", "Something else": "Cits notikums", "More occasions": "Vairāk notikumu",

    "What mood?": "Kāda noskaņa?", "How it should feel when they hear it.": "Kādām izjūtām jārodas, dziesmu klausoties?",
    "Upbeat": "Jautra", "Touching": "Aizkustinoša", "Romantic": "Romantiska", "Funny": "Humorīga", "Epic": "Episka", "Nostalgic": "Nostalģiska",

    "Who should sing?": "Kurš dziedās?", "You can just go on — we'll choose.": "Varat vienkārši iet tālāk, tad izvēlēsimies mēs.",
    "You choose": "Nav svarīgi", "Male voice": "Vīrietis", "Female voice": "Sieviete", "Duet": "Duets",

    "What style of music?": "Kāds mūzikas stils?", "Up to two styles. Not sure? Leave it to us.": "Līdz diviem stiliem. Šaubāties? Atstājiet to mūsu ziņā.", "More styles": "Vairāk stilu",

    "Tell us about them": "Pastāstiet par šo cilvēku", "Tell us about": "{x}: pastāstiet vairāk", "Tell us about yourself": "Pastāstiet par sevi",
    "Three or four sentences are enough. Write the way you talk.": "Pietiks ar trim četriem teikumiem. Rakstiet tā, kā runājat.",
    "How you met": "Kā iepazināties", "What they love": "Kas vislabāk patīk", "A funny moment": "Smieklīgs atgadījums", "Nickname or catchphrase": "Iesauka vai iemīļots teiciens",
    "What you're thankful for": "Par ko esat pateicīgi", "Be sure to mention": "Noteikti pieminēt", "Don't mention": "Nepieminēt",
    "We met …": "Mēs iepazināmies", "More than anything they love …": "Visvairāk pasaulē patīk", "The funniest thing that happened to us was …": "Smieklīgākais, kas ar mums noticis:",
    "Everyone knows them for …": "Visi zina teicienu:", "I want to say thank you for …": "Gribu pateikt paldies par", "Be sure to mention …": "Noteikti pieminiet:", "Please don't mention …": "Lūdzu, nepieminiet:",
    "Moments, in-jokes, memories…": "Atgadījumi, jūsu joki, atmiņas…",
    "Say it out loud": "Pastāstīt balsī", "You talk — your words appear in the box above.": "Jūs runājat, un vārdi parādās laukā augšā.", "Delete the recording": "Dzēst ierakstu",
    "Record again": "Ierakstīt no jauna", "Stop recording": "Beigt ierakstu",
    "Done. Check the text above — you can keep editing it.": "Gatavs. Pārlasiet tekstu augšā, to var labot arī tālāk.",
    "The recording is ready (# KB) and travels with your order.": "Ieraksts ir gatavs (# KB), mēs to saņemsim kopā ar pasūtījumu.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Diktēšana nav atļauta, bet ieraksts notiek. Vai vienkārši uzrakstiet.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Klausāmies, nesteidzieties. Kad esat pabeiguši, pieskarieties „Beigt ierakstu”.",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Ierakstām jūsu balsi. Automātiskais teksts darbojas pārlūkā Chrome, vai uzrakstiet stāstu paši.",
    "No access to the microphone. Allow it in your browser or type the story.": "Nav piekļuves mikrofonam. Atļaujiet to pārlūkā vai uzrakstiet stāstu.",
    "Recording deleted. Record again or type the story.": "Ieraksts izdzēsts. Ierakstiet no jauna vai uzrakstiet stāstu.",

    "Got any photos?": "Vai jums ir fotogrāfijas?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Katrai dziesmai bez maksas izveidojam fotokolāžu. Ar jūsu fotogrāfijām tā kļūs personīga.",
    "Add photos": "Pievienot foto", "Add more": "Pievienot vēl", "Up to 30 photos from your phone — of the person or the group. Optional.": "Līdz 30 foto no telefona: pats cilvēks vai visa kompānija. Nav obligāti.",
    "Photo": "Foto", "Remove photo": "Noņemt foto", "# photo, # KB — they travel with your order.": "# foto, # KB, nosūtīsim kopā ar pasūtījumu.", "# photos, # KB — they travel with your order.": "# foto, # KB, nosūtīsim kopā ar pasūtījumu.",
    "JPG or PNG from your phone — we resize them for you.": "JPG vai PNG no telefona, samazināsim paši.", "Up to # photos — we took the first #.": "Ne vairāk kā # foto. Paņēmām pirmos #.",
    "“{f}” won't open or is over # MB — try another one.": "Fails „{f}” neatveras vai ir lielāks par # MB. Pamēģiniet citu foto.",

    "Where should we send it?": "Uz kurieni nosūtīt dziesmu?", "The song arrives in your inbox.": "Dziesma atnāks uz jūsu e-pastu.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>Jūsu e-pastā 24 stundu laikā pēc apmaksas vai atmaksāsim naudu.</strong> Kaut kas nav tā? Viens labojums ir bez maksas.",
    "One last thing: what should we sing about?": "Un pēdējais: par ko būs dziesma?", "One or two sentences are enough.": "Pietiks ar vienu diviem teikumiem.",
    "Email": "E-pasts", "Your name (optional)": "Jūsu vārds (nav obligāti)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Dziesmas izdodas visskaistākās, ja zinām vairāk. Pievienojiet teikumu vai divus vai pieskarieties vēlreiz, un mēs atsūtīsim fragmentu.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Uzrakstiet par šo cilvēku vismaz vienu teikumu. Ja labāk gribat to atsūtīt vēlāk, vēlreiz pieskarieties apmaksas pogai.",
    "Enter a valid email — that's where the song arrives.": "Pārbaudiet e-pastu: uz to atnāks dziesma.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Lai pārietu uz apmaksu, atzīmējiet, ka piekrītat noteikumiem.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "Mūziku un balsi rada mākslīgais intelekts, un tas mums palīdz arī ar vārdiem. Pamatā ir jūsu stāsts.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      'Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), reģ. nr. 207427793, Veliko Tirnova, Bulgārija · ' + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Kam", "Occasion": "Notikums", "Sound": "Skanējums", "style of our choice": "stils pēc mūsu izvēles", "other": "cita",
    "Custom song": "Dziesma pēc pasūtījuma", "Total": "Kopā", "Paid when you order — receipt by email right away": "Apmaksa pasūtot, pirkuma dokuments uzreiz atnāks e-pastā",

    "Next": "Tālāk", "Next →": "Tālāk →", "Skip": "Izlaist", "Pay": "Samaksāt {x}", "Continue to payment": "Uz apmaksu", "Not sure yet? Hear a free sample first": "Vispirms noklausīties fragmentu bez maksas",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · 24 stundu laikā pēc apmaksas vai atmaksāsim naudu",
    "Secure payment by Stripe. We never see your card details.": "Droša apmaksa ar Stripe. Jūsu kartes datus mēs neredzam.",
    "Sending…": "Sūtām…", "Uploading photos…": "Augšupielādējam foto…", "Uploading your recording…": "Augšupielādējam ierakstu…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Neizdevās nosūtīt pieprasījumu. Pēc brīža mēģiniet vēlreiz vai rakstiet uz sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Serveris pašlaik neatbild. Jūsu atbildes ir saglabātas šajā ierīcē, mēģiniet vēlreiz pēc minūtes.",
    "Or send the order from your email app →": "Vai nosūtīt pasūtījumu no e-pasta lietotnes →", "Download your recording to send it yourself →": "Lejupielādēt ierakstu un nosūtīt to pašiem →",

    "Your request is in": "Jūsu stāstu esam saņēmuši",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Mēs izveidosim jūsu dziesmu un nosūtīsim piedziedājumu, līdz 30 sekundēm, uz <strong id="otkas-email"></strong>. Ja vēstules nav, ieskatieties mēstuļu („Spam”) mapē.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Negribat gaidīt? Apmaksājiet tagad, un visa dziesma būs pie jums 24 stundu laikā.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Uz apmaksu · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Bezmaksas fragments ir jūsu pašu dziesmas piedziedājums, viens uz vienu e-pasta adresi. Ir jautājumi? Rakstiet uz " + MAIL + ".",
    "We've got your story": "Jūsu stāstu esam saņēmuši",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Jūsu stāsts ir pie mums. Apmaksa pašlaik nav pieejama, drīz nosūtīsim uz jūsu e-pastu apmaksas saiti. Dziesma būs gatava 24 stundu laikā pēc apmaksas.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Ir jautājumi? Rakstiet uz " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Uz sākumlapu</a>',
    "My orders": "Mani pasūtījumi", "Received": "Saņemts", "Done": "Gatavs", "Close": "Aizvērt",
    "A song for": "Dziesma: {x}", "A song for you": "Dziesma jums"
  }
};
