/* Португалски (21.12.2026): какво пише сайтът на клиент от /pt/ (Португалия, европейски португалски).
   Същите ключове като T.ru в worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни, без мрежа.
   Обръщението е учтиво: трето лице единствено число без „você“ („o seu“, „recebe“, „escreva-nos“).
   Португалският няма падежи и звателна форма: при поздрав името е както го дава формата
   („Olá, Fernando!“), затова zdravey ползва името. */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["португалски", "português", "portugues"],
  kasaTekst: "Está a pagar uma canção personalizada do pesenta.bg (na encomenda aparece em búlgaro: «Песен по поръчка»). A canção chega por e-mail dentro de 24 horas; caso contrário, devolvemos o dinheiro. Uma correção é gratuita.",

  podatel: podatelMarka("pt"),
  podzaglavie: "A sua canção personalizada",
  pozdrav: "Com os melhores cumprimentos,", podpis: "Miro",
  zdravey: (ime) => ime ? "Olá, " + ime + "!" : "Olá!",

  nap1Tema: "A sua canção ainda está à espera 🎶",
  nap1: (nomer, tel) => [
    "A encomenda <strong>" + nomer + "</strong> ainda não está paga, por isso ainda não começámos.",
    "Houve algum problema com o pagamento? Se o cartão não funcionou, se a página não abriu ou se algo não ficou claro, " +
      "responda a este e-mail com uma linha e nós tratamos do assunto. Também nos pode ligar: " + tel + "."
  ],
  nap1Data: (d) => "A festa é no dia " + d + ". Se pagar hoje, a canção chega a tempo.",
  nap2Tema: (nomer) => "Começamos a sua canção? – " + nomer,
  nap2: (nomer) => "Escrevemos-lhe pela última vez sobre a encomenda <strong>" + nomer + "</strong>: já temos a sua história, falta apenas o pagamento.",
  nap2Pomosht: (tel) => "Se algo correu mal no pagamento, responda a este e-mail ou ligue-nos: " + tel + ".",
  nap2Kraj: "Se mudou de ideias, não precisa de fazer nada: não voltamos a escrever-lhe sobre esta encomenda.",
  butonPlati: "Pagar e começar a canção",
  garanciya: "A canção chega dentro de 24 horas após o pagamento – ou devolvemos o dinheiro.",

  dokTema: (doc) => "Recibo " + doc + " – " + MARKA.pt,
  dok1: (doc, nomer) => "Recebemos o seu pagamento. Aqui está o recibo <strong>" + doc + "</strong> da encomenda <strong>" + nomer + "</strong>:",
  dokButon: "Abrir o recibo",
  dok2: "É um talão de caixa búlgaro, por isso está em búlgaro.",
  dok3: "A canção chega a este endereço dentro de 24 horas, juntamente com a letra.",

  vrTema: (nomer, cyala) => (cyala ? "Devolvemos o seu pagamento" : "Devolvemos uma parte do seu pagamento") + " – encomenda " + nomer + " – " + MARKA.pt,
  vr1: (nomer, cyala) => cyala
    ? "O pagamento da encomenda <strong>" + nomer + "</strong> foi devolvido na totalidade."
    : "Uma parte do pagamento da encomenda <strong>" + nomer + "</strong> foi devolvida.",
  vr2: (suma, doc) => "Valor devolvido: <strong>" + suma + "</strong><br>Recibo: <strong>" + doc + "</strong>",
  vr3: "O dinheiro volta para o mesmo cartão com que pagou. Normalmente, o banco credita-o em poucos dias úteis.",
  vr4: "Se foi um engano ou se quiser que tentemos outra vez, basta responder a este e-mail.",

  demo: {
    tema: "Ouça o refrão da sua canção ♪",
    nadzaglavie: "Canção personalizada · primeira audição",
    /* za: с определителен член, без предлог, както при dostavka по-долу („o Fernando“, „a minha mãe“). */
    zaglavie: (za) => za ? "A canção para " + za + " já se ouve" : "A sua canção já se ouve",
    uvod: "Já começámos. Aqui está o refrão – ouça:",
    uvodStr: "Aqui está o refrão – ouça:",
    pripev: "Refrão",
    poveche: "As canções ficam mais bonitas quando sabemos mais: nomes, histórias, hábitos, piadas vossas. Responda a este e-mail com algumas linhas e nós pomo-las nas estrofes.",
    cyala: "A canção completa, com as estrofes da sua história, chega dentro de 24 horas após o pagamento.",
    samoPripev: "Isto é só o refrão.",
    buton: "Vamos cantá-la até ao fim!",
    kod: "O código já vai na ligação, não precisa de o introduzir.",
    prikachen: "O refrão também vai em anexo neste e-mail. Se já não precisar da canção, não tem de fazer nada.",
    lozung: "pesenta.bg · canções com história",
    pusni: "Ouvir o refrão", spri: "Parar", porachka: "Encomenda", nyama: "Esta página já não existe."
  },

  /* za — БЕЗ предлог (предлогът „para“ е в шаблона), но С ОПРЕДЕЛИТЕЛЕН ЧЛЕН, както се говори
     в Португалия. Португалският няма падежи; сменя се само членът според рода и числото:
     мъжко име „o Fernando“, женско име „a Maria“, роднини „o pai“, „a avó Rosa“,
     с притежателно „a minha mãe“, „o meu marido“, „os meus pais“, двама души „o João e a Ana“.
     НЕ „Fernando“ без член (звучи бразилски или книжно) и НЕ с предлог („para o Fernando“ би дало „para para“).
     Пример: za = „o meu marido Fernando“ → „A canção para o meu marido Fernando está pronta“.
     При temaMn / gotoviMn е същото: „As canções para o João e a Ana estão prontas“. */
  dostavka: {
    tema: (za, zag) => "A canção para " + za + " está pronta – «" + zag + "»",
    temaMn: (za) => "As canções para " + za + " estão prontas",
    gotova: (za, zag) => "A canção para " + za + " está pronta. Chama-se " + zag + ".",
    gotoviMn: (za) => "As canções para " + za + " estão prontas.",
    prikacheno: "O MP3 vai em anexo neste e-mail. A canção também tem uma página própria: com imagem, letra e um botão para a descarregar.",
    prikachenoMn: "Os ficheiros MP3 vão em anexo neste e-mail. Cada canção também tem uma página própria: com imagem, letra e um botão para a descarregar.",
    buton: "Ouvir a canção", butonMn: (zag) => "Ouvir «" + zag + "»",
    savet1: "Uma dica antes de pôr a canção a tocar.", savet2: "Escolha um momento calmo, a dois. Não explique nada antes.",
    savet3: "Passe o telemóvel e diga apenas:", savet4: "«Ouve só.»",
    korekciya: "Se alguma palavra ou sílaba tónica estiver mal cantada, responda-nos a dizer qual é a palavra. Uma correção é gratuita.",
    tp: "E um pequeno pedido, se lhe der jeito: deixe uma avaliação na Trustpilot. Demora um minuto e ajuda outras pessoas a encontrar-nos.",
    tpButon: "Avaliação na", kav: ["«", "»"], alt: (zag) => "«" + zag + "»"
  },

  stranica: {
    lang: "pt", locale: "pt_PT", marka: MARKA.pt,
    /* za: с определителен член, без предлог („Para o Fernando“, „Para a minha mãe“).
       ot: името без член и без предлог („de Ana“, „de Ana e João“); с член би трябвало сливане („da Ana“), което шаблонът не прави. */
    za: (za) => "Para " + za, ot: (ot) => "de " + ot,
    opisanie: "Uma canção de presente. Ouça-a, leia a letra e descarregue-a.",
    pusni: (zag) => "Ouvir «" + zag + "»", svali: "Descarregar", znak: "Canção personalizada · pesenta.bg", znakAria: MARKA.pt + " – canção personalizada", uslt: "por"
  }
};
