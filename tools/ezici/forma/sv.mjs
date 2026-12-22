// Шведски (22.12.2026): формата с плочки, /sv/order.html. Ключове като в de.mjs; „#“ е число, „{x}“ — името. На „du“;
// „Ni får välja“ (You choose) е клиентът към екипа.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Шведски", locale: "sv-SE", cena: "# €",
  /* по-къси надписи за плочките; пълните са в tools/ezici/sv.mjs */
  kusi: {"Шведска „виса“ (тиха песен с акустична китара)":"Akustisk visa"},
  t: {
    "Order a song | Pesenta": "Beställ en låt | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Några korta frågor och din låt är beställd: 19,90 €, klar inom 24 timmar efter betalning eller pengarna tillbaka.",
    "Skip to content": "Till innehållet", "Hear samples": "Hör exempel", "Pesenta — home": "{MARKA} – startsida",
    "Back to the home page": "Tillbaka till startsidan", "Back": "Tillbaka", "Progress": "Förlopp", "1 of 9": "1 av 9", "of": "av",
    "Ready within 24 hours — or your money back": "Klar inom 24 timmar efter betalning, annars pengarna tillbaka",
    "One revision is free": "En rättning är kostnadsfri",
    "A free photo collage with the song": "Fotokollage till låten på köpet",
    "Your song": "Din låt", "It comes together as you answer": "Växer fram med varje svar",

    "Who is the song for?": "Vem är låten till?", "Who is it for?": "Vem är den till?", "Pick one and we'll go on.": "Välj en så går vi vidare.",
    "Partner": "Partner", "Mom / Dad": "Mamma / pappa", "Friend": "Vän", "Sibling": "Syskon", "Grandparent": "Mormor / farfar",
    "Son / Daughter": "Son / dotter", "Coworker": "Kollega", "For me": "Mig själv", "Boss": "Chef", "Godparent": "Gudförälder",
    "Teacher": "Lärare", "Best man / Maid of honour": "Bestman / tärna", "Hunter": "Jägare", "Coach": "Tränare", "Someone else": "Någon annan",

    "What's their name?": "Vad heter personen?", "What's your name?": "Vad heter du?",
    "A name or a nickname — the way it should sound in the song.": "Namn eller smeknamn, så som det ska sjungas i låten.",
    "e.g. Sam, Grandma Rose": "t.ex. Johan, mormor Britta",

    "What's the occasion?": "Vad är det för tillfälle?",
    "Christmas": "Jul", "Birthday": "Födelsedag", "Anniversary": "Årsdag / bröllopsdag", "Wedding": "Bröllop", "Milestone": "Jämn födelsedag", "Milestone birthday": "Jämn födelsedag",
    "Love": "Jag älskar dig", "Declaration of love": "Kärleksförklaring", "New baby": "Nyfödd bebis", "Just for fun": "Bara för skoj", "Just for fun / surprise": "Bara för skoj / överraskning",
    "New Year": "Nyår", "Valentine's": "Alla hjärtans dag", "Valentine's Day": "Alla hjärtans dag", "Graduation": "Examen", "Bachelor party": "Svensexa", "Bachelorette party": "Möhippa",
    "Christening": "Dop", "Retirement": "Pension", "Engagement": "Förlovning", "Prom / school graduation": "Studenten", "18th birthday": "18-årsdag",
    "Company event": "Företagsfest", "Housewarming": "Inflyttning", "Something else": "Annat tillfälle", "More occasions": "Fler tillfällen",

    "What mood?": "Vilken stämning?", "How it should feel when they hear it.": "Hur ska det kännas att höra låten?",
    "Upbeat": "Glad", "Touching": "Rörande", "Romantic": "Romantisk", "Funny": "Rolig", "Epic": "Storslagen", "Nostalgic": "Nostalgisk",

    "Who should sing?": "Vem ska sjunga?", "You can just go on — we'll choose.": "Du kan bara gå vidare, så väljer vi.",
    "You choose": "Valfritt", "Male voice": "En man", "Female voice": "En kvinna", "Duet": "Duett",

    "What style of music?": "Vilken musikstil?", "Up to two styles. Not sure? Leave it to us.": "Högst två stilar. Osäker? Då väljer vi åt dig.", "More styles": "Fler stilar",

    "Tell us about them": "Berätta om personen", "Tell us about": "Berätta om {x}", "Tell us about yourself": "Berätta om dig själv",
    "Three or four sentences are enough. Write the way you talk.": "Tre, fyra meningar räcker. Skriv som du pratar.",
    "How you met": "Hur ni träffades", "What they love": "Största passionen", "A funny moment": "Något roligt", "Nickname or catchphrase": "Smeknamn eller favorituttryck",
    "What you're thankful for": "Vad du vill tacka för", "Be sure to mention": "Ta med det här", "Don't mention": "Nämn inte",
    "We met …": "Vi träffades", "More than anything they love …": "Den största passionen är", "The funniest thing that happened to us was …": "Det roligaste vi har varit med om är",
    "Everyone knows them for …": "Alla känner igen uttrycket:", "I want to say thank you for …": "Jag vill tacka för", "Be sure to mention …": "Ta absolut med:", "Please don't mention …": "Nämn helst inte:",
    "Moments, in-jokes, memories…": "Händelser, interna skämt, minnen …",
    "Say it out loud": "Berätta med rösten", "You talk — your words appear in the box above.": "Du pratar och orden dyker upp i rutan ovanför.", "Delete the recording": "Ta bort inspelningen",
    "Record again": "Spela in på nytt", "Stop recording": "Stoppa inspelningen",
    "Done. Check the text above — you can keep editing it.": "Klart. Läs igenom texten ovanför, du kan fortsätta ändra i den.",
    "The recording is ready (# KB) and travels with your order.": "Inspelningen är klar (# KB) och skickas med beställningen.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Diktering är inte tillåten, men inspelningen är i gång. Eller skriv i stället.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Vi lyssnar. Ta god tid på dig och tryck på ”Stoppa inspelningen” när du är klar.",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Din röst spelas in. Automatisk text fungerar i Chrome, annars kan du skriva berättelsen.",
    "No access to the microphone. Allow it in your browser or type the story.": "Ingen åtkomst till mikrofonen. Tillåt den i webbläsaren eller skriv berättelsen.",
    "Recording deleted. Record again or type the story.": "Inspelningen är borttagen. Spela in på nytt eller skriv berättelsen.",

    "Got any photos?": "Har du några foton?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Till varje låt ingår ett fotokollage utan extra kostnad. Med dina foton blir det personligt.",
    "Add photos": "Lägg till foton", "Add more": "Lägg till fler", "Up to 30 photos from your phone — of the person or the group. Optional.": "Upp till 30 foton från mobilen, på personen eller hela gänget. Frivilligt.",
    "Photo": "Foto", "Remove photo": "Ta bort foto", "# photo, # KB — they travel with your order.": "# foto, # KB, skickas med beställningen.", "# photos, # KB — they travel with your order.": "# foton, # KB, skickas med beställningen.",
    "JPG or PNG from your phone — we resize them for you.": "JPG eller PNG från mobilen, vi förminskar dem åt dig.", "Up to # photos — we took the first #.": "Högst # foton. Vi tog med de första #.",
    "“{f}” won't open or is over # MB — try another one.": "”{f}” går inte att öppna eller är större än # MB. Välj ett annat foto.",

    "Where should we send it?": "Vart ska vi skicka låten?", "The song arrives in your inbox.": "Låten kommer med e-post.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>Hos dig inom 24 timmar efter betalning, annars pengarna tillbaka.</strong> Är något fel? En rättning är kostnadsfri.",
    "One last thing: what should we sing about?": "En sista sak: vad ska låten handla om?", "One or two sentences are enough.": "En eller två meningar räcker.",
    "Email": "E-postadress", "Your name (optional)": "Ditt namn (frivilligt)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Låtar blir finast med fler detaljer. Lägg till en mening eller två, eller tryck igen för att få smakprovet.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Skriv minst en mening om personen. Vill du hellre skicka den senare, tryck på betalknappen en gång till.",
    "Enter a valid email — that's where the song arrives.": "Kontrollera e-postadressen: det är dit vi skickar låten.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Godkänn villkoren för att gå vidare till betalningen.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "Musiken och rösten skapas av en AI, och den hjälper oss också med texten. Grunden är din berättelse.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>': "Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), org.nr 207427793, Veliko Tarnovo, Bulgarien · " + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Till", "Occasion": "Tillfälle", "Sound": "Musik", "style of our choice": "stil som vi väljer", "other": "annat",
    "Custom song": "Personlig låt", "Total": "Totalt", "Paid when you order — receipt by email right away": "Du betalar när du beställer, kvittot kommer direkt med e-post",

    "Next": "Vidare", "Next →": "Vidare →", "Skip": "Hoppa över", "Pay": "Betala {x}", "Continue to payment": "Till betalningen", "Not sure yet? Hear a free sample first": "Lyssna på ett gratis smakprov först",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · klar inom 24 timmar efter betalning eller pengarna tillbaka",
    "Secure payment by Stripe. We never see your card details.": "Säker betalning via Stripe. Vi ser aldrig dina kortuppgifter.",
    "Sending…": "Skickar …", "Uploading photos…": "Laddar upp foton …", "Uploading your recording…": "Laddar upp inspelningen …",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Förfrågan kunde inte skickas. Försök igen om en liten stund eller skriv till sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Vi når inte servern just nu. Dina svar är sparade på den här enheten, försök igen om en minut.",
    "Or send the order from your email app →": "Eller skicka beställningen från din e-postapp →", "Download your recording to send it yourself →": "Ladda ner inspelningen och skicka den själv →",

    "Your request is in": "Vi har fått din berättelse",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Vi gör din låt och skickar refrängen, upp till 30 sekunder, till <strong id="otkas-email"></strong>. Om det inte kommer något mejl, titta gärna i skräpposten också.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Vill du inte vänta? Betala nu, så har du hela låten inom 24 timmar.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Till betalningen · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Smakprovet är refrängen i din egen låt, ett per e-postadress. Frågor? Skriv till " + MAIL + ".",
    "We've got your story": "Vi har fått din berättelse",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Din berättelse har kommit fram. Det går inte att betala just nu, men vi skickar snart en betalningslänk med e-post. Låten är klar inom 24 timmar efter betalning.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Frågor? Skriv till " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Tillbaka till startsidan</a>',
    "My orders": "Mina beställningar", "Received": "Mottagen", "Done": "Klar", "Close": "Stäng",
    "A song for": "En låt till {x}", "A song for you": "En låt till dig"
  }
};
