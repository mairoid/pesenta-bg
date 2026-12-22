// Испански, Испания (22.12.2026): формата с плочки, /es/order.html. Ключът е английският надпис от en/order.html
// или от order.js / forma.js; „#“ е число, „{x}“ — името. На „usted“, като останалата част от /es/.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Испански", locale: "es-ES", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici/es.mjs */
  kusi: { "Акустична китара": "Guitarra acústica", "Ретро / естрада": "Melódica, años 60 y 70" },
  t: {
    "Order a song | Pesenta": "Encargar una canción | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Unas pocas preguntas y su canción queda encargada: 19,90 €, lista en 24 horas tras el pago o le devolvemos el dinero.",
    "Skip to content": "Ir al contenido", "Hear samples": "Escuchar un ejemplo", "Pesenta — home": "{MARKA} – inicio",
    "Back to the home page": "Volver al inicio", "Back": "Atrás", "Progress": "Progreso", "1 of 9": "1 de 9", "of": "de",
    "Ready within 24 hours — or your money back": "Lista en 24 horas tras el pago, o le devolvemos el dinero",
    "One revision is free": "Una corrección es gratuita",
    "A free photo collage with the song": "Un collage de fotos de regalo con la canción",
    "Your song": "Su canción", "It comes together as you answer": "Va tomando forma con cada respuesta",

    "Who is the song for?": "¿Para quién es la canción?", "Who is it for?": "¿Para quién es?", "Pick one and we'll go on.": "Toque una opción y seguimos.",
    "Partner": "Pareja", "Mom / Dad": "Mamá / Papá", "Friend": "Amigo / Amiga", "Sibling": "Hermano / Hermana", "Grandparent": "Abuela / Abuelo",
    "Son / Daughter": "Hijo / Hija", "Coworker": "Colega de trabajo", "For me": "Para mí", "Boss": "Jefe / Jefa", "Godparent": "Padrino / Madrina",
    "Teacher": "Profesor / Profesora", "Best man / Maid of honour": "Testigo de boda", "Hunter": "Cazador / Cazadora", "Coach": "Entrenador / Entrenadora", "Someone else": "Otra persona",

    "What's their name?": "¿Cómo se llama la persona?", "What's your name?": "¿Cómo se llama usted?",
    "A name or a nickname — the way it should sound in the song.": "El nombre o el apodo, tal como debe cantarse.",
    "e.g. Sam, Grandma Rose": "p. ej., Carmen, abuelo Paco",

    "What's the occasion?": "¿Qué se celebra?",
    "Christmas": "Navidad", "Birthday": "Cumpleaños", "Anniversary": "Aniversario", "Wedding": "Boda", "Milestone": "Cumpleaños redondo", "Milestone birthday": "Cumpleaños redondo (40, 50, 60…)",
    "Love": "Declaración de amor", "Declaration of love": "Declaración de amor", "New baby": "Nacimiento", "Just for fun": "Porque sí", "Just for fun / surprise": "Porque sí / Sorpresa",
    "New Year": "Año Nuevo", "Valentine's": "San Valentín", "Valentine's Day": "San Valentín", "Graduation": "Graduación", "Bachelor party": "Despedida de soltero", "Bachelorette party": "Despedida de soltera",
    "Christening": "Bautizo", "Retirement": "Jubilación", "Engagement": "Compromiso", "Prom / school graduation": "Fin de bachillerato", "18th birthday": "18 años",
    "Company event": "Fiesta de empresa", "Housewarming": "Casa nueva", "Something else": "Otra ocasión", "More occasions": "Más ocasiones",

    "What mood?": "¿Cómo debe sonar?", "How it should feel when they hear it.": "Lo que se debe sentir al escucharla.",
    "Upbeat": "Alegre", "Touching": "Emotiva", "Romantic": "Romántica", "Funny": "Divertida", "Epic": "Épica", "Nostalgic": "Nostálgica",

    "Who should sing?": "¿Quién debe cantar?", "You can just go on — we'll choose.": "Puede seguir sin más y elegimos nosotros.",
    "You choose": "Me da igual", "Male voice": "Un hombre", "Female voice": "Una mujer", "Duet": "A dúo",

    "What style of music?": "¿Qué estilo de música?", "Up to two styles. Not sure? Leave it to us.": "Hasta dos estilos. ¿No lo tiene claro? Déjelo en nuestras manos.", "More styles": "Más estilos",

    "Tell us about them": "Cuéntenos cómo es la persona", "Tell us about": "Cuéntenos cómo es {x}", "Tell us about yourself": "Cuéntenos cómo es usted",
    "Three or four sentences are enough. Write the way you talk.": "Con tres o cuatro frases basta. Escriba como habla.",
    "How you met": "Cómo se conocieron", "What they love": "Lo que más le gusta", "A funny moment": "Un momento divertido", "Nickname or catchphrase": "Apodo o frase típica",
    "What you're thankful for": "Qué le agradece", "Be sure to mention": "No puede faltar", "Don't mention": "Mejor no mencionar",
    "We met …": "Nos conocimos", "More than anything they love …": "Lo que más le gusta en el mundo es", "The funniest thing that happened to us was …": "Lo más divertido que nos ha pasado fue",
    "Everyone knows them for …": "Todo el mundo conoce su frase:", "I want to say thank you for …": "Quiero dar las gracias por", "Be sure to mention …": "No puede faltar:", "Please don't mention …": "Por favor, no mencionen",
    "Moments, in-jokes, memories…": "Anécdotas, bromas privadas, recuerdos…",
    "Say it out loud": "Contarlo de viva voz", "You talk — your words appear in the box above.": "Usted habla y sus palabras aparecen en el recuadro de arriba.", "Delete the recording": "Borrar la grabación",
    "Record again": "Grabar de nuevo", "Stop recording": "Detener la grabación",
    "Done. Check the text above — you can keep editing it.": "Hecho. Revise el texto de arriba; puede seguir modificándolo.",
    "The recording is ready (# KB) and travels with your order.": "La grabación está lista (# KB) y se enviará con su pedido.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "El dictado no está permitido, pero estamos grabando. También puede escribirlo.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Le escuchamos. Tómese su tiempo y, al terminar, toque «Detener la grabación».",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Estamos grabando su voz. Para el texto automático use Chrome, o escriba la historia.",
    "No access to the microphone. Allow it in your browser or type the story.": "No hay acceso al micrófono. Permítalo en el navegador o escriba la historia.",
    "Recording deleted. Record again or type the story.": "Grabación borrada. Grabe de nuevo o escriba la historia.",

    "Got any photos?": "¿Tiene fotos?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Con cada canción regalamos un collage de fotos. Con las suyas será personal.",
    "Add photos": "Añadir fotos", "Add more": "Añadir más", "Up to 30 photos from your phone — of the person or the group. Optional.": "Hasta 30 fotos del móvil, de la persona o del grupo. Opcional.",
    "Photo": "Foto", "Remove photo": "Quitar la foto", "# photo, # KB — they travel with your order.": "# foto, # KB, se enviará con su pedido.", "# photos, # KB — they travel with your order.": "# fotos, # KB, se enviarán con su pedido.",
    "JPG or PNG from your phone — we resize them for you.": "JPG o PNG del móvil; las reducimos nosotros.", "Up to # photos — we took the first #.": "Máximo # fotos. Hemos tomado las primeras #.",
    "“{f}” won't open or is over # MB — try another one.": "«{f}» no se abre o supera los # MB. Pruebe con otra foto.",

    "Where should we send it?": "¿Adónde se la enviamos?", "The song arrives in your inbox.": "La canción llega por correo electrónico.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>En su correo en 24 horas tras el pago, o le devolvemos el dinero.</strong> ¿Algo no encaja? Una corrección es gratuita.",
    "One last thing: what should we sing about?": "Una última cosa: ¿de qué debe hablar la canción?", "One or two sentences are enough.": "Con una o dos frases basta.",
    "Email": "Correo electrónico", "Your name (optional)": "Su nombre (opcional)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Las canciones quedan mejor con más detalles. Añada una o dos frases, o toque otra vez para recibir el fragmento.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Escriba al menos una frase sobre la persona. Si prefiere enviarla más tarde, toque otra vez el botón de pago.",
    "Enter a valid email — that's where the song arrives.": "Revise el correo electrónico, por favor: ahí enviaremos la canción.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Para ir al pago, confirme que acepta las condiciones.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "La música y la voz las genera una IA, y también nos ayuda con la letra. La base es su historia.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      'Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), n.º de empresa 207427793, Veliko Tarnovo, Bulgaria · ' + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Para", "Occasion": "Ocasión", "Sound": "Estilo", "style of our choice": "estilo a nuestra elección", "other": "otro",
    "Custom song": "Canción personalizada", "Total": "Total", "Paid when you order — receipt by email right away": "Se paga al hacer el pedido; justificante inmediato por correo",

    "Next": "Seguir", "Next →": "Seguir →", "Skip": "Omitir", "Pay": "Pagar {x}", "Continue to payment": "Ir al pago", "Not sure yet? Hear a free sample first": "Antes, escuchar gratis el estribillo",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · en 24 horas tras el pago o le devolvemos el dinero",
    "Secure payment by Stripe. We never see your card details.": "Pago seguro con Stripe. Nunca vemos los datos de su tarjeta.",
    "Sending…": "Enviando…", "Uploading photos…": "Subiendo las fotos…", "Uploading your recording…": "Subiendo la grabación…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "No se ha podido enviar la solicitud. Inténtelo de nuevo en un momento o escriba a sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Ahora mismo no hay conexión con el servidor. Sus respuestas están guardadas en este dispositivo; inténtelo de nuevo en un minuto.",
    "Or send the order from your email app →": "O enviar el pedido desde su aplicación de correo →", "Download your recording to send it yourself →": "Descargar la grabación para enviarla por su cuenta →",

    "Your request is in": "Hemos recibido su historia",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Haremos su canción y enviaremos el estribillo, hasta 30 segundos, a <strong id="otkas-email"></strong>. Si no le llega el correo, mire también en la carpeta de spam.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "¿No quiere esperar? Pague ahora y tendrá la canción completa en 24 horas.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Ir al pago · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "La muestra gratuita es el estribillo de su canción, una por dirección de correo. ¿Preguntas? Escriba a " + MAIL + ".",
    "We've got your story": "Hemos recibido su historia",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Su historia nos ha llegado. Ahora mismo no se puede pagar; en breve le enviaremos un enlace de pago por correo electrónico. La canción está lista en 24 horas tras el pago.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "¿Preguntas? Escriba a " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Volver al inicio</a>',
    "My orders": "Mis pedidos", "Received": "Recibido", "Done": "Listo", "Close": "Cerrar",
    "A song for": "Una canción para {x}", "A song for you": "Una canción para usted"
  }
};
