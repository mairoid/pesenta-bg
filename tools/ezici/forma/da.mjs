// Датски (22.12.2026): формата с плочки, /da/order.html. Ключове като в de.mjs; „#“ е число, „{x}“ — името. На „du“;
// „I vælger“ (You choose) е клиентът към екипа.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Датски", locale: "da-DK", cena: "# €",
  /* по-къси надписи за плочките; пълните са в tools/ezici/da.mjs */
  kusi: {"Датска празнична песен (фестсанг, всички пеят заедно)":"Festsang"},
  t: {
    "Order a song | Pesenta": "Bestil en sang | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Et par korte spørgsmål, og din sang er bestilt: 19,90 €, klar senest 24 timer efter betaling, ellers får du pengene tilbage.",
    "Skip to content": "Gå til indhold", "Hear samples": "Hør et eksempel", "Pesenta — home": "{MARKA} – forside",
    "Back to the home page": "Tilbage til forsiden", "Back": "Tilbage", "Progress": "Fremskridt", "1 of 9": "1 af 9", "of": "af",
    "Ready within 24 hours — or your money back": "Klar senest 24 timer efter betaling, ellers får du pengene tilbage",
    "One revision is free": "Én rettelse er gratis",
    "A free photo collage with the song": "Gratis fotocollage til sangen",
    "Your song": "Din sang", "It comes together as you answer": "Bliver til, mens du svarer",

    "Who is the song for?": "Hvem er sangen til?", "Who is it for?": "Hvem er den til?", "Pick one and we'll go on.": "Vælg en, så går vi videre.",
    "Partner": "Partner", "Mom / Dad": "Mor / far", "Friend": "Ven / veninde", "Sibling": "Søskende", "Grandparent": "Mormor / farfar",
    "Son / Daughter": "Søn / datter", "Coworker": "Kollega", "For me": "Mig selv", "Boss": "Chef", "Godparent": "Gudmor / gudfar",
    "Teacher": "Lærer", "Best man / Maid of honour": "Forlover", "Hunter": "Jæger", "Coach": "Træner", "Someone else": "En anden",

    "What's their name?": "Hvad hedder personen?", "What's your name?": "Hvad hedder du?",
    "A name or a nickname — the way it should sound in the song.": "Navn eller kælenavn, som det skal synges i sangen.",
    "e.g. Sam, Grandma Rose": "f.eks. Mette, farmor Inger",

    "What's the occasion?": "Hvad er anledningen?",
    "Christmas": "Jul", "Birthday": "Fødselsdag", "Anniversary": "Bryllupsdag / årsdag", "Wedding": "Bryllup", "Milestone": "Rund fødselsdag", "Milestone birthday": "Rund fødselsdag",
    "Love": "Jeg elsker dig", "Declaration of love": "Kærlighedserklæring", "New baby": "Ny baby", "Just for fun": "Bare for sjov", "Just for fun / surprise": "Bare for sjov / overraskelse",
    "New Year": "Nytår", "Valentine's": "Valentinsdag", "Valentine's Day": "Valentinsdag", "Graduation": "Dimission", "Bachelor party": "Gommens polterabend", "Bachelorette party": "Brudens polterabend",
    "Christening": "Barnedåb", "Retirement": "Pension", "Engagement": "Forlovelse", "Prom / school graduation": "Studenterfest", "18th birthday": "18-års fødselsdag",
    "Company event": "Firmafest", "Housewarming": "Nyt hjem", "Something else": "Anden anledning", "More occasions": "Flere anledninger",

    "What mood?": "Hvilken stemning?", "How it should feel when they hear it.": "Hvordan skal det føles at høre sangen?",
    "Upbeat": "Glad", "Touching": "Rørende", "Romantic": "Romantisk", "Funny": "Sjov", "Epic": "Storslået", "Nostalgic": "Nostalgisk",

    "Who should sing?": "Hvem skal synge?", "You can just go on — we'll choose.": "Du kan bare gå videre, så vælger vi.",
    "You choose": "Valgfrit", "Male voice": "En mand", "Female voice": "En kvinde", "Duet": "Duet",

    "What style of music?": "Hvilken musikstil?", "Up to two styles. Not sure? Leave it to us.": "Højst to stilarter. I tvivl? Så vælger vi for dig.", "More styles": "Flere stilarter",

    "Tell us about them": "Fortæl os om personen", "Tell us about": "Fortæl os om {x}", "Tell us about yourself": "Fortæl os om dig selv",
    "Three or four sentences are enough. Write the way you talk.": "Tre-fire sætninger er nok. Skriv, som du taler.",
    "How you met": "Hvordan I mødtes", "What they love": "Den store passion", "A funny moment": "Noget sjovt", "Nickname or catchphrase": "Kælenavn eller yndlingsudtryk",
    "What you're thankful for": "Hvad du vil sige tak for", "Be sure to mention": "Skal med i sangen", "Don't mention": "Må ikke nævnes",
    "We met …": "Vi mødte hinanden", "More than anything they love …": "Den helt store passion er", "The funniest thing that happened to us was …": "Det sjoveste, vi har oplevet sammen, er",
    "Everyone knows them for …": "Alle kender udtrykket:", "I want to say thank you for …": "Jeg vil gerne sige tak for", "Be sure to mention …": "Det her skal med:", "Please don't mention …": "I må ikke nævne:",
    "Moments, in-jokes, memories…": "Oplevelser, interne jokes, minder …",
    "Say it out loud": "Fortæl det højt", "You talk — your words appear in the box above.": "Du taler, og dine ord dukker op i feltet ovenfor.", "Delete the recording": "Slet optagelsen",
    "Record again": "Optag igen", "Stop recording": "Stop optagelsen",
    "Done. Check the text above — you can keep editing it.": "Færdig. Læs teksten ovenfor igennem, du kan stadig rette i den.",
    "The recording is ready (# KB) and travels with your order.": "Optagelsen er klar (# KB) og bliver sendt med bestillingen.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Diktering er ikke tilladt, men optagelsen er i gang. Du kan også bare skrive.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Vi lytter. Tag dig god tid, og tryk på »Stop optagelsen«, når du er færdig.",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Din stemme bliver optaget. Automatisk tekst virker i Chrome, ellers kan du skrive historien.",
    "No access to the microphone. Allow it in your browser or type the story.": "Ingen adgang til mikrofonen. Giv adgang i browseren, eller skriv historien.",
    "Recording deleted. Record again or type the story.": "Optagelsen er slettet. Optag igen, eller skriv historien.",

    "Got any photos?": "Har du nogle billeder?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Der følger en gratis fotocollage med til hver sang. Med dine billeder bliver den personlig.",
    "Add photos": "Tilføj billeder", "Add more": "Tilføj flere", "Up to 30 photos from your phone — of the person or the group. Optional.": "Op til 30 billeder fra mobilen, af personen eller hele flokken. Valgfrit.",
    "Photo": "Billede", "Remove photo": "Fjern billede", "# photo, # KB — they travel with your order.": "# billede, # KB, bliver sendt med bestillingen.", "# photos, # KB — they travel with your order.": "# billeder, # KB, bliver sendt med bestillingen.",
    "JPG or PNG from your phone — we resize them for you.": "JPG eller PNG fra mobilen, vi gør dem mindre for dig.", "Up to # photos — we took the first #.": "Højst # billeder. Vi tog de første # med.",
    "“{f}” won't open or is over # MB — try another one.": "»{f}« kan ikke åbnes eller er større end # MB. Vælg et andet billede.",

    "Where should we send it?": "Hvor skal vi sende sangen hen?", "The song arrives in your inbox.": "Sangen kommer på e-mail.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>Hos dig senest 24 timer efter betaling, ellers får du pengene tilbage.</strong> Er der noget, der ikke passer? Én rettelse er gratis.",
    "One last thing: what should we sing about?": "En sidste ting: Hvad skal sangen handle om?", "One or two sentences are enough.": "En eller to sætninger er nok.",
    "Email": "E-mailadresse", "Your name (optional)": "Dit navn (valgfrit)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Sange bliver smukkest med flere detaljer. Skriv en sætning eller to mere, eller tryk igen for at få smagsprøven.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Skriv mindst én sætning om personen. Vil du hellere sende den senere, så tryk på betalingsknappen igen.",
    "Enter a valid email — that's where the song arrives.": "Tjek lige e-mailadressen: Det er den, vi sender sangen til.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Du skal acceptere handelsbetingelserne for at komme videre til betalingen.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "Musikken og stemmen bliver lavet af kunstig intelligens, og den hjælper os også med teksten. Udgangspunktet er din historie.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>': "Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), virksomhedsnr. 207427793, Veliko Tarnovo, Bulgarien · " + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Til", "Occasion": "Anledning", "Sound": "Musik", "style of our choice": "stil efter vores valg", "other": "andet",
    "Custom song": "Personlig sang", "Total": "I alt", "Paid when you order — receipt by email right away": "Du betaler ved bestilling, og kvitteringen kommer straks på e-mail",

    "Next": "Videre", "Next →": "Videre →", "Skip": "Spring over", "Pay": "Betal {x}", "Continue to payment": "Til betaling", "Not sure yet? Hear a free sample first": "Hør først en gratis smagsprøve",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · klar senest 24 timer efter betaling eller pengene tilbage",
    "Secure payment by Stripe. We never see your card details.": "Sikker betaling via Stripe. Vi ser aldrig dine kortoplysninger.",
    "Sending…": "Sender …", "Uploading photos…": "Uploader billeder …", "Uploading your recording…": "Uploader optagelsen …",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Bestillingen kunne ikke sendes. Prøv igen om lidt, eller skriv til sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Vi kan ikke få forbindelse til serveren lige nu. Dine svar er gemt på denne enhed, så prøv igen om et minut.",
    "Or send the order from your email app →": "Eller send bestillingen fra din mailapp →", "Download your recording to send it yourself →": "Download optagelsen, og send den selv →",

    "Your request is in": "Vi har fået din historie",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Vi laver din sang og sender omkvædet, op til 30 sekunder, til <strong id="otkas-email"></strong>. Kommer der ingen mail, så kig også i spammappen.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Vil du ikke vente? Betal nu, så har du hele sangen inden for 24 timer.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Til betaling · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Smagsprøven er omkvædet fra din egen sang, én pr. e-mailadresse. Spørgsmål? Skriv til " + MAIL + ".",
    "We've got your story": "Vi har fået din historie",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Din historie er kommet frem. Det er ikke muligt at betale lige nu, men vi sender dig snart et betalingslink på e-mail. Sangen er klar senest 24 timer efter betaling.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Spørgsmål? Skriv til " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Tilbage til forsiden</a>',
    "My orders": "Mine bestillinger", "Received": "Modtaget", "Done": "Færdig", "Close": "Luk",
    "A song for": "En sang til {x}", "A song for you": "En sang til dig"
  }
};
