// Литовски (22.12.2026): формата с плочки, /lt/order.html. Ключът е английският надпис от en/order.html
// или от order.js / forma.js; „#“ е число, „{x}“ — името (остава в именителен). На „jūs“, като останалата част от /lt/.
// „За кого“ е в дателен (Mamai / tėčiui), както отговаря на въпроса „Kam skirta daina?“.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Литовски", locale: "lt-LT", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici/lt.mjs */
  kusi: { "Литовска танцова песен за празник (фолк-диско с акордеон)": "Šokių muzika" },
  t: {
    "Order a song | Pesenta": "Užsakyti dainą | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Keli trumpi klausimai, ir daina užsakyta: 19,90 €, paruošiame per 24 valandas nuo apmokėjimo arba grąžiname pinigus.",
    "Skip to content": "Pereiti prie turinio", "Hear samples": "Paklausyti pavyzdžio", "Pesenta — home": "{MARKA} – pradžia",
    "Back to the home page": "Į pradžią", "Back": "Atgal", "Progress": "Užsakymo eiga", "1 of 9": "1 iš 9", "of": "iš",
    "Ready within 24 hours — or your money back": "Paruošime per 24 valandas nuo apmokėjimo arba grąžinsime pinigus",
    "One revision is free": "Vienas pataisymas nemokamai",
    "A free photo collage with the song": "Nuotraukų koliažas prie dainos dovanų",
    "Your song": "Jūsų daina", "It comes together as you answer": "Gimsta iš jūsų atsakymų",

    "Who is the song for?": "Kam skirta daina?", "Who is it for?": "Kam ji skirta?", "Pick one and we'll go on.": "Palieskite, ir eisime toliau.",
    "Partner": "Antrajai pusei", "Mom / Dad": "Mamai / tėčiui", "Friend": "Draugui / draugei", "Sibling": "Broliui / sesei", "Grandparent": "Močiutei / seneliui",
    "Son / Daughter": "Sūnui / dukrai", "Coworker": "Kolegai / kolegei", "For me": "Man", "Boss": "Vadovui / vadovei", "Godparent": "Krikšto tėvams",
    "Teacher": "Mokytojui / mokytojai", "Best man / Maid of honour": "Pabroliui / pamergei", "Hunter": "Medžiotojui", "Coach": "Treneriui / trenerei", "Someone else": "Kam nors kitam",

    "What's their name?": "Koks šio žmogaus vardas?", "What's your name?": "Koks jūsų vardas?",
    "A name or a nickname — the way it should sound in the song.": "Vardas arba pravardė, taip, kaip reikia išdainuoti.",
    "e.g. Sam, Grandma Rose": "pvz., Tomas, močiutė Ona",

    "What's the occasion?": "Kokia proga?",
    "Christmas": "Kalėdos", "Birthday": "Gimtadienis", "Anniversary": "Vestuvių metinės", "Wedding": "Vestuvės", "Milestone": "Jubiliejus", "Milestone birthday": "Jubiliejus",
    "Love": "Meilės žodžiai", "Declaration of love": "Meilės prisipažinimas", "New baby": "Kūdikio gimimas", "Just for fun": "Šiaip sau", "Just for fun / surprise": "Šiaip sau / staigmena",
    "New Year": "Naujieji metai", "Valentine's": "Valentino diena", "Valentine's Day": "Valentino diena", "Graduation": "Diplomo įteikimas", "Bachelor party": "Bernvakaris", "Bachelorette party": "Mergvakaris",
    "Christening": "Krikštynos", "Retirement": "Išėjimas į pensiją", "Engagement": "Sužadėtuvės", "Prom / school graduation": "Mokyklos baigimas", "18th birthday": "18-asis gimtadienis",
    "Company event": "Įmonės šventė", "Housewarming": "Įkurtuvės", "Something else": "Kita proga", "More occasions": "Daugiau progų",

    "What mood?": "Kokia nuotaika?", "How it should feel when they hear it.": "Koks jausmas turėtų apimti klausantis dainos?",
    "Upbeat": "Linksma", "Touching": "Jaudinanti", "Romantic": "Romantiška", "Funny": "Juokinga", "Epic": "Didinga", "Nostalgic": "Nostalgiška",

    "Who should sing?": "Kas dainuos?", "You can just go on — we'll choose.": "Galite tiesiog eiti toliau, tada parinksime mes.",
    "You choose": "Nesvarbu", "Male voice": "Vyro balsas", "Female voice": "Moters balsas", "Duet": "Duetas",

    "What style of music?": "Koks muzikos stilius?", "Up to two styles. Not sure? Leave it to us.": "Iki dviejų stilių. Abejojate? Palikite tai mums.", "More styles": "Daugiau stilių",

    "Tell us about them": "Papasakokite apie šį žmogų", "Tell us about": "{x}: papasakokite daugiau", "Tell us about yourself": "Papasakokite apie save",
    "Three or four sentences are enough. Write the way you talk.": "Užteks trijų ar keturių sakinių. Rašykite taip, kaip kalbate.",
    "How you met": "Kaip susipažinote", "What they love": "Ką labiausiai mėgsta", "A funny moment": "Juokingas nutikimas", "Nickname or catchphrase": "Pravardė ar mėgstamas posakis",
    "What you're thankful for": "Už ką dėkojate", "Be sure to mention": "Būtinai paminėti", "Don't mention": "Neminėti",
    "We met …": "Susipažinome", "More than anything they love …": "Labiausiai pasaulyje mėgsta", "The funniest thing that happened to us was …": "Juokingiausia, kas mums nutiko:",
    "Everyone knows them for …": "Visi žino posakį:", "I want to say thank you for …": "Noriu padėkoti už", "Be sure to mention …": "Būtinai paminėkite:", "Please don't mention …": "Prašau neminėti:",
    "Moments, in-jokes, memories…": "Nutikimai, jūsų juokeliai, prisiminimai…",
    "Say it out loud": "Papasakoti balsu", "You talk — your words appear in the box above.": "Jūs kalbate, o žodžiai atsiranda laukelyje viršuje.", "Delete the recording": "Ištrinti įrašą",
    "Record again": "Įrašyti iš naujo", "Stop recording": "Baigti įrašymą",
    "Done. Check the text above — you can keep editing it.": "Paruošta. Peržiūrėkite tekstą viršuje, jį galite taisyti toliau.",
    "The recording is ready (# KB) and travels with your order.": "Įrašas paruoštas (# KB), jį gausime kartu su užsakymu.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Diktuoti neleidžiama, bet įrašymas vyksta. Arba tiesiog parašykite.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Klausomės, neskubėkite. Kai baigsite, palieskite „Baigti įrašymą“.",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Įrašome jūsų balsą. Automatinis tekstas veikia „Chrome“ naršyklėje, arba parašykite istoriją patys.",
    "No access to the microphone. Allow it in your browser or type the story.": "Nėra prieigos prie mikrofono. Leiskite ją naršyklėje arba parašykite istoriją.",
    "Recording deleted. Record again or type the story.": "Įrašas ištrintas. Įrašykite iš naujo arba parašykite istoriją.",

    "Got any photos?": "Turite nuotraukų?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Prie kiekvienos dainos nemokamai sukuriame nuotraukų koliažą. Su jūsų nuotraukomis jis taps asmeniškas.",
    "Add photos": "Pridėti nuotraukų", "Add more": "Pridėti daugiau", "Up to 30 photos from your phone — of the person or the group. Optional.": "Iki 30 nuotraukų iš telefono: paties žmogaus arba visos kompanijos. Neprivaloma.",
    "Photo": "Nuotrauka", "Remove photo": "Pašalinti nuotrauką", "# photo, # KB — they travel with your order.": "Nuotraukų: #, # KB, išsiųsime kartu su užsakymu.", "# photos, # KB — they travel with your order.": "Nuotraukų: #, # KB, išsiųsime kartu su užsakymu.",
    "JPG or PNG from your phone — we resize them for you.": "JPG arba PNG iš telefono, sumažinsime patys.", "Up to # photos — we took the first #.": "Daugiausia nuotraukų: #. Paėmėme pirmąsias #.",
    "“{f}” won't open or is over # MB — try another one.": "Failas „{f}“ neatsidaro arba yra didesnis nei # MB. Pabandykite kitą nuotrauką.",

    "Where should we send it?": "Kur atsiųsti dainą?", "The song arrives in your inbox.": "Dainą gausite el. paštu.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>Gausite per 24 valandas nuo apmokėjimo arba grąžinsime pinigus.</strong> Kažkas ne taip? Vienas pataisymas nemokamas.",
    "One last thing: what should we sing about?": "Ir paskutinis dalykas: apie ką bus daina?", "One or two sentences are enough.": "Užteks vieno ar dviejų sakinių.",
    "Email": "El. paštas", "Your name (optional)": "Jūsų vardas (neprivaloma)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Dainos būna gražiausios, kai žinome daugiau. Pridėkite sakinį ar du arba palieskite dar kartą, ir atsiųsime ištrauką.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Parašykite apie šį žmogų bent vieną sakinį. Jei norite atsiųsti vėliau, dar kartą palieskite apmokėjimo mygtuką.",
    "Enter a valid email — that's where the song arrives.": "Patikrinkite el. pašto adresą: juo atsiųsime dainą.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Pažymėkite, kad sutinkate su sąlygomis, ir galėsite pereiti prie apmokėjimo.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "Muziką ir balsą sukuria dirbtinis intelektas, jis mums padeda ir rašant žodžius. Dainos pagrindas yra jūsų istorija.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      'Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), įmonės kodas 207427793, Veliko Tarnovas, Bulgarija · ' + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Kam", "Occasion": "Proga", "Sound": "Skambesys", "style of our choice": "stilių parinksime mes", "other": "kita",
    "Custom song": "Daina pagal užsakymą", "Total": "Iš viso", "Paid when you order — receipt by email right away": "Apmokama užsakant, pirkimo dokumentą iškart gausite el. paštu",

    "Next": "Toliau", "Next →": "Toliau →", "Skip": "Praleisti", "Pay": "Sumokėti {x}", "Continue to payment": "Pereiti prie apmokėjimo", "Not sure yet? Hear a free sample first": "Pirmiausia nemokamai paklausyti ištraukos",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · per 24 valandas nuo apmokėjimo arba grąžinsime pinigus",
    "Secure payment by Stripe. We never see your card details.": "Saugus apmokėjimas per „Stripe“. Jūsų kortelės duomenų nematome.",
    "Sending…": "Siunčiame…", "Uploading photos…": "Įkeliame nuotraukas…", "Uploading your recording…": "Įkeliame įrašą…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Nepavyko išsiųsti užklausos. Netrukus pabandykite dar kartą arba parašykite adresu sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Serveris šiuo metu neatsako. Jūsų atsakymai išsaugoti šiame įrenginyje, pabandykite dar kartą po minutės.",
    "Or send the order from your email app →": "Arba išsiųsti užsakymą iš el. pašto programėlės →", "Download your recording to send it yourself →": "Atsisiųsti įrašą ir išsiųsti jį patiems →",

    "Your request is in": "Gavome jūsų istoriją",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Sukursime jūsų dainą ir priedainį, iki 30 sekundžių, atsiųsime adresu <strong id="otkas-email"></strong>. Jei laiško nerasite, patikrinkite šlamšto aplanką.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Nenorite laukti? Apmokėkite dabar, ir visa daina bus pas jus per 24 valandas.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Apmokėti · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Nemokama ištrauka yra jūsų pačių dainos priedainis, viena vienam el. pašto adresui. Turite klausimų? Parašykite adresu " + MAIL + ".",
    "We've got your story": "Gavome jūsų istoriją",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Jūsų istorija jau pas mus. Šiuo metu apmokėti negalima, netrukus el. paštu atsiųsime apmokėjimo nuorodą. Dainą paruošime per 24 valandas nuo apmokėjimo.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Turite klausimų? Parašykite adresu " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Į pradžią</a>',
    "My orders": "Mano užsakymai", "Received": "Gautas", "Done": "Paruošta", "Close": "Uždaryti",
    "A song for": "Daina: {x}", "A song for you": "Daina jums"
  }
};
