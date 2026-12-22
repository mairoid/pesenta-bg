// Италиански (22.12.2026): формата с плочки, /it/order.html. Ключът е английският надпис от en/order.html
// или от order.js / forma.js; „#“ е число, „{x}“ — името. На „lei“, като останалата част от /it/.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Италиански", locale: "it-IT", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici/it.mjs */
  kusi: { "Италианска мелодична песен (canzone italiana)": "Melodica italiana", "Италианска авторска песен (cantautorato, китара и глас)": "Cantautorato", "Италианско лишо (танцова музика с акордеон)": "Liscio" },
  t: {
    "Order a song | Pesenta": "Ordina una canzone | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Poche domande veloci e la sua canzone è ordinata: 19,90 €, pronta entro 24 ore dal pagamento o rimborso.",
    "Skip to content": "Vai al contenuto", "Hear samples": "Ascolti un esempio", "Pesenta — home": "{MARKA} – pagina iniziale",
    "Back to the home page": "Torna alla pagina iniziale", "Back": "Indietro", "Progress": "Avanzamento", "1 of 9": "1 di 9", "of": "di",
    "Ready within 24 hours — or your money back": "Pronta entro 24 ore dal pagamento, oppure la rimborsiamo",
    "One revision is free": "Una correzione è gratuita",
    "A free photo collage with the song": "In regalo con la canzone un collage di foto",
    "Your song": "La sua canzone", "It comes together as you answer": "Prende forma a ogni risposta",

    "Who is the song for?": "Per chi è la canzone?", "Who is it for?": "Per chi è?", "Pick one and we'll go on.": "Tocchi una risposta e si va avanti.",
    "Partner": "Partner", "Mom / Dad": "Mamma / Papà", "Friend": "Amico / Amica", "Sibling": "Fratello / Sorella", "Grandparent": "Nonna / Nonno",
    "Son / Daughter": "Figlio / Figlia", "Coworker": "Collega", "For me": "Per me", "Boss": "Capo", "Godparent": "Padrino / Madrina",
    "Teacher": "Insegnante", "Best man / Maid of honour": "Testimone di nozze", "Hunter": "Cacciatore / Cacciatrice", "Coach": "Allenatore / Allenatrice", "Someone else": "Un’altra persona",

    "What's their name?": "Come si chiama la persona?", "What's your name?": "Come si chiama lei?",
    "A name or a nickname — the way it should sound in the song.": "Nome o soprannome, così come va cantato.",
    "e.g. Sam, Grandma Rose": "es. Franco, nonna Rosa",

    "What's the occasion?": "Qual è l’occasione?",
    "Christmas": "Natale", "Birthday": "Compleanno", "Anniversary": "Anniversario", "Wedding": "Matrimonio", "Milestone": "Compleanno a cifra tonda", "Milestone birthday": "Compleanno a cifra tonda",
    "Love": "Dichiarazione d’amore", "Declaration of love": "Dichiarazione d’amore", "New baby": "Nascita", "Just for fun": "Per divertirsi", "Just for fun / surprise": "Per divertirsi / Sorpresa",
    "New Year": "Capodanno", "Valentine's": "San Valentino", "Valentine's Day": "San Valentino", "Graduation": "Laurea", "Bachelor party": "Addio al celibato", "Bachelorette party": "Addio al nubilato",
    "Christening": "Battesimo", "Retirement": "Pensione", "Engagement": "Fidanzamento", "Prom / school graduation": "Maturità", "18th birthday": "18 anni",
    "Company event": "Festa aziendale", "Housewarming": "Casa nuova", "Something else": "Altra occasione", "More occasions": "Altre occasioni",

    "What mood?": "Che atmosfera?", "How it should feel when they hear it.": "Che cosa si deve provare ascoltandola?",
    "Upbeat": "Allegra", "Touching": "Commovente", "Romantic": "Romantica", "Funny": "Divertente", "Epic": "Epica", "Nostalgic": "Nostalgica",

    "Who should sing?": "Chi deve cantare?", "You can just go on — we'll choose.": "Può anche andare avanti: scegliamo noi.",
    "You choose": "È uguale", "Male voice": "Un uomo", "Female voice": "Una donna", "Duet": "Duetto",

    "What style of music?": "Che stile musicale?", "Up to two styles. Not sure? Leave it to us.": "Al massimo due stili. Ha dubbi? Ci pensiamo noi.", "More styles": "Altri stili",

    "Tell us about them": "Ci racconti di questa persona", "Tell us about": "Ci racconti di {x}", "Tell us about yourself": "Ci racconti di lei",
    "Three or four sentences are enough. Write the way you talk.": "Bastano tre o quattro frasi. Scriva come parla.",
    "How you met": "Come vi siete conosciuti", "What they love": "Le sue passioni", "A funny moment": "Un momento buffo", "Nickname or catchphrase": "Soprannome o frase tipica",
    "What you're thankful for": "Per che cosa ringrazia", "Be sure to mention": "Da citare assolutamente", "Don't mention": "Da non citare",
    "We met …": "Ci siamo conosciuti", "More than anything they love …": "La sua più grande passione:", "The funniest thing that happened to us was …": "La cosa più divertente che ci è successa:",
    "Everyone knows them for …": "Tutti conoscono la sua frase tipica:", "I want to say thank you for …": "Vorrei dire grazie per", "Be sure to mention …": "Da citare assolutamente:", "Please don't mention …": "Per favore, non citate:",
    "Moments, in-jokes, memories…": "Episodi, battute tra voi, ricordi …",
    "Say it out loud": "Raccontare a voce", "You talk — your words appear in the box above.": "Lei parla e le sue parole compaiono nel campo qui sopra.", "Delete the recording": "Elimina la registrazione",
    "Record again": "Registra di nuovo", "Stop recording": "Ferma la registrazione",
    "Done. Check the text above — you can keep editing it.": "Fatto. Rilegga il testo qui sopra: può ancora modificarlo.",
    "The recording is ready (# KB) and travels with your order.": "La registrazione è pronta (# KB) e verrà inviata con l’ordine.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "La dettatura non è consentita, ma stiamo registrando. Oppure scriva il testo.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "La ascoltiamo. Faccia con calma e alla fine tocchi «Ferma la registrazione».",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Stiamo registrando la sua voce. Per il testo automatico usi Chrome, oppure scriva la storia.",
    "No access to the microphone. Allow it in your browser or type the story.": "Nessun accesso al microfono. Lo consenta nel browser oppure scriva la storia.",
    "Recording deleted. Record again or type the story.": "Registrazione eliminata. Registri di nuovo oppure scriva la storia.",

    "Got any photos?": "Ha delle foto?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Con ogni canzone c’è in regalo un collage di foto. Con le sue foto diventa personale.",
    "Add photos": "Aggiungi foto", "Add more": "Aggiungi altre", "Up to 30 photos from your phone — of the person or the group. Optional.": "Fino a 30 foto dal telefono, della persona o del gruppo. Facoltativo.",
    "Photo": "Foto", "Remove photo": "Rimuovi foto", "# photo, # KB — they travel with your order.": "# foto, # KB, verrà inviata con l’ordine.", "# photos, # KB — they travel with your order.": "# foto, # KB, verranno inviate con l’ordine.",
    "JPG or PNG from your phone — we resize them for you.": "JPG o PNG dal telefono, le rimpiccioliamo noi.", "Up to # photos — we took the first #.": "Al massimo # foto. Abbiamo preso le prime #.",
    "“{f}” won't open or is over # MB — try another one.": "«{f}» non si apre o supera i # MB. Provi con un’altra foto.",

    "Where should we send it?": "Dove la inviamo?", "The song arrives in your inbox.": "La canzone arriva via e-mail.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>Da lei entro 24 ore dal pagamento, oppure la rimborsiamo.</strong> Qualcosa non va? Una correzione è gratuita.",
    "One last thing: what should we sing about?": "Un’ultima cosa: di che cosa deve parlare la canzone?", "One or two sentences are enough.": "Bastano una o due frasi.",
    "Email": "Indirizzo e-mail", "Your name (optional)": "Il suo nome (facoltativo)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Le canzoni riescono meglio con più dettagli. Aggiunga una o due frasi, oppure tocchi di nuovo per ricevere l’anteprima.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Scriva almeno una frase sulla persona. Se preferisce inviarla più tardi, tocchi di nuovo il pulsante di pagamento.",
    "Enter a valid email — that's where the song arrives.": "Controlli l’indirizzo e-mail: è lì che invieremo la canzone.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Per andare al pagamento, confermi i Termini e condizioni.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "La musica e la voce sono generate da un’IA, che ci aiuta anche con il testo. La base è la sua storia.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      'Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), n. registro imprese 207427793, Veliko Tarnovo, Bulgaria · ' + MAIL + ' · <a href="/en/privacy.html#cookies">Cookie</a>',
    "For": "Per", "Occasion": "Occasione", "Sound": "Stile", "style of our choice": "stile a nostra scelta", "other": "altra",
    "Custom song": "Canzone personalizzata", "Total": "Totale", "Paid when you order — receipt by email right away": "Si paga all’ordine, ricevuta subito via e-mail",

    "Next": "Avanti", "Next →": "Avanti →", "Skip": "Salta", "Pay": "Paga {x}", "Continue to payment": "Vai al pagamento", "Not sure yet? Hear a free sample first": "Prima ascolti un’anteprima gratis",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · pronta entro 24 ore dal pagamento o rimborso",
    "Secure payment by Stripe. We never see your card details.": "Pagamento sicuro con Stripe. Non vediamo mai i dati della sua carta.",
    "Sending…": "Invio in corso …", "Uploading photos…": "Caricamento delle foto …", "Uploading your recording…": "Caricamento della registrazione …",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Non siamo riusciti a inviare la richiesta. Riprovi tra poco oppure scriva a sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Il server al momento non è raggiungibile. Le sue risposte sono salvate su questo dispositivo: riprovi tra un minuto.",
    "Or send the order from your email app →": "Oppure invii l’ordine dalla sua app di posta →", "Download your recording to send it yourself →": "Scarichi la registrazione e la invii lei →",

    "Your request is in": "Abbiamo ricevuto la sua storia",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Facciamo la sua canzone e inviamo il ritornello, fino a 30 secondi, a <strong id="otkas-email"></strong>. Se l’e-mail non arriva, controlli anche la cartella dello spam.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Non vuole aspettare? Paghi adesso e la canzone completa sarà da lei entro 24 ore.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Vai al pagamento · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "L’anteprima gratuita è il ritornello della sua canzone, una per indirizzo e-mail. Domande? Scriva a " + MAIL + ".",
    "We've got your story": "Abbiamo ricevuto la sua storia",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'La sua storia è arrivata. In questo momento non è possibile pagare: le invieremo a breve un link di pagamento via e-mail. La canzone è pronta entro 24 ore dal pagamento.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Domande? Scriva a " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Torna alla pagina iniziale</a>',
    "My orders": "I miei ordini", "Received": "Ricevuto", "Done": "Fatto", "Close": "Chiudi",
    "A song for": "Una canzone per {x}", "A song for you": "Una canzone per lei"
  }
};
