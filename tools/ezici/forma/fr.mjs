// Френски (22.12.2026): формата с плочки, /fr/order.html. Ключът е английският надпис от en/order.html
// или от order.js / forma.js; „#“ е число, „{x}“ — името. На „vous“, като останалата част от /fr/.
// Пред « » ! ? : ; и € стои непрекъсваем интервал (U+00A0). „Racontez-nous {x}“ е нарочно без „de“ (иначе d’Anne).
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Френски", locale: "fr-FR", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici/fr.mjs */
  kusi: { "Рап / Хип-хоп": "Rap" },
  t: {
    "Order a song | Pesenta": "Commander une chanson | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Quelques questions rapides et votre chanson est commandée : 19,90 €, prête dans les 24 heures après le paiement ou remboursée.",
    "Skip to content": "Aller au contenu", "Hear samples": "Écouter un exemple", "Pesenta — home": "{MARKA} – accueil",
    "Back to the home page": "Retour à l’accueil", "Back": "Retour", "Progress": "Progression", "1 of 9": "1 sur 9", "of": "sur",
    "Ready within 24 hours — or your money back": "Prête dans les 24 heures après le paiement, ou remboursée",
    "One revision is free": "Une correction est gratuite",
    "A free photo collage with the song": "Un collage photo offert avec la chanson",
    "Your song": "Votre chanson", "It comes together as you answer": "Elle prend forme au fil de vos réponses",

    "Who is the song for?": "Pour qui est la chanson ?", "Who is it for?": "C’est pour qui ?", "Pick one and we'll go on.": "Touchez une réponse et on continue.",
    "Partner": "Conjoint / Conjointe", "Mom / Dad": "Maman / Papa", "Friend": "Ami / Amie", "Sibling": "Frère / Sœur", "Grandparent": "Mamie / Papi",
    "Son / Daughter": "Fils / Fille", "Coworker": "Collègue", "For me": "Pour moi", "Boss": "Chef / Cheffe", "Godparent": "Parrain / Marraine",
    "Teacher": "Prof", "Best man / Maid of honour": "Témoin de mariage", "Hunter": "Chasseur / Chasseuse", "Coach": "Coach", "Someone else": "Quelqu’un d’autre",

    "What's their name?": "Quel est son prénom ?", "What's your name?": "Quel est votre prénom ?",
    "A name or a nickname — the way it should sound in the song.": "Un prénom ou un surnom, tel qu’il doit être chanté.",
    "e.g. Sam, Grandma Rose": "p. ex. Michel, mamie Jeanne",

    "What's the occasion?": "Quelle est l’occasion ?",
    "Christmas": "Noël", "Birthday": "Anniversaire", "Anniversary": "Anniversaire de couple", "Wedding": "Mariage", "Milestone": "Anniversaire à chiffre rond", "Milestone birthday": "Anniversaire à chiffre rond",
    "Love": "Déclaration d’amour", "Declaration of love": "Déclaration d’amour", "New baby": "Naissance", "Just for fun": "Pour le plaisir", "Just for fun / surprise": "Pour le plaisir / Surprise",
    "New Year": "Nouvel An", "Valentine's": "Saint-Valentin", "Valentine's Day": "Saint-Valentin", "Graduation": "Diplôme", "Bachelor party": "EVG / futur marié", "Bachelorette party": "EVJF / future mariée",
    "Christening": "Baptême", "Retirement": "Départ à la retraite", "Engagement": "Fiançailles", "Prom / school graduation": "Réussite au bac", "18th birthday": "18 ans",
    "Company event": "Fête d’entreprise", "Housewarming": "Crémaillère", "Something else": "Autre occasion", "More occasions": "Plus d’occasions",

    "What mood?": "Quelle ambiance ?", "How it should feel when they hear it.": "Ce qu’on doit ressentir en l’écoutant.",
    "Upbeat": "Joyeuse", "Touching": "Émouvante", "Romantic": "Romantique", "Funny": "Drôle", "Epic": "Épique", "Nostalgic": "Nostalgique",

    "Who should sing?": "Qui doit chanter ?", "You can just go on — we'll choose.": "Vous pouvez simplement continuer, nous choisirons.",
    "You choose": "Peu importe", "Male voice": "Un homme", "Female voice": "Une femme", "Duet": "Un duo",

    "What style of music?": "Quel style de musique ?", "Up to two styles. Not sure? Leave it to us.": "Deux styles au maximum. Vous hésitez ? Laissez-nous faire.", "More styles": "Plus de styles",

    "Tell us about them": "Parlez-nous de cette personne", "Tell us about": "Racontez-nous {x}", "Tell us about yourself": "Parlez-nous de vous",
    "Three or four sentences are enough. Write the way you talk.": "Trois ou quatre phrases suffisent. Écrivez comme vous parlez.",
    "How you met": "Votre rencontre", "What they love": "Ce que la personne aime", "A funny moment": "Un moment drôle", "Nickname or catchphrase": "Surnom ou phrase fétiche",
    "What you're thankful for": "Pourquoi vous dites merci", "Be sure to mention": "À mentionner absolument", "Don't mention": "À ne pas mentionner",
    "We met …": "Notre rencontre :", "More than anything they love …": "Sa plus grande passion :", "The funniest thing that happened to us was …": "Le plus drôle qui nous soit arrivé :",
    "Everyone knows them for …": "Tout le monde connaît sa phrase fétiche :", "I want to say thank you for …": "Je veux dire merci pour", "Be sure to mention …": "À mentionner absolument :", "Please don't mention …": "Merci de ne pas mentionner :",
    "Moments, in-jokes, memories…": "Anecdotes, blagues entre vous, souvenirs…",
    "Say it out loud": "Raconter de vive voix", "You talk — your words appear in the box above.": "Vous parlez, et vos mots s’affichent dans le champ ci-dessus.", "Delete the recording": "Supprimer l’enregistrement",
    "Record again": "Enregistrer à nouveau", "Stop recording": "Arrêter l’enregistrement",
    "Done. Check the text above — you can keep editing it.": "C’est fait. Relisez le texte ci-dessus, vous pouvez encore le modifier.",
    "The recording is ready (# KB) and travels with your order.": "L’enregistrement est prêt (# Ko) et sera envoyé avec votre commande.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "La dictée n’est pas autorisée, mais l’enregistrement est en cours. Vous pouvez aussi écrire.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Nous vous écoutons. Prenez votre temps, puis touchez « Arrêter l’enregistrement ».",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Votre voix est en cours d’enregistrement. Pour la transcription automatique, utilisez Chrome, ou écrivez l’histoire.",
    "No access to the microphone. Allow it in your browser or type the story.": "Pas d’accès au micro. Autorisez-le dans votre navigateur ou écrivez l’histoire.",
    "Recording deleted. Record again or type the story.": "Enregistrement supprimé. Recommencez ou écrivez l’histoire.",

    "Got any photos?": "Avez-vous des photos ?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Un collage photo est offert avec chaque chanson. Avec vos photos, il devient personnel.",
    "Add photos": "Ajouter des photos", "Add more": "En ajouter d’autres", "Up to 30 photos from your phone — of the person or the group. Optional.": "Jusqu’à 30 photos depuis votre téléphone, de la personne ou du groupe. Facultatif.",
    "Photo": "Photo", "Remove photo": "Supprimer la photo", "# photo, # KB — they travel with your order.": "# photo, # Ko, envoyée avec votre commande.", "# photos, # KB — they travel with your order.": "# photos, # Ko, envoyées avec votre commande.",
    "JPG or PNG from your phone — we resize them for you.": "JPG ou PNG depuis votre téléphone, nous les réduisons nous-mêmes.", "Up to # photos — we took the first #.": "# photos au maximum. Nous avons gardé les # premières.",
    "“{f}” won't open or is over # MB — try another one.": "« {f} » ne s’ouvre pas ou dépasse # Mo. Essayez avec une autre photo.",

    "Where should we send it?": "Où devons-nous l’envoyer ?", "The song arrives in your inbox.": "La chanson arrive par e-mail.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>Chez vous dans les 24 heures après le paiement, ou remboursée.</strong> Quelque chose ne va pas ? Une correction est gratuite.",
    "One last thing: what should we sing about?": "Une dernière chose : de quoi doit parler la chanson ?", "One or two sentences are enough.": "Une ou deux phrases suffisent.",
    "Email": "Adresse e-mail", "Your name (optional)": "Votre nom (facultatif)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Les chansons sont plus belles avec plus de détails. Ajoutez une phrase ou deux, ou touchez à nouveau pour recevoir l’extrait.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Écrivez au moins une phrase sur la personne. Si vous préférez l’envoyer plus tard, touchez à nouveau le bouton de paiement.",
    "Enter a valid email — that's where the song arrives.": "Vérifiez l’adresse e-mail, s’il vous plaît : c’est là que nous enverrons la chanson.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Merci d’accepter les conditions générales pour passer au paiement.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "La musique et la voix sont générées par une IA, et elle nous aide aussi pour les paroles. Tout part de votre histoire.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      'Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), n° d’entreprise 207427793, Veliko Tarnovo, Bulgarie · ' + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Pour", "Occasion": "Occasion", "Sound": "Style", "style of our choice": "style choisi par nous", "other": "autre",
    "Custom song": "Chanson personnalisée", "Total": "Total", "Paid when you order — receipt by email right away": "Paiement à la commande, justificatif immédiat par e-mail",

    "Next": "Continuer", "Next →": "Continuer →", "Skip": "Passer", "Pay": "Payer {x}", "Continue to payment": "Passer au paiement", "Not sure yet? Hear a free sample first": "Écouter d’abord un extrait gratuit",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · prête dans les 24 heures après le paiement ou remboursée",
    "Secure payment by Stripe. We never see your card details.": "Paiement sécurisé par Stripe. Nous ne voyons jamais les données de votre carte.",
    "Sending…": "Envoi en cours…", "Uploading photos…": "Envoi des photos…", "Uploading your recording…": "Envoi de l’enregistrement…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Votre demande n’a pas pu être envoyée. Réessayez dans un instant ou écrivez-nous à sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Le serveur est injoignable pour le moment. Vos réponses sont enregistrées sur cet appareil, réessayez dans une minute.",
    "Or send the order from your email app →": "Ou envoyer la commande depuis votre messagerie →", "Download your recording to send it yourself →": "Télécharger l’enregistrement pour l’envoyer vous-même →",

    "Your request is in": "Nous avons bien reçu votre histoire",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Nous créons votre chanson et nous envoyons le refrain, jusqu’à 30 secondes, à <strong id="otkas-email"></strong>. Si vous ne recevez rien, pensez à regarder dans vos courriers indésirables.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Vous ne voulez pas attendre ? Payez maintenant et la chanson entière sera chez vous dans les 24 heures.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Passer au paiement · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "L’extrait gratuit, c’est le refrain de votre chanson, un seul par adresse e-mail. Des questions ? Écrivez-nous à " + MAIL + ".",
    "We've got your story": "Nous avons bien reçu votre histoire",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Votre histoire nous est bien parvenue. Le paiement est indisponible pour le moment, nous vous enverrons bientôt un lien de paiement par e-mail. La chanson est prête dans les 24 heures après le paiement.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Des questions ? Écrivez-nous à " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Retour à l’accueil</a>',
    "My orders": "Mes commandes", "Received": "Reçue", "Done": "Terminé", "Close": "Fermer",
    "A song for": "Une chanson pour {x}", "A song for you": "Une chanson pour vous"
  }
};
