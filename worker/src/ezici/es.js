/* Испански, Испания (21.12.2026): какво пише сайтът на клиент от /es/.
   Същите ключове като T.ru в worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни, без мрежа.
   Обръщението е на „usted“. Испанският няма падежи и не променя собствените имена при поздрав,
   затова zdravey ползва името, както го дава формата. */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["испански", "español", "espanol", "castellano"],
  kasaTekst: "Está pagando una canción personalizada de pesenta.bg (en el pedido aparece en búlgaro: «Песен по поръчка»). La canción llegará a su correo electrónico en un plazo de 24 horas; si no, le devolvemos el dinero. Una corrección es gratuita.",

  podatel: podatelMarka("es"),
  podzaglavie: "Su canción personalizada",
  pozdrav: "Un saludo cordial,", podpis: "Miro",
  zdravey: (ime) => ime ? "Hola, " + ime + ":" : "Hola:",

  nap1Tema: "Su canción sigue esperando 🎶",
  nap1: (nomer, tel) => [
    "El pedido <strong>" + nomer + "</strong> todavía no está pagado, por eso aún no hemos empezado.",
    "¿Hubo algún problema con el pago? Si la tarjeta no funcionó, la página no se abrió o algo no quedó claro, " +
      "responda a este correo con una sola línea y nos ocupamos. También puede llamarnos: " + tel + "."
  ],
  nap1Data: (d) => "La celebración es el " + d + ". Si paga hoy, la canción llegará a tiempo.",
  nap2Tema: (nomer) => "¿Empezamos con su canción? – " + nomer,
  nap2: (nomer) => "Le escribimos por última vez sobre el pedido <strong>" + nomer + "</strong>: ya tenemos su historia, solo falta el pago.",
  nap2Pomosht: (tel) => "Si algo falló con el pago, responda a este correo o llámenos: " + tel + ".",
  nap2Kraj: "Si ha cambiado de idea, no tiene que hacer nada: no volveremos a escribirle sobre este pedido.",
  butonPlati: "Pagar y empezar la canción",
  garanciya: "La canción llega en un plazo de 24 horas tras el pago, o le devolvemos el dinero.",

  dokTema: (doc) => "Justificante de compra " + doc + " – " + MARKA.es,
  dok1: (doc, nomer) => "Hemos recibido su pago. Aquí tiene el justificante de compra <strong>" + doc + "</strong> del pedido <strong>" + nomer + "</strong>:",
  dokButon: "Abrir el justificante",
  dok2: "Es un tique de caja búlgaro, por eso está en búlgaro.",
  dok3: "La canción llegará a esta dirección en un plazo de 24 horas, junto con la letra.",

  vrTema: (nomer, cyala) => (cyala ? "Le hemos devuelto el pago" : "Le hemos devuelto una parte del pago") + " – pedido " + nomer + " – " + MARKA.es,
  vr1: (nomer, cyala) => cyala
    ? "El pago del pedido <strong>" + nomer + "</strong> se ha devuelto íntegramente."
    : "Se ha devuelto una parte del pago del pedido <strong>" + nomer + "</strong>.",
  vr2: (suma, doc) => "Importe devuelto: <strong>" + suma + "</strong><br>Justificante de compra: <strong>" + doc + "</strong>",
  vr3: "El dinero vuelve a la misma tarjeta con la que pagó. Normalmente el banco lo abona en pocos días hábiles.",
  vr4: "Si ha sido un error o quiere que lo intentemos de nuevo, responda a este correo.",

  demo: {
    tema: "Escuche el estribillo de su canción ♪",
    nadzaglavie: "Canción personalizada · primera escucha",
    /* za: без предлог, както при dostavka по-долу („para“ е в шаблона). */
    zaglavie: (za) => za ? "La canción para " + za + " ya suena" : "Su canción ya suena",
    uvod: "Ya hemos empezado. Aquí tiene el estribillo, escúchelo:",
    uvodStr: "Aquí tiene el estribillo, escúchelo:",
    pripev: "Estribillo",
    poveche: "Las canciones quedan mejor cuando sabemos más: nombres, anécdotas, costumbres, bromas suyas. Responda a este correo con unas líneas y las pondremos en las estrofas.",
    cyala: "La canción completa, con las estrofas de su historia, llega en un plazo de 24 horas tras el pago.",
    samoPripev: "Esto es solo el estribillo.",
    buton: "¡Que suene entera!",
    kod: "El código ya va incluido en el enlace, no hace falta escribirlo.",
    prikachen: "El estribillo también va adjunto a este correo. Si ya no necesita la canción, no tiene que hacer nada.",
    lozung: "pesenta.bg · canciones con historia",
    pusni: "Reproducir el estribillo", spri: "Parar", porachka: "Pedido", nyama: "Esta página ya no existe."
  },

  /* za — БЕЗ предлог и без падеж (испанският няма падежи): предлогът „para“ е в шаблона.
     Собствените имена остават както са: „Carmen“, „Paco y Lola“.
     Роднинските думи вървят с член или притежателно местоимение: „la abuela Carmen“, „mi marido“,
     „mi madre“, „nuestro jefe“ (НЕ „abuela Carmen“ без член). След „para“ няма сливане на члена
     („para el abuelo“ е правилно), затова za се подава точно така.
     Пример: za = „la abuela Carmen“ → „La canción para la abuela Carmen ya está lista“.
     При temaMn / gotoviMn е същото: „Las canciones para Paco y Lola ya están listas“. */
  dostavka: {
    tema: (za, zag) => "La canción para " + za + " ya está lista – «" + zag + "»",
    temaMn: (za) => "Las canciones para " + za + " ya están listas",
    gotova: (za, zag) => "La canción para " + za + " ya está lista. Se titula " + zag + ".",
    gotoviMn: (za) => "Las canciones para " + za + " ya están listas.",
    prikacheno: "El MP3 va adjunto a este correo. La canción también tiene su propia página: con imagen, letra y un botón para descargarla.",
    prikachenoMn: "Los MP3 van adjuntos a este correo. Cada canción tiene también su propia página: con imagen, letra y un botón para descargarla.",
    buton: "Escuchar la canción", butonMn: (zag) => "Escuchar «" + zag + "»",
    savet1: "Un consejo antes de poner la canción.", savet2: "Busquen un momento tranquilo, a solas. No explique nada antes.",
    savet3: "Pásele el móvil y diga solo:", savet4: "«Tú escucha.»",
    korekciya: "Si alguna palabra o algún acento se canta mal, respóndanos y díganos qué palabra es. Una corrección es gratuita.",
    tp: "Y un pequeño favor, si le viene bien: deje una opinión en Trustpilot. Es un minuto y ayuda a que otras personas nos encuentren.",
    tpButon: "Opinión en", kav: ["«", "»"], alt: (zag) => "«" + zag + "»"
  },

  stranica: {
    lang: "es", locale: "es_ES", marka: MARKA.es,
    /* za: без предлог („Para la abuela Carmen“, „Para Carmen“). ot: име без предлог („de Lucía“).
       Ако ot започва с члена „el“ („el abuelo“), на испански „de el“ се слива в „del“ — шаблонът го прави сам. */
    za: (za) => "Para " + za, ot: (ot) => /^el\s/i.test(ot) ? "del " + ot.replace(/^el\s+/i, "") : "de " + ot,
    opisanie: "Una canción de regalo. Escúchela, lea la letra y descárguela.",
    pusni: (zag) => "Reproducir «" + zag + "»", svali: "Descargar", znak: "Canción personalizada · pesenta.bg", znakAria: MARKA.es + " – canción personalizada", uslt: "spa"
  }
};
