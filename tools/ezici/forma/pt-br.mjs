// Бразилски португалски (22.12.2026): формата с плочки, /pt-br/order.html. Ключът е английският надпис от en/order.html
// или от order.js / forma.js; „#“ е число, „{x}“ — името. На „você“, като останалата част от /pt-br/.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Португалски (Бразилия)", locale: "pt-BR", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici/pt-br.mjs */
  kusi: { "Рап / Хип-хоп": "Rap" },
  t: {
    "Order a song | Pesenta": "Encomendar uma música | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Umas perguntas rápidas e sua música está encomendada: 19,90 €, pronta em até 24 horas após o pagamento ou devolvemos o seu dinheiro.",
    "Skip to content": "Ir para o conteúdo", "Hear samples": "Ouvir um exemplo", "Pesenta — home": "{MARKA} – página inicial",
    "Back to the home page": "Voltar para o início", "Back": "Voltar", "Progress": "Progresso", "1 of 9": "1 de 9", "of": "de",
    "Ready within 24 hours — or your money back": "Pronta em até 24 horas após o pagamento, ou devolvemos o seu dinheiro",
    "One revision is free": "Uma correção é grátis",
    "A free photo collage with the song": "Uma colagem de fotos grátis com a música",
    "Your song": "Sua música", "It comes together as you answer": "Ela vai tomando forma a cada resposta",

    "Who is the song for?": "Para quem é a música?", "Who is it for?": "Para quem é?", "Pick one and we'll go on.": "Toque em uma opção e a gente continua.",
    "Partner": "Meu amor", "Mom / Dad": "Mãe / Pai", "Friend": "Amigo / Amiga", "Sibling": "Irmão / Irmã", "Grandparent": "Vó / Vô",
    "Son / Daughter": "Filho / Filha", "Coworker": "Colega de trabalho", "For me": "Para mim", "Boss": "Chefe", "Godparent": "Padrinho / Madrinha",
    "Teacher": "Professor / Professora", "Best man / Maid of honour": "Padrinhos de casamento", "Hunter": "Caçador / Caçadora", "Coach": "Treinador / Treinadora", "Someone else": "Outra pessoa",

    "What's their name?": "Qual é o nome da pessoa?", "What's your name?": "Qual é o seu nome?",
    "A name or a nickname — the way it should sound in the song.": "Nome ou apelido, do jeito que deve ser cantado.",
    "e.g. Sam, Grandma Rose": "ex.: Cida, vó Maria",

    "What's the occasion?": "Qual é a ocasião?",
    "Christmas": "Natal", "Birthday": "Aniversário", "Anniversary": "Bodas / Namoro", "Wedding": "Casamento", "Milestone": "50, 60, 70 anos…", "Milestone birthday": "Aniversário redondo (50, 60, 70 anos…)",
    "Love": "Declaração de amor", "Declaration of love": "Declaração de amor", "New baby": "Nascimento", "Just for fun": "Só por diversão", "Just for fun / surprise": "Só por diversão / Surpresa",
    "New Year": "Ano-Novo", "Graduation": "Formatura", "Bachelor party": "Despedida de solteiro", "Bachelorette party": "Despedida de solteira",
    "Christening": "Batizado", "Retirement": "Aposentadoria", "Engagement": "Noivado", "Prom / school graduation": "Fim do ensino médio", "18th birthday": "18 anos",
    "Company event": "Festa da empresa", "Housewarming": "Casa nova", "Something else": "Outra ocasião", "More occasions": "Mais ocasiões",

    "What mood?": "Qual é o clima?", "How it should feel when they hear it.": "O que a pessoa deve sentir quando ouvir.",
    "Upbeat": "Alegre", "Touching": "Emocionante", "Romantic": "Romântico", "Funny": "Divertido", "Epic": "Épico", "Nostalgic": "Nostálgico",

    "Who should sing?": "Quem deve cantar?", "You can just go on — we'll choose.": "Pode seguir em frente, a gente escolhe.",
    "You choose": "Tanto faz", "Male voice": "Um homem", "Female voice": "Uma mulher", "Duet": "Dueto",

    "What style of music?": "Qual estilo musical?", "Up to two styles. Not sure? Leave it to us.": "Até dois estilos. Na dúvida, deixe com a gente.", "More styles": "Mais estilos",

    "Tell us about them": "Conte sobre a pessoa", "Tell us about": "Conte sobre {x}", "Tell us about yourself": "Conte sobre você",
    "Three or four sentences are enough. Write the way you talk.": "Três ou quatro frases já bastam. Escreva do jeito que você fala.",
    "How you met": "Como se conheceram", "What they love": "O que a pessoa ama", "A funny moment": "Um momento engraçado", "Nickname or catchphrase": "Apelido ou frase típica",
    "What you're thankful for": "O que quer agradecer", "Be sure to mention": "Não pode faltar", "Don't mention": "Não mencionar",
    "We met …": "A gente se conheceu", "More than anything they love …": "O que essa pessoa mais ama é", "The funniest thing that happened to us was …": "A coisa mais engraçada que já aconteceu com a gente foi",
    "Everyone knows them for …": "Todo mundo conhece a frase:", "I want to say thank you for …": "Quero agradecer por", "Be sure to mention …": "Não pode faltar:", "Please don't mention …": "Por favor, não mencionem",
    "Moments, in-jokes, memories…": "Momentos, piadas internas, lembranças…",
    "Say it out loud": "Contar falando", "You talk — your words appear in the box above.": "Você fala e as palavras aparecem no campo acima.", "Delete the recording": "Apagar a gravação",
    "Record again": "Gravar de novo", "Stop recording": "Parar a gravação",
    "Done. Check the text above — you can keep editing it.": "Pronto. Confira o texto acima, você ainda pode mudar o que quiser.",
    "The recording is ready (# KB) and travels with your order.": "A gravação está pronta (# KB) e vai junto com o pedido.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "O ditado não está liberado, mas estamos gravando. Se preferir, digite.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Estamos ouvindo. Fale com calma e toque em “Parar a gravação” quando terminar.",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Estamos gravando sua voz. Para o texto automático, use o Chrome, ou digite a história.",
    "No access to the microphone. Allow it in your browser or type the story.": "Sem acesso ao microfone. Libere no navegador ou digite a história.",
    "Recording deleted. Record again or type the story.": "Gravação apagada. Grave de novo ou digite a história.",

    "Got any photos?": "Você tem fotos?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Toda música vem com uma colagem de fotos grátis. Com as suas fotos, ela fica pessoal.",
    "Add photos": "Adicionar fotos", "Add more": "Adicionar mais", "Up to 30 photos from your phone — of the person or the group. Optional.": "Até 30 fotos do celular, da pessoa ou da turma. Opcional.",
    "Photo": "Foto", "Remove photo": "Remover foto", "# photo, # KB — they travel with your order.": "# foto, # KB, vai junto com o pedido.", "# photos, # KB — they travel with your order.": "# fotos, # KB, vão junto com o pedido.",
    "JPG or PNG from your phone — we resize them for you.": "JPG ou PNG do celular, a gente diminui o tamanho.", "Up to # photos — we took the first #.": "No máximo # fotos. Ficamos com as primeiras #.",
    "“{f}” won't open or is over # MB — try another one.": "“{f}” não abre ou passa de # MB. Tente outra foto.",

    "Where should we send it?": "Para onde a gente manda?", "The song arrives in your inbox.": "A música chega por e-mail.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>No seu e-mail em até 24 horas após o pagamento, ou devolvemos o seu dinheiro.</strong> Algo não ficou bom? Uma correção é grátis.",
    "One last thing: what should we sing about?": "Só mais uma coisa: sobre o que a música deve falar?", "One or two sentences are enough.": "Uma ou duas frases já bastam.",
    "Email": "E-mail", "Your name (optional)": "Seu nome (opcional)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "As músicas ficam mais bonitas com mais detalhes. Acrescente uma ou duas frases, ou toque de novo para receber o trecho.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Escreva pelo menos uma frase sobre a pessoa. Se preferir mandar depois, toque de novo no botão de pagamento.",
    "Enter a valid email — that's where the song arrives.": "Confira o e-mail, por favor: é para lá que a música vai.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Para ir ao pagamento, aceite os termos, por favor.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "A música e a voz são geradas por inteligência artificial, que também nos ajuda na letra. A base é a história que você conta.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      'Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), registro da empresa nº 207427793, Veliko Tarnovo, Bulgária · ' + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Para", "Occasion": "Ocasião", "Sound": "Estilo", "style of our choice": "estilo à nossa escolha", "other": "outro",
    "Custom song": "Música personalizada", "Total": "Total", "Paid when you order — receipt by email right away": "Pagamento no pedido, comprovante na hora por e-mail",

    "Next": "Continuar", "Next →": "Continuar →", "Skip": "Pular", "Pay": "Pagar {x}", "Continue to payment": "Ir para o pagamento", "Not sure yet? Hear a free sample first": "Quero ouvir um trecho grátis antes",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · em até 24 horas após o pagamento ou seu dinheiro de volta",
    "Secure payment by Stripe. We never see your card details.": "Pagamento seguro pela Stripe. Nunca vemos os dados do seu cartão.",
    "Sending…": "Enviando…", "Uploading photos…": "Enviando as fotos…", "Uploading your recording…": "Enviando a gravação…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Não conseguimos enviar o pedido. Tente de novo daqui a pouco ou escreva para sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "O servidor não está respondendo agora. Suas respostas ficaram salvas neste aparelho, tente de novo em um minuto.",
    "Or send the order from your email app →": "Ou enviar o pedido pelo seu aplicativo de e-mail →", "Download your recording to send it yourself →": "Baixar a gravação para enviar por conta própria →",

    "Your request is in": "Sua história chegou",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Vamos fazer sua música e mandar o refrão, com até 30 segundos, para <strong id="otkas-email"></strong>. Se o e-mail não aparecer, dê uma olhada também na caixa de spam.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Não quer esperar? Pague agora e a música completa chega em até 24 horas.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Ir para o pagamento · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "O trecho grátis é o refrão da sua música, um por e-mail. Dúvidas? Escreva para " + MAIL + ".",
    "We've got your story": "Sua história chegou",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Recebemos a sua história. O pagamento não está disponível agora; em breve vamos mandar um link de pagamento por e-mail. A música fica pronta em até 24 horas após o pagamento.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Dúvidas? Escreva para " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Voltar para o início</a>',
    "My orders": "Meus pedidos", "Received": "Recebido", "Done": "Pronto", "Close": "Fechar",
    "A song for": "Uma música para {x}", "A song for you": "Uma música para você"
  }
};
