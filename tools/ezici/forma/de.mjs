// Немски (22.12.2026): формата с плочки, /de/order.html. Ключът е английският надпис от en/order.html
// или от order.js / forma.js; „#“ е число, „{x}“ — името. На „Sie“, като останалата част от /de/.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Немски", locale: "de-DE", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici/de.mjs */
  kusi: { "Акустична китара": "Akustisch", "Немски парти шлагер (Балерман, за купон)": "Partyschlager", "Немска народна музика (духов оркестър и акордеон)": "Volksmusik", "Денс / Диско (танцувална поп музика)": "Dance / Disco", "Рап / Хип-хоп": "Rap" },
  t: {
    "Order a song | Pesenta": "Lied bestellen | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Ein paar kurze Fragen und Ihr Lied ist bestellt: 19,90 €, fertig in 24 Stunden nach Zahlung oder Geld zurück.",
    "Skip to content": "Zum Inhalt", "Hear samples": "Beispiel hören", "Pesenta — home": "{MARKA} – Startseite",
    "Back to the home page": "Zurück zur Startseite", "Back": "Zurück", "Progress": "Fortschritt", "1 of 9": "1 von 9", "of": "von",
    "Ready within 24 hours — or your money back": "Fertig in 24 Stunden nach Zahlung, sonst Geld zurück",
    "One revision is free": "Eine Korrektur ist kostenlos",
    "A free photo collage with the song": "Fotocollage zum Lied gratis dazu",
    "Your song": "Ihr Lied", "It comes together as you answer": "Entsteht mit jeder Antwort",

    "Who is the song for?": "Für wen ist das Lied?", "Who is it for?": "Für wen ist es?", "Pick one and we'll go on.": "Antippen, und es geht weiter.",
    "Partner": "Partner / Partnerin", "Mom / Dad": "Mama / Papa", "Friend": "Freund / Freundin", "Sibling": "Bruder / Schwester", "Grandparent": "Oma / Opa",
    "Son / Daughter": "Sohn / Tochter", "Coworker": "Kollege / Kollegin", "For me": "Für mich", "Boss": "Chef / Chefin", "Godparent": "Pate / Patin",
    "Teacher": "Lehrer / Lehrerin", "Best man / Maid of honour": "Trauzeuge / Trauzeugin", "Hunter": "Jäger / Jägerin", "Coach": "Trainer / Trainerin", "Someone else": "Jemand anderes",

    "What's their name?": "Wie heißt die Person?", "What's your name?": "Wie heißen Sie?",
    "A name or a nickname — the way it should sound in the song.": "Name oder Spitzname, so wie er im Lied gesungen werden soll.",
    "e.g. Sam, Grandma Rose": "z. B. Jürgen, Oma Hilde",

    "What's the occasion?": "Was ist der Anlass?",
    "Christmas": "Weihnachten", "Birthday": "Geburtstag", "Anniversary": "Jahrestag / Hochzeitstag", "Wedding": "Hochzeit", "Milestone": "Runder Geburtstag", "Milestone birthday": "Runder Geburtstag",
    "Love": "Liebeserklärung", "Declaration of love": "Liebeserklärung", "New baby": "Geburt", "Just for fun": "Einfach so", "Just for fun / surprise": "Einfach so / Überraschung",
    "New Year": "Neujahr", "Valentine's": "Valentinstag", "Valentine's Day": "Valentinstag", "Graduation": "Abschluss", "Bachelor party": "Junggesellenabschied", "Bachelorette party": "Junggesellinnenabschied",
    "Christening": "Taufe", "Retirement": "Ruhestand", "Engagement": "Verlobung", "Prom / school graduation": "Abitur / Matura", "18th birthday": "18. Geburtstag",
    "Company event": "Firmenfeier", "Housewarming": "Einweihung", "Something else": "Anderer Anlass", "More occasions": "Mehr Anlässe",

    "What mood?": "Welche Stimmung?", "How it should feel when they hear it.": "Wie soll es sich beim Hören anfühlen?",
    "Upbeat": "Fröhlich", "Touching": "Berührend", "Romantic": "Romantisch", "Funny": "Lustig", "Epic": "Episch", "Nostalgic": "Nostalgisch",

    "Who should sing?": "Wer soll singen?", "You can just go on — we'll choose.": "Sie können einfach weitergehen, dann wählen wir.",
    "You choose": "Egal", "Male voice": "Ein Mann", "Female voice": "Eine Frau", "Duet": "Duett",

    "What style of music?": "Welcher Musikstil?", "Up to two styles. Not sure? Leave it to us.": "Bis zu zwei Stile. Unsicher? Dann überlassen Sie es uns.", "More styles": "Mehr Stile",

    "Tell us about them": "Erzählen Sie uns von der Person", "Tell us about": "Erzählen Sie uns von {x}", "Tell us about yourself": "Erzählen Sie uns von sich",
    "Three or four sentences are enough. Write the way you talk.": "Drei, vier Sätze genügen. Schreiben Sie, wie Sie reden.",
    "How you met": "Wie Sie sich kennen", "What they love": "Was die Person liebt", "A funny moment": "Etwas Lustiges", "Nickname or catchphrase": "Spitzname oder Lieblingsspruch",
    "What you're thankful for": "Wofür Sie danken", "Be sure to mention": "Unbedingt erwähnen", "Don't mention": "Nicht erwähnen",
    "We met …": "Kennengelernt haben wir uns", "More than anything they love …": "Die größte Leidenschaft:", "The funniest thing that happened to us was …": "Das Lustigste, was uns passiert ist:",
    "Everyone knows them for …": "Alle kennen den Spruch:", "I want to say thank you for …": "Danke sagen möchte ich für", "Be sure to mention …": "Bitte unbedingt erwähnen:", "Please don't mention …": "Bitte nicht erwähnen:",
    "Moments, in-jokes, memories…": "Erlebnisse, Insiderwitze, Erinnerungen …",
    "Say it out loud": "Lieber erzählen", "You talk — your words appear in the box above.": "Sie sprechen, und Ihre Worte erscheinen oben im Feld.", "Delete the recording": "Aufnahme löschen",
    "Record again": "Neu aufnehmen", "Stop recording": "Aufnahme beenden",
    "Done. Check the text above — you can keep editing it.": "Fertig. Lesen Sie den Text oben noch einmal durch, Sie können ihn weiter ändern.",
    "The recording is ready (# KB) and travels with your order.": "Die Aufnahme ist fertig (# KB) und wird mit der Bestellung gesendet.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Das Diktieren ist nicht erlaubt, die Aufnahme läuft aber. Oder tippen Sie einfach.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Wir hören zu. Lassen Sie sich Zeit und tippen Sie am Ende auf „Aufnahme beenden“.",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Ihre Stimme wird aufgenommen. Automatischen Text gibt es in Chrome, sonst tippen Sie die Geschichte.",
    "No access to the microphone. Allow it in your browser or type the story.": "Kein Zugriff auf das Mikrofon. Erlauben Sie ihn im Browser oder tippen Sie die Geschichte.",
    "Recording deleted. Record again or type the story.": "Aufnahme gelöscht. Nehmen Sie neu auf oder tippen Sie die Geschichte.",

    "Got any photos?": "Haben Sie Fotos?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Zu jedem Lied gibt es gratis eine Fotocollage. Mit Ihren Fotos wird sie persönlich.",
    "Add photos": "Fotos hinzufügen", "Add more": "Weitere hinzufügen", "Up to 30 photos from your phone — of the person or the group. Optional.": "Bis zu 30 Fotos vom Handy, von der Person oder der Runde. Freiwillig.",
    "Photo": "Foto", "Remove photo": "Entfernen: Foto", "# photo, # KB — they travel with your order.": "# Foto, # KB, wird mit der Bestellung gesendet.", "# photos, # KB — they travel with your order.": "# Fotos, # KB, werden mit der Bestellung gesendet.",
    "JPG or PNG from your phone — we resize them for you.": "JPG oder PNG vom Handy, wir verkleinern sie selbst.", "Up to # photos — we took the first #.": "Höchstens # Fotos. Übernommen wurden die ersten #.",
    "“{f}” won't open or is over # MB — try another one.": "„{f}“ lässt sich nicht öffnen oder ist größer als # MB. Bitte nehmen Sie ein anderes Foto.",

    "Where should we send it?": "Wohin dürfen wir es schicken?", "The song arrives in your inbox.": "Das Lied kommt per E-Mail.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>In 24 Stunden nach Zahlung bei Ihnen, sonst Geld zurück.</strong> Etwas passt nicht? Eine Korrektur ist kostenlos.",
    "One last thing: what should we sing about?": "Nur noch eins: Worum soll es im Lied gehen?", "One or two sentences are enough.": "Ein, zwei Sätze genügen.",
    "Email": "E-Mail-Adresse", "Your name (optional)": "Ihr Name (freiwillig)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Am schönsten werden Lieder mit mehr Details. Ergänzen Sie ein, zwei Sätze oder tippen Sie noch einmal, dann schicken wir die Hörprobe.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Schreiben Sie bitte mindestens einen Satz über die Person. Wenn Sie ihn lieber später schicken, tippen Sie noch einmal auf den Zahlungsbutton.",
    "Enter a valid email — that's where the song arrives.": "Bitte prüfen Sie die E-Mail-Adresse, dorthin schicken wir das Lied.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Bitte bestätigen Sie die AGB, um zur Zahlung zu gelangen.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "Musik und Stimme erzeugt eine KI, und auch beim Text hilft sie uns. Die Grundlage ist Ihre Geschichte.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      'Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), Firmennr. 207427793, Weliko Tarnowo, Bulgarien · ' + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Für", "Occasion": "Anlass", "Sound": "Klang", "style of our choice": "Stil nach unserer Wahl", "other": "andere",
    "Custom song": "Persönliches Lied", "Total": "Gesamt", "Paid when you order — receipt by email right away": "Zahlung bei Bestellung, Beleg sofort per E-Mail",

    "Next": "Weiter", "Next →": "Weiter →", "Skip": "Überspringen", "Pay": "{x} bezahlen", "Continue to payment": "Zur Zahlung", "Not sure yet? Hear a free sample first": "Erst gratis eine Hörprobe hören",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · in 24 Stunden nach Zahlung oder Geld zurück",
    "Secure payment by Stripe. We never see your card details.": "Sichere Zahlung über Stripe. Ihre Kartendaten sehen wir nie.",
    "Sending…": "Wird gesendet …", "Uploading photos…": "Fotos werden hochgeladen …", "Uploading your recording…": "Aufnahme wird hochgeladen …",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Die Anfrage konnte nicht gesendet werden. Versuchen Sie es bitte gleich noch einmal oder schreiben Sie an sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Der Server ist gerade nicht erreichbar. Ihre Antworten sind auf diesem Gerät gespeichert, versuchen Sie es in einer Minute noch einmal.",
    "Or send the order from your email app →": "Oder die Bestellung per E-Mail-App senden →", "Download your recording to send it yourself →": "Aufnahme herunterladen und selbst schicken →",

    "Your request is in": "Wir haben Ihre Geschichte erhalten",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Wir machen Ihr Lied und schicken den Refrain, bis zu 30 Sekunden, an <strong id="otkas-email"></strong>. Falls keine E-Mail ankommt, schauen Sie bitte auch im Spam-Ordner nach.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Sie möchten nicht warten? Bezahlen Sie jetzt, und das ganze Lied ist in 24 Stunden bei Ihnen.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Zur Zahlung · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Die Hörprobe ist der Refrain Ihres eigenen Liedes, eine pro E-Mail-Adresse. Fragen? Schreiben Sie an " + MAIL + ".",
    "We've got your story": "Wir haben Ihre Geschichte erhalten",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Ihre Geschichte ist angekommen. Die Zahlung ist gerade nicht möglich, wir schicken Ihnen in Kürze einen Zahlungslink per E-Mail. Das Lied ist in 24 Stunden nach Zahlung fertig.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Fragen? Schreiben Sie an " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Zurück zur Startseite</a>',
    "My orders": "Meine Bestellungen", "Received": "Eingegangen", "Done": "Fertig", "Close": "Schließen",
    "A song for": "Ein Lied für {x}", "A song for you": "Ein Lied für Sie"
  }
};
