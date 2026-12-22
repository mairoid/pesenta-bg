// Португалски, Португалия (22.12.2026): формата с плочки, /pt/order.html. Ключът е английският надпис от en/order.html
// или от order.js / forma.js; „#“ е число, „{x}“ — името. Учтива форма (трето лице, без „você“), като останалата част от /pt/.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Португалски", locale: "pt-PT", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici/pt.mjs */
  kusi: { "Португалска народна музика (весела, с акордеон, кавакиньо и китара)": "Popular, de arraial", "Рап / Хип-хоп": "Rap", "Акустична китара": "Guitarra acústica" },
  t: {
    "Order a song | Pesenta": "Encomendar uma canção | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Umas perguntas rápidas e a sua canção fica encomendada: 19,90 €, pronta em 24 horas após o pagamento ou devolvemos o dinheiro.",
    "Skip to content": "Ir para o conteúdo", "Hear samples": "Ouvir um exemplo", "Pesenta — home": "{MARKA} – página inicial",
    "Back to the home page": "Voltar à página inicial", "Back": "Voltar", "Progress": "Progresso", "1 of 9": "1 de 9", "of": "de",
    "Ready within 24 hours — or your money back": "Pronta em 24 horas após o pagamento, ou devolvemos o dinheiro",
    "One revision is free": "Uma correção é gratuita",
    "A free photo collage with the song": "Uma colagem de fotos grátis com a canção",
    "Your song": "A sua canção", "It comes together as you answer": "Ganha forma a cada resposta",

    "Who is the song for?": "Para quem é a canção?", "Who is it for?": "Para quem é?", "Pick one and we'll go on.": "Toque numa opção e seguimos.",
    "Partner": "Cara-metade", "Mom / Dad": "Mãe / Pai", "Friend": "Amigo / Amiga", "Sibling": "Irmão / Irmã", "Grandparent": "Avó / Avô",
    "Son / Daughter": "Filho / Filha", "Coworker": "Colega de trabalho", "For me": "Para mim", "Boss": "Chefe", "Godparent": "Padrinho / Madrinha",
    "Teacher": "Professor / Professora", "Best man / Maid of honour": "Padrinhos de casamento", "Hunter": "Caçador / Caçadora", "Coach": "Treinador / Treinadora", "Someone else": "Outra pessoa",

    "What's their name?": "Como se chama a pessoa?", "What's your name?": "Qual é o seu nome?",
    "A name or a nickname — the way it should sound in the song.": "O nome ou a alcunha, tal como deve ser cantado.",
    "e.g. Sam, Grandma Rose": "p. ex., Fernando, avó Lurdes",

    "What's the occasion?": "Qual é a ocasião?",
    "Christmas": "Natal", "Birthday": "Aniversário", "Anniversary": "Aniversário de casamento", "Wedding": "Casamento", "Milestone": "50, 60, 70 anos…", "Milestone birthday": "Aniversário especial (50, 60, 70 anos…)",
    "Love": "Declaração de amor", "Declaration of love": "Declaração de amor", "New baby": "Nascimento", "Just for fun": "Só porque sim", "Just for fun / surprise": "Só porque sim / Surpresa",
    "New Year": "Ano Novo", "Valentine's": "Dia dos Namorados", "Valentine's Day": "Dia dos Namorados", "Graduation": "Fim de curso", "Bachelor party": "Despedida de solteiro", "Bachelorette party": "Despedida de solteira",
    "Christening": "Batizado", "Retirement": "Reforma", "Engagement": "Noivado", "Prom / school graduation": "Baile de finalistas", "18th birthday": "18 anos",
    "Company event": "Festa da empresa", "Housewarming": "Casa nova", "Something else": "Outra ocasião", "More occasions": "Mais ocasiões",

    "What mood?": "Como deve soar?", "How it should feel when they hear it.": "O que se deve sentir ao ouvi-la.",
    "Upbeat": "Alegre", "Touching": "Comovente", "Romantic": "Romântica", "Funny": "Divertida", "Epic": "Épica", "Nostalgic": "Nostálgica",

    "Who should sing?": "Quem deve cantar?", "You can just go on — we'll choose.": "Pode simplesmente continuar, nós escolhemos.",
    "You choose": "Tanto faz", "Male voice": "Um homem", "Female voice": "Uma mulher", "Duet": "Dueto",

    "What style of music?": "Que estilo de música?", "Up to two styles. Not sure? Leave it to us.": "Até dois estilos. Na dúvida, deixe connosco.", "More styles": "Mais estilos",

    "Tell us about them": "Fale-nos da pessoa", "Tell us about": "Fale-nos de {x}", "Tell us about yourself": "Fale-nos de si",
    "Three or four sentences are enough. Write the way you talk.": "Bastam três ou quatro frases. Escreva como fala.",
    "How you met": "Como se conheceram", "What they love": "O que a pessoa adora", "A funny moment": "Um momento divertido", "Nickname or catchphrase": "Alcunha ou frase típica",
    "What you're thankful for": "O que quer agradecer", "Be sure to mention": "Não pode faltar", "Don't mention": "Não mencionar",
    "We met …": "Conhecemo-nos", "More than anything they love …": "A sua maior paixão:", "The funniest thing that happened to us was …": "A coisa mais divertida que nos aconteceu foi",
    "Everyone knows them for …": "Toda a gente conhece a sua frase:", "I want to say thank you for …": "Quero agradecer por", "Be sure to mention …": "Não pode faltar:", "Please don't mention …": "Por favor, não mencionem",
    "Moments, in-jokes, memories…": "Episódios, piadas só vossas, memórias…",
    "Say it out loud": "Contar de viva voz", "You talk — your words appear in the box above.": "Basta falar, e as suas palavras aparecem no campo acima.", "Delete the recording": "Apagar a gravação",
    "Record again": "Gravar de novo", "Stop recording": "Parar a gravação",
    "Done. Check the text above — you can keep editing it.": "Já está. Reveja o texto acima, pode continuar a alterá-lo.",
    "The recording is ready (# KB) and travels with your order.": "A gravação está pronta (# KB) e segue com a encomenda.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "O ditado não está autorizado, mas estamos a gravar. Também pode escrever.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Estamos a ouvir. Fale com calma e, no fim, toque em «Parar a gravação».",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Estamos a gravar a sua voz. Para o texto automático use o Chrome, ou escreva a história.",
    "No access to the microphone. Allow it in your browser or type the story.": "Sem acesso ao microfone. Autorize-o no navegador ou escreva a história.",
    "Recording deleted. Record again or type the story.": "Gravação apagada. Grave de novo ou escreva a história.",

    "Got any photos?": "Tem fotografias?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Com cada canção oferecemos uma colagem de fotos. Com as suas, fica pessoal.",
    "Add photos": "Adicionar fotos", "Add more": "Adicionar mais", "Up to 30 photos from your phone — of the person or the group. Optional.": "Até 30 fotos do telemóvel, da pessoa ou do grupo. Opcional.",
    "Photo": "Foto", "Remove photo": "Remover foto", "# photo, # KB — they travel with your order.": "# foto, # KB, segue com a encomenda.", "# photos, # KB — they travel with your order.": "# fotos, # KB, seguem com a encomenda.",
    "JPG or PNG from your phone — we resize them for you.": "JPG ou PNG do telemóvel, nós reduzimos o tamanho.", "Up to # photos — we took the first #.": "No máximo # fotos. Ficámos com as primeiras #.",
    "“{f}” won't open or is over # MB — try another one.": "«{f}» não abre ou tem mais de # MB. Experimente outra foto.",

    "Where should we send it?": "Para onde a enviamos?", "The song arrives in your inbox.": "A canção chega por e-mail.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>No seu e-mail em 24 horas após o pagamento, ou devolvemos o dinheiro.</strong> Algo não está bem? Uma correção é gratuita.",
    "One last thing: what should we sing about?": "Só mais uma coisa: de que deve falar a canção?", "One or two sentences are enough.": "Bastam uma ou duas frases.",
    "Email": "E-mail", "Your name (optional)": "O seu nome (opcional)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "As canções ficam mais bonitas com mais pormenores. Acrescente uma ou duas frases, ou toque outra vez para receber a amostra.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Escreva pelo menos uma frase sobre a pessoa. Se preferir enviá-la mais tarde, toque outra vez no botão de pagamento.",
    "Enter a valid email — that's where the song arrives.": "Verifique o e-mail, por favor: é para lá que enviamos a canção.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Aceite os Termos e condições para avançar para o pagamento.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "A música e a voz são geradas por inteligência artificial, que também nos ajuda na letra. A base é a sua história.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      'Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), n.º de empresa 207427793, Veliko Tarnovo, Bulgária · ' + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Para", "Occasion": "Ocasião", "Sound": "Estilo", "style of our choice": "estilo à nossa escolha", "other": "outra",
    "Custom song": "Canção personalizada", "Total": "Total", "Paid when you order — receipt by email right away": "Paga-se ao encomendar, recibo logo por e-mail",

    "Next": "Continuar", "Next →": "Continuar →", "Skip": "Saltar", "Pay": "Pagar {x}", "Continue to payment": "Ir para o pagamento", "Not sure yet? Hear a free sample first": "Primeiro, ouvir uma amostra grátis",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · em 24 horas após o pagamento ou devolvemos o dinheiro",
    "Secure payment by Stripe. We never see your card details.": "Pagamento seguro através da Stripe. Nunca vemos os dados do seu cartão.",
    "Sending…": "A enviar…", "Uploading photos…": "A enviar as fotos…", "Uploading your recording…": "A enviar a gravação…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Não foi possível enviar o pedido. Tente outra vez daqui a pouco ou escreva para sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "De momento não há ligação ao servidor. As suas respostas estão guardadas neste dispositivo, tente outra vez daqui a um minuto.",
    "Or send the order from your email app →": "Ou enviar a encomenda pela sua aplicação de e-mail →", "Download your recording to send it yourself →": "Descarregar a gravação para a enviar à parte →",

    "Your request is in": "Recebemos a sua história",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Vamos fazer a sua canção e enviar o refrão, até 30 segundos, para <strong id="otkas-email"></strong>. Se o e-mail não chegar, veja também na pasta de spam.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Não quer esperar? Pague agora e a canção completa chega em 24 horas.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Ir para o pagamento · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "A amostra grátis é o refrão da sua canção, uma por endereço de e-mail. Dúvidas? Escreva para " + MAIL + ".",
    "We've got your story": "Recebemos a sua história",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'A sua história chegou. De momento não é possível pagar; em breve enviamos-lhe um link de pagamento por e-mail. A canção fica pronta em 24 horas após o pagamento.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Dúvidas? Escreva para " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Voltar à página inicial</a>',
    "My orders": "As minhas encomendas", "Received": "Recebida", "Done": "Concluído", "Close": "Fechar",
    "A song for": "Uma canção para {x}", "A song for you": "Uma canção para si"
  }
};
