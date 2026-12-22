/* Бразилски португалски (22.12.2026): какво пише сайтът на клиент от /pt-br/ (Бразилия и бразилците в чужбина).
   Същите ключове като de.js. Чисти данни, без мрежа. Обръщението е на „você“, а за нас — „a gente“.
   Отделен е от pt.js (Португалия): música вместо canção, pedido вместо encomenda, „você“ вместо трето лице.
   imena: САМО имена с „Бразилия“. Голото „português“ / „португалски“ е на pt.js и не се слага тук. */
const golyama = (s) => { const t = String(s || ""); return t.charAt(0).toUpperCase() + t.slice(1); };

import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["португалски (бразилия)", "бразилски португалски", "português (brasil)", "português do brasil", "portugues do brasil", "português brasileiro"],
  kasaTekst: "Você está pagando uma música personalizada do pesenta.bg (no pedido aparece em búlgaro: «Песен по поръчка»). A música chega por e-mail em até 24 horas, ou devolvemos o seu dinheiro. Uma correção é grátis.",

  podatel: podatelMarka("pt-br"),
  podzaglavie: "A sua música personalizada",
  /* Подписът е на екипа, без име на човек (задание 11 от 22.12.2026). */
  pozdrav: "Um abraço,", podpis: "Equipe pesenta.bg",
  zdravey: (ime) => ime ? "Oi, " + ime + "!" : "Oi!",

  nap1Tema: "A sua música está esperando você 🎶",
  nap1: (nomer, tel) => [
    "O pedido <strong>" + nomer + "</strong> ainda não foi pago, por isso ainda não começamos.",
    "Deu algum problema no pagamento? Se o cartão não passou, se a página não abriu ou se alguma coisa não ficou clara, " +
      "responda a este e-mail com uma linha e a gente resolve. Você também pode ligar: " + tel + "."
  ],
  nap1Data: (d) => "Data da festa: " + d + ". Pagando hoje, a música chega a tempo.",
  nap2Tema: (nomer) => "Vamos começar a sua música? – " + nomer,
  nap2: (nomer) => "Esta é a última vez que escrevemos sobre o pedido <strong>" + nomer + "</strong>: a sua história está com a gente, só falta o pagamento.",
  nap2Pomosht: (tel) => "Se alguma coisa travou na hora de pagar, responda a este e-mail ou ligue: " + tel + ".",
  nap2Kraj: "Se você mudou de ideia, não precisa fazer nada: não vamos mais escrever sobre este pedido.",
  butonPlati: "Pagar e começar a música",
  garanciya: "A música chega em até 24 horas após o pagamento, ou devolvemos o seu dinheiro.",

  dokTema: (doc) => "Comprovante " + doc + " – " + MARKA["pt-br"],
  dok1: (doc, nomer) => "Recebemos o seu pagamento. Aqui está o comprovante <strong>" + doc + "</strong> do pedido <strong>" + nomer + "</strong>:",
  dokButon: "Abrir o comprovante",
  dok2: "É um comprovante de venda búlgaro, por isso está em búlgaro.",
  dok3: "A música chega neste e-mail em até 24 horas, junto com a letra.",

  vrTema: (nomer, cyala) => (cyala ? "Devolvemos o seu pagamento" : "Devolvemos uma parte do seu pagamento") + " – pedido " + nomer + " – " + MARKA["pt-br"],
  vr1: (nomer, cyala) => cyala
    ? "O pagamento do pedido <strong>" + nomer + "</strong> foi devolvido por inteiro."
    : "Uma parte do pagamento do pedido <strong>" + nomer + "</strong> foi devolvida.",
  vr2: (suma, doc) => "Valor devolvido: <strong>" + suma + "</strong><br>Comprovante: <strong>" + doc + "</strong>",
  vr3: "O dinheiro volta para o mesmo cartão usado no pagamento. O prazo para aparecer na fatura depende do seu banco.",
  vr4: "Se foi engano ou se você quiser que a gente tente de novo, é só responder a este e-mail.",

  demo: {
    tema: "Ouça o refrão da sua música ♪",
    nadzaglavie: "Música personalizada · primeira audição",
    /* za: както при dostavka по-долу — без „para“. */
    zaglavie: (za) => za ? "A música para " + za + " já está tocando" : "A sua música já está tocando",
    uvod: "Já começamos. Aqui está o refrão, ouça:",
    uvodStr: "Aqui está o refrão, ouça:",
    pripev: "Refrão",
    poveche: "As músicas ficam mais bonitas quando sabemos mais: nomes, histórias, manias, piadas internas. Responda a este e-mail com algumas linhas e a gente coloca nas estrofes.",
    cyala: "A música completa, com as estrofes da sua história, chega em até 24 horas após o pagamento.",
    samoPripev: "Este é só o refrão.",
    buton: "Quero a música inteira!",
    kod: "O código já está no link, você não precisa digitar nada.",
    prikachen: "O refrão também está anexado a este e-mail. Se você não precisar mais da música, não precisa fazer nada.",
    lozung: "pesenta.bg · músicas com história",
    pusni: "Tocar o refrão", spri: "Pausar", porachka: "Pedido", nyama: "Esta página não existe mais."
  },

  /* za — БЕЗ „para“ (думата е в шаблона). Име с определителен член: „a Dona Cida“, „o Rafael“;
     притежателно без член: „minha mãe“, „meu pai“, „nossos avós“; местоимение: „você“ (НЕ „ti“).
     В Североизтока често казват името без член — ако клиентът пише така, и ние („Dona Cida“).
     Пример: za = „minha mãe“ → „A música para minha mãe está pronta“. */
  dostavka: {
    tema: (za, zag) => "A música para " + za + " está pronta: “" + zag + "”",
    temaMn: (za) => "As músicas para " + za + " estão prontas",
    gotova: (za, zag) => "A música para " + za + " está pronta. O nome dela é “" + zag + "”.",
    gotoviMn: (za) => "As músicas para " + za + " estão prontas.",
    prikacheno: "O MP3 está anexado a este e-mail. A música também tem uma página só dela, com imagem, letra e botão para baixar.",
    prikachenoMn: "Os MP3 estão anexados a este e-mail. Cada música também tem uma página só dela, com imagem, letra e botão para baixar.",
    buton: "Ouvir a música", butonMn: (zag) => "Ouvir “" + zag + "”",
    savet1: "Uma dica antes de você mostrar a música.", savet2: "Escolha um momento tranquilo, só de vocês. Não conte nada antes.",
    savet3: "Entregue o celular e diga apenas:", savet4: "“Só escuta.”",
    korekciya: "Se alguma palavra ou nome saiu errado, responda a este e-mail dizendo qual é. Uma correção é grátis.",
    tp: "E um pequeno pedido, se você topar: deixe uma avaliação no Trustpilot. Leva um minuto e ajuda outras pessoas a encontrar a gente.",
    tpButon: "Deixe uma avaliação:", kav: ["“", "”"], alt: (zag) => "“" + zag + "”"
  },

  stranica: {
    lang: "pt-BR", locale: "pt_BR", marka: MARKA["pt-br"],
    /* za: както горе. ot: с член или притежателно — „os filhos“, „a Júlia“, „seus netos“. */
    za: (za) => "Para " + za, ot: (ot) => "Com carinho: " + golyama(ot),
    opisanie: "Uma música feita de presente. Ouça, leia a letra e baixe.",
    pusni: (zag) => "Tocar “" + zag + "”", svali: "Baixar", znak: "Música personalizada · pesenta.bg", znakAria: MARKA["pt-br"] + " – música personalizada", uslt: "por"
  }
};
