// Нидерландски (22.12.2026): формата с плочки, /nl/order.html. Ключове като в de.mjs; „#“ е число, „{x}“ — името. На „u“.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Нидерландски", locale: "nl-NL", cena: "€ #",
  /* по-къси надписи за плочките; пълните са в tools/ezici/nl.mjs */
  kusi: {"Поп":"Pop","Нидерландска парти музика за пеене заедно (весел поп с акордеон)":"Meezinger","Акустична китара":"Akoestisch","Нидерландска песен с разказ (клейнкунст, пиано и китара)":"Luisterlied"},
  t: {
    "Order a song | Pesenta": "Lied bestellen | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Een paar korte vragen en uw lied is besteld: € 19,90, klaar binnen 24 uur na betaling of geld terug.",
    "Skip to content": "Naar de inhoud", "Hear samples": "Voorbeeld horen", "Pesenta — home": "{MARKA} – startpagina",
    "Back to the home page": "Terug naar de startpagina", "Back": "Terug", "Progress": "Voortgang", "1 of 9": "1 van 9", "of": "van",
    "Ready within 24 hours — or your money back": "Klaar binnen 24 uur na betaling, anders geld terug",
    "One revision is free": "Eén correctie is gratis",
    "A free photo collage with the song": "Gratis fotocollage bij het lied",
    "Your song": "Uw lied", "It comes together as you answer": "Groeit met elk antwoord",

    "Who is the song for?": "Voor wie is het lied?", "Who is it for?": "Voor wie is het?", "Pick one and we'll go on.": "Kies er een en we gaan verder.",
    "Partner": "Partner", "Mom / Dad": "Mama / papa", "Friend": "Vriend(in)", "Sibling": "Broer / zus", "Grandparent": "Opa / oma",
    "Son / Daughter": "Zoon / dochter", "Coworker": "Collega", "For me": "Voor mezelf", "Boss": "Baas", "Godparent": "Peetouder",
    "Teacher": "Juf / meester", "Best man / Maid of honour": "Getuige (bruiloft)", "Hunter": "Jager", "Coach": "Trainer / coach", "Someone else": "Iemand anders",

    "What's their name?": "Hoe heet deze persoon?", "What's your name?": "Hoe heet u?",
    "A name or a nickname — the way it should sound in the song.": "Naam of bijnaam, zoals die in het lied gezongen moet worden.",
    "e.g. Sam, Grandma Rose": "bijv. Sanne, oma Riet",

    "What's the occasion?": "Wat is de gelegenheid?",
    "Christmas": "Kerst", "Birthday": "Verjaardag", "Anniversary": "Trouwdag / jubileum", "Wedding": "Bruiloft", "Milestone": "Kroonjaar", "Milestone birthday": "Kroonjaar",
    "Love": "Ik hou van jou", "Declaration of love": "Liefdesverklaring", "New baby": "Geboorte", "Just for fun": "Zomaar", "Just for fun / surprise": "Zomaar / verrassing",
    "New Year": "Oud en nieuw", "Valentine's": "Valentijn", "Valentine's Day": "Valentijnsdag", "Graduation": "Afstuderen", "Bachelor party": "Bachelorparty", "Bachelorette party": "Bachelorette",
    "Christening": "Doop", "Retirement": "Pensioen", "Engagement": "Verloving", "Prom / school graduation": "Eindexamen", "18th birthday": "18e verjaardag",
    "Company event": "Bedrijfsfeest", "Housewarming": "Housewarming", "Something else": "Andere gelegenheid", "More occasions": "Meer gelegenheden",

    "What mood?": "Welke sfeer?", "How it should feel when they hear it.": "Wat moet het lied oproepen?",
    "Upbeat": "Vrolijk", "Touching": "Ontroerend", "Romantic": "Romantisch", "Funny": "Grappig", "Epic": "Episch", "Nostalgic": "Nostalgisch",

    "Who should sing?": "Wie moet er zingen?", "You can just go on — we'll choose.": "U kunt gewoon doorgaan, dan kiezen wij.",
    "You choose": "Maakt niet uit", "Male voice": "Een man", "Female voice": "Een vrouw", "Duet": "Duet",

    "What style of music?": "Welke muziekstijl?", "Up to two styles. Not sure? Leave it to us.": "Maximaal twee stijlen. Twijfelt u? Laat het dan aan ons over.", "More styles": "Meer stijlen",

    "Tell us about them": "Vertel ons over deze persoon", "Tell us about": "Vertel ons over {x}", "Tell us about yourself": "Vertel ons over uzelf",
    "Three or four sentences are enough. Write the way you talk.": "Drie of vier zinnen zijn genoeg. Schrijf zoals u praat.",
    "How you met": "Hoe u elkaar kent", "What they love": "Grootste passie", "A funny moment": "Iets grappigs", "Nickname or catchphrase": "Bijnaam of vaste uitspraak",
    "What you're thankful for": "Waar u dankbaar voor bent", "Be sure to mention": "Zeker noemen", "Don't mention": "Niet noemen",
    "We met …": "We hebben elkaar leren kennen", "More than anything they love …": "De grootste passie:", "The funniest thing that happened to us was …": "Het grappigste wat we samen hebben meegemaakt:",
    "Everyone knows them for …": "Iedereen kent de uitspraak:", "I want to say thank you for …": "Ik wil graag bedanken voor", "Be sure to mention …": "Noem in elk geval:", "Please don't mention …": "Noem alstublieft niet:",
    "Moments, in-jokes, memories…": "Belevenissen, onderonsjes, herinneringen …",
    "Say it out loud": "Liever vertellen", "You talk — your words appear in the box above.": "U praat en uw woorden verschijnen hierboven in het veld.", "Delete the recording": "Opname verwijderen",
    "Record again": "Opnieuw opnemen", "Stop recording": "Opname stoppen",
    "Done. Check the text above — you can keep editing it.": "Klaar. Lees de tekst hierboven nog even na, u kunt hem gewoon aanpassen.",
    "The recording is ready (# KB) and travels with your order.": "De opname is klaar (# KB) en wordt met de bestelling meegestuurd.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Dicteren is niet toegestaan, maar de opname loopt wel. Of typ het gewoon.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "We luisteren. Neem rustig de tijd en tik op “Opname stoppen” als u klaar bent.",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Uw stem wordt opgenomen. Automatisch uitschrijven werkt in Chrome, of typ het verhaal zelf.",
    "No access to the microphone. Allow it in your browser or type the story.": "Geen toegang tot de microfoon. Sta die toe in uw browser of typ het verhaal.",
    "Recording deleted. Record again or type the story.": "Opname verwijderd. Neem opnieuw op of typ het verhaal.",

    "Got any photos?": "Hebt u foto's?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Bij elk lied krijgt u gratis een fotocollage. Met uw foto's wordt die persoonlijk.",
    "Add photos": "Foto's toevoegen", "Add more": "Meer toevoegen", "Up to 30 photos from your phone — of the person or the group. Optional.": "Maximaal 30 foto's van uw telefoon, van de persoon of de hele groep. Niet verplicht.",
    "Photo": "Foto", "Remove photo": "Verwijderen: foto", "# photo, # KB — they travel with your order.": "# foto, # KB, wordt met de bestelling meegestuurd.", "# photos, # KB — they travel with your order.": "# foto's, # KB, worden met de bestelling meegestuurd.",
    "JPG or PNG from your phone — we resize them for you.": "JPG of PNG van uw telefoon, wij verkleinen ze voor u.", "Up to # photos — we took the first #.": "Maximaal # foto's. We hebben de eerste # genomen.",
    "“{f}” won't open or is over # MB — try another one.": "“{f}” kan niet worden geopend of is groter dan # MB. Kies een andere foto.",

    "Where should we send it?": "Waar mogen we het naartoe sturen?", "The song arrives in your inbox.": "U krijgt het lied per e-mail.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>Binnen 24 uur na betaling in uw mailbox, anders geld terug.</strong> Klopt er iets niet? Eén correctie is gratis.",
    "One last thing: what should we sing about?": "Nog één ding: waar moet het lied over gaan?", "One or two sentences are enough.": "Een of twee zinnen zijn genoeg.",
    "Email": "E-mailadres", "Your name (optional)": "Uw naam (niet verplicht)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Liedjes worden het mooist met meer details. Voeg een zin of twee toe, of tik nog een keer voor het fragment.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Schrijf minstens één zin over deze persoon. Stuurt u die liever later? Tik dan nog een keer op de betaalknop.",
    "Enter a valid email — that's where the song arrives.": "Controleer het e-mailadres: daar sturen we het lied naartoe.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Bevestig de algemene voorwaarden om naar de betaling te gaan.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "De muziek en de stem worden door AI gemaakt, en ook bij de tekst helpt AI ons. De basis is uw verhaal.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>': "Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), ondernemingsnr. 207427793, Veliko Tarnovo, Bulgarije · " + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Voor", "Occasion": "Gelegenheid", "Sound": "Muziek", "style of our choice": "stijl naar onze keuze", "other": "andere",
    "Custom song": "Persoonlijk lied", "Total": "Totaal", "Paid when you order — receipt by email right away": "U betaalt bij de bestelling, het aankoopbewijs komt direct per e-mail",

    "Next": "Verder", "Next →": "Verder →", "Skip": "Overslaan", "Pay": "{x} betalen", "Continue to payment": "Naar de betaling", "Not sure yet? Hear a free sample first": "Eerst gratis het refrein horen",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>€ 19,90</b> · klaar binnen 24 uur na betaling of geld terug",
    "Secure payment by Stripe. We never see your card details.": "Veilig betalen via Stripe. Uw kaartgegevens krijgen wij nooit te zien.",
    "Sending…": "Wordt verzonden …", "Uploading photos…": "Foto's worden geüpload …", "Uploading your recording…": "Opname wordt geüpload …",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "De aanvraag kon niet worden verzonden. Probeer het zo nog een keer of schrijf naar sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "De server is even niet bereikbaar. Uw antwoorden zijn op dit apparaat bewaard, probeer het over een minuut opnieuw.",
    "Or send the order from your email app →": "Of stuur de bestelling via uw e-mailapp →", "Download your recording to send it yourself →": "Opname downloaden en zelf versturen →",

    "Your request is in": "We hebben uw verhaal ontvangen",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'We maken uw lied en sturen het refrein, maximaal 30 seconden, naar <strong id="otkas-email"></strong>. Komt er geen e-mail aan? Kijk dan ook even in de map met spam.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Wilt u niet wachten? Betaal nu, en het hele lied is binnen 24 uur bij u.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Naar de betaling · € 19,90</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Het gratis fragment is het refrein van uw eigen lied, één per e-mailadres. Vragen? Schrijf naar " + MAIL + ".",
    "We've got your story": "We hebben uw verhaal ontvangen",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Uw verhaal is aangekomen. Betalen is nu even niet mogelijk; we sturen u binnenkort een betaallink per e-mail. Het lied is binnen 24 uur na betaling klaar.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Vragen? Schrijf naar " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Terug naar de startpagina</a>',
    "My orders": "Mijn bestellingen", "Received": "Ontvangen", "Done": "Klaar", "Close": "Sluiten",
    "A song for": "Een lied voor {x}", "A song for you": "Een lied voor u"
  }
};
