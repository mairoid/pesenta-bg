// Хърватски: на „vi“, като /hr/. (22.12.2026) Формата с плочки, /hr/order.html; образецът е de.mjs.
// Ключът е английският надпис от en/order.html или от order.js / forma.js; „#“ е число, „{x}“ — името или цената.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Хърватски", locale: "hr-HR", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici/hr.mjs */
  kusi: { "Далматинска песен (клапа, мандолина)": "Dalmatinska", "Хърватска народна (с акордеон)": "Narodna", "Детска песен": "Dječja" },
  t: {
    "Order a song | Pesenta": "Naručite pjesmu | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Nekoliko kratkih pitanja i pjesma je naručena: 19,90 €, gotova za 24 sata nakon plaćanja ili vraćamo novac.",
    "Skip to content": "Na sadržaj", "Hear samples": "Poslušajte primjer", "Pesenta — home": "{MARKA} – početna",
    "Back to the home page": "Natrag na početnu", "Back": "Natrag", "Progress": "Napredak", "1 of 9": "1 od 9", "of": "od",
    "Ready within 24 hours — or your money back": "Gotova za 24 sata nakon plaćanja ili vraćamo novac",
    "One revision is free": "Jedan ispravak je besplatan",
    "A free photo collage with the song": "Uz pjesmu besplatan kolaž fotografija",
    "Your song": "Vaša pjesma", "It comes together as you answer": "Nastaje sa svakim odgovorom",

    "Who is the song for?": "Za koga je pjesma?", "Who is it for?": "Za koga je?", "Pick one and we'll go on.": "Samo odaberite i idemo dalje.",
    "Partner": "Partner / Partnerica", "Mom / Dad": "Mama / Tata", "Friend": "Prijatelj / Prijateljica", "Sibling": "Brat / Sestra", "Grandparent": "Baka / Djed",
    "Son / Daughter": "Sin / Kći", "Coworker": "Kolega / Kolegica", "For me": "Za mene", "Boss": "Šef / Šefica", "Godparent": "Krsni kum / kuma",
    "Teacher": "Učitelj / Učiteljica", "Best man / Maid of honour": "Vjenčani kum / kuma", "Hunter": "Lovac", "Coach": "Trener / Trenerica", "Someone else": "Netko drugi",

    "What's their name?": "Kako se zove ta osoba?", "What's your name?": "Kako se zovete?",
    "A name or a nickname — the way it should sound in the song.": "Ime ili nadimak, onako kako ga treba otpjevati.",
    "e.g. Sam, Grandma Rose": "npr. Ante, baka Marija",

    "What's the occasion?": "Koja je prigoda?",
    "Christmas": "Božić", "Birthday": "Rođendan", "Anniversary": "Godišnjica", "Wedding": "Vjenčanje", "Milestone": "Okrugli rođendan", "Milestone birthday": "Okrugli rođendan",
    "Love": "Izjava ljubavi", "Declaration of love": "Izjava ljubavi", "New baby": "Rođenje bebe", "Just for fun": "Bez povoda", "Just for fun / surprise": "Bez povoda / iznenađenje",
    "New Year": "Nova godina", "Valentine's": "Valentinovo", "Valentine's Day": "Valentinovo", "Graduation": "Diplomiranje", "Bachelor party": "Momačka večer", "Bachelorette party": "Djevojačka večer",
    "Christening": "Krštenje", "Retirement": "Odlazak u mirovinu", "Engagement": "Zaruke", "Prom / school graduation": "Matura", "18th birthday": "18. rođendan",
    "Company event": "Slavlje u tvrtki", "Housewarming": "Useljenje", "Something else": "Druga prigoda", "More occasions": "Još prigoda",

    "What mood?": "Kakav ugođaj?", "How it should feel when they hear it.": "Kakav dojam pjesma treba ostaviti?",
    "Upbeat": "Veselo", "Touching": "Dirljivo", "Romantic": "Romantično", "Funny": "Šaljivo", "Epic": "Epski", "Nostalgic": "Nostalgično",

    "Who should sing?": "Tko će pjevati?", "You can just go on — we'll choose.": "Možete samo nastaviti, pa glas biramo mi.",
    "You choose": "Svejedno", "Male voice": "Muškarac", "Female voice": "Žena", "Duet": "Duet",

    "What style of music?": "Koji stil glazbe?", "Up to two styles. Not sure? Leave it to us.": "Najviše dva stila. Niste sigurni? Prepustite to nama.", "More styles": "Još stilova",

    "Tell us about them": "Ispričajte nam o toj osobi", "Tell us about": "Ispričajte nam tko je {x}", "Tell us about yourself": "Ispričajte nam o sebi",
    "Three or four sentences are enough. Write the way you talk.": "Dovoljne su tri-četiri rečenice. Pišite kako govorite.",
    "How you met": "Odakle se znate", "What they love": "Što najviše voli", "A funny moment": "Nešto smiješno", "Nickname or catchphrase": "Nadimak ili uzrečica",
    "What you're thankful for": "Na čemu zahvaljujete", "Be sure to mention": "Obavezno spomenuti", "Don't mention": "Ne spominjati",
    "We met …": "Znamo se", "More than anything they love …": "Najveća strast:", "The funniest thing that happened to us was …": "Najsmješnije što nam se dogodilo:",
    "Everyone knows them for …": "Svi znaju ovu uzrečicu:", "I want to say thank you for …": "Želim zahvaliti na", "Be sure to mention …": "Molim da obavezno spomenete:", "Please don't mention …": "Molim da ne spominjete:",
    "Moments, in-jokes, memories…": "Zgode, interne šale, uspomene…",
    "Say it out loud": "Radije ću ispričati", "You talk — your words appear in the box above.": "Vi govorite, a riječi se pojavljuju u polju iznad.", "Delete the recording": "Izbriši snimku",
    "Record again": "Snimi ponovno", "Stop recording": "Završi snimanje",
    "Done. Check the text above — you can keep editing it.": "Gotovo. Pročitajte tekst iznad, još ga možete mijenjati.",
    "The recording is ready (# KB) and travels with your order.": "Snimka je spremna (# KB) i šalje se s narudžbom.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Diktiranje nije dopušteno, ali snimanje radi. Ili jednostavno napišite.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Slušamo vas, samo polako. Na kraju pritisnite „Završi snimanje”.",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Snimamo vaš glas. Automatski zapis teksta radi u Chromeu, a inače priču napišite.",
    "No access to the microphone. Allow it in your browser or type the story.": "Nema pristupa mikrofonu. Dopustite ga u pregledniku ili napišite priču.",
    "Recording deleted. Record again or type the story.": "Snimka je izbrisana. Snimite ponovno ili napišite priču.",

    "Got any photos?": "Imate li fotografije?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Uz svaku pjesmu besplatno dobivate kolaž fotografija. S vašim fotografijama bit će osoban.",
    "Add photos": "Dodaj fotografije", "Add more": "Dodaj još", "Up to 30 photos from your phone — of the person or the group. Optional.": "Do 30 fotografija s mobitela, te osobe ili cijelog društva. Nije obavezno.",
    "Photo": "Fotografija", "Remove photo": "Ukloni: fotografija", "# photo, # KB — they travel with your order.": "# fotografija, # KB, šalje se s narudžbom.", "# photos, # KB — they travel with your order.": "Fotografije: #, ukupno # KB, šalju se s narudžbom.",
    "JPG or PNG from your phone — we resize them for you.": "JPG ili PNG s mobitela, mi ćemo ih smanjiti.", "Up to # photos — we took the first #.": "Najveći broj fotografija je #. Dodali smo samo prvih #.",
    "“{f}” won't open or is over # MB — try another one.": "Datoteka „{f}” ne može se otvoriti ili je veća od # MB. Odaberite drugu fotografiju.",

    "Where should we send it?": "Kamo da je pošaljemo?", "The song arrives in your inbox.": "Pjesma stiže e-mailom.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>Kod vas za 24 sata nakon plaćanja ili vraćamo novac.</strong> Nešto nije kako treba? Jedan ispravak je besplatan.",
    "One last thing: what should we sing about?": "Još samo jedno: o čemu da pjesma govori?", "One or two sentences are enough.": "Dovoljna je jedna rečenica ili dvije.",
    "Email": "E-mail", "Your name (optional)": "Vaše ime (nije obavezno)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Pjesme ispadnu najljepše s više detalja. Dodajte rečenicu-dvije ili ponovno pritisnite za isječak.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Napišite barem jednu rečenicu o toj osobi. Ako je radije šaljete kasnije, ponovno pritisnite gumb za plaćanje.",
    "Enter a valid email — that's where the song arrives.": "Provjerite e-mail: na njega stiže pjesma.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Označite da prihvaćate uvjete kako biste nastavili na plaćanje.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "Glazbu i glas stvara umjetna inteligencija, a pomaže nam i pri pisanju stihova. Temelj je vaša priča.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      "Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), matični br. 207427793, Veliko Trnovo, Bugarska · " + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Za koga", "Occasion": "Prigoda", "Sound": "Glazba", "style of our choice": "stil biramo mi", "other": "drugi",
    "Custom song": "Pjesma po narudžbi", "Total": "Ukupno", "Paid when you order — receipt by email right away": "Plaća se pri narudžbi, račun odmah stiže e-mailom",

    "Next": "Dalje", "Next →": "Dalje →", "Skip": "Preskoči", "Pay": "Plati {x}", "Continue to payment": "Na plaćanje", "Not sure yet? Hear a free sample first": "Prvo želim besplatan isječak",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · za 24 sata nakon plaćanja ili vraćamo novac",
    "Secure payment by Stripe. We never see your card details.": "Sigurno plaćanje putem Stripea. Podatke o vašoj kartici nikad ne vidimo.",
    "Sending…": "Šaljemo…", "Uploading photos…": "Učitavamo fotografije…", "Uploading your recording…": "Učitavamo snimku…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Nismo uspjeli poslati narudžbu. Pokušajte ponovno za koji trenutak ili nam pišite na sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Poslužitelj trenutačno ne odgovara. Vaši su odgovori spremljeni na ovom uređaju, pokušajte ponovno za minutu.",
    "Or send the order from your email app →": "Ili pošaljite narudžbu iz svoje aplikacije za e-mail →", "Download your recording to send it yourself →": "Preuzmite snimku i pošaljite je sami →",

    "Your request is in": "Primili smo vašu priču",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Napravit ćemo vašu pjesmu i poslati refren, do 30 sekundi, na <strong id="otkas-email"></strong>. Ako poruke nema, pogledajte i u neželjenu poštu.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Ne želite čekati? Platite sada i cijela će pjesma biti kod vas za 24 sata.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Na plaćanje · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Besplatan isječak je refren vaše vlastite pjesme, jedan po e-mail adresi. Imate pitanja? Pišite nam na " + MAIL + ".",
    "We've got your story": "Primili smo vašu priču",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Vaša je priča stigla. Plaćanje trenutačno nije moguće, uskoro ćemo vam e-mailom poslati poveznicu za plaćanje. Pjesma je gotova za 24 sata nakon plaćanja.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Imate pitanja? Pišite nam na " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Natrag na početnu</a>',
    "My orders": "Moje narudžbe", "Received": "Primljena", "Done": "Gotovo", "Close": "Zatvori",
    "A song for": "Pjesma: {x}", "A song for you": "Pjesma za vas"
  }
};
