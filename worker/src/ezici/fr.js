/* Френски (21.12.2026): какво пише сайтът на клиент от /fr/ (Франция).
   Същите ключове като T.ru в worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни, без мрежа.
   Обръщението е на „vous“. Френският няма падежи, затова zdravey ползва името, както го дава
   формата. Пред « » ! ? : ; стои непрекъсваем интервал (U+00A0), както е прието във френския набор. */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["френски", "français", "francais"],
  kasaTekst: "Vous payez une chanson personnalisée de pesenta.bg (sur la commande, le nom est en bulgare : «Песен по поръчка»). La chanson arrive par e-mail dans les 24 heures, sinon nous vous remboursons. Une correction est gratuite.",

  podatel: podatelMarka("fr"),
  podzaglavie: "Votre chanson personnalisée",
  /* Във френско писмо след поздрава накрая има запетая. */
  pozdrav: "Bien cordialement,", podpis: "Miro",
  zdravey: (ime) => ime ? "Bonjour " + ime + "," : "Bonjour,",

  nap1Tema: "Votre chanson vous attend encore 🎶",
  nap1: (nomer, tel) => [
    "La commande <strong>" + nomer + "</strong> n’est pas encore payée, c’est pourquoi nous n’avons pas commencé.",
    "Avez-vous eu un souci au moment du paiement ? Si la carte n’est pas passée, si la page ne s’est pas ouverte ou si quelque chose n’était pas clair, " +
      "répondez simplement à cet e-mail en une ligne et nous nous en occupons. Vous pouvez aussi nous appeler : " + tel + "."
  ],
  nap1Data: (d) => "La fête a lieu le " + d + ". Si vous payez aujourd’hui, la chanson arrivera à temps.",
  nap2Tema: (nomer) => "Commençons-nous votre chanson ? – " + nomer,
  nap2: (nomer) => "Nous vous écrivons une dernière fois au sujet de la commande <strong>" + nomer + "</strong> : nous avons votre histoire, il ne manque que le paiement.",
  nap2Pomosht: (tel) => "Si quelque chose a bloqué au moment du paiement, répondez à cet e-mail ou appelez-nous : " + tel + ".",
  nap2Kraj: "Si vous avez changé d’avis, vous n’avez rien à faire : nous ne vous écrirons plus au sujet de cette commande.",
  butonPlati: "Payer et lancer la chanson",
  garanciya: "La chanson est chez vous dans les 24 heures après le paiement, ou nous vous remboursons.",

  dokTema: (doc) => "Justificatif d’achat " + doc + " – " + MARKA.fr,
  dok1: (doc, nomer) => "Nous avons bien reçu votre paiement. Voici le justificatif d’achat <strong>" + doc + "</strong> de la commande <strong>" + nomer + "</strong> :",
  dokButon: "Ouvrir le justificatif d’achat",
  dok2: "C’est un ticket de caisse bulgare, il est donc en bulgare.",
  dok3: "La chanson arrivera à cette adresse dans les 24 heures, avec les paroles.",

  vrTema: (nomer, cyala) => (cyala ? "Nous avons remboursé votre paiement" : "Nous avons remboursé une partie de votre paiement") + " – commande " + nomer + " – " + MARKA.fr,
  vr1: (nomer, cyala) => cyala
    ? "Le paiement de la commande <strong>" + nomer + "</strong> a été remboursé en totalité."
    : "Une partie du paiement de la commande <strong>" + nomer + "</strong> a été remboursée.",
  vr2: (suma, doc) => "Montant remboursé : <strong>" + suma + "</strong><br>Justificatif d’achat : <strong>" + doc + "</strong>",
  vr3: "L’argent revient sur la carte avec laquelle vous avez payé. En général, la banque le crédite en quelques jours ouvrés.",
  vr4: "S’il s’agit d’une erreur ou si vous souhaitez que nous réessayions, répondez simplement à cet e-mail.",

  demo: {
    tema: "Écoutez le refrain de votre chanson ♪",
    nadzaglavie: "Chanson personnalisée · première écoute",
    /* za: както при dostavka по-долу — без предлог, „pour“ е в шаблона. */
    zaglavie: (za) => za ? "La chanson pour " + za + " prend déjà vie" : "Votre chanson prend déjà vie",
    uvod: "Nous avons commencé. Voici le refrain, écoutez-le :",
    uvodStr: "Voici le refrain, écoutez-le :",
    pripev: "Refrain",
    poveche: "Les chansons sont plus belles quand nous en savons plus : prénoms, anecdotes, habitudes, plaisanteries. Répondez à cet e-mail en quelques lignes et nous les glisserons dans les couplets.",
    cyala: "La chanson entière, avec les couplets tirés de votre histoire, sera chez vous dans les 24 heures après le paiement.",
    samoPripev: "Ce n’est que le refrain.",
    buton: "Chantons-la en entier !",
    kod: "Le code est déjà dans le lien, vous n’avez pas à le saisir.",
    prikachen: "Le refrain est aussi en pièce jointe. Si vous n’avez plus besoin de la chanson, vous n’avez rien à faire.",
    lozung: "pesenta.bg · des chansons qui racontent une histoire",
    pusni: "Écouter le refrain", spri: "Arrêter", porachka: "Commande", nyama: "Cette page n’existe plus."
  },

  /* za — френският НЯМА падежи: името или думата остава както е (именителен), БЕЗ предлог.
     Предлогът „pour“ е в шаблона и не се слива с нищо (няма „d’“ пред гласна, както при „de“).
     Собствени имена: „Michel“, „Mamie Monique“, „Anne et Paul“.
     Нарицателни — с притежателно местоимение или член: „mon mari“, „notre papa“, „ma sœur“,
     „le meilleur chef“ (НЕ само „mari“, „papa“ без нищо, освен като обръщение-име: „Papa“, „Maman“).
     Пример: za = „mon mari Michel“ → „La chanson pour mon mari Michel est prête“.
     При temaMn / gotoviMn е същото: „Les chansons pour Anne et Paul sont prêtes“. */
  dostavka: {
    tema: (za, zag) => "La chanson pour " + za + " est prête – « " + zag + " »",
    temaMn: (za) => "Les chansons pour " + za + " sont prêtes",
    gotova: (za, zag) => "La chanson pour " + za + " est prête. Elle s’appelle " + zag + ".",
    gotoviMn: (za) => "Les chansons pour " + za + " sont prêtes.",
    prikacheno: "Le MP3 est en pièce jointe. La chanson a aussi sa propre page : avec une image, les paroles et un bouton pour la télécharger.",
    prikachenoMn: "Les fichiers MP3 sont en pièce jointe. Chaque chanson a aussi sa propre page : avec une image, les paroles et un bouton pour la télécharger.",
    buton: "Écouter la chanson", butonMn: (zag) => "Écouter « " + zag + " »",
    savet1: "Un conseil avant de la faire écouter.", savet2: "Choisissez un moment calme, rien que vous deux. N’expliquez rien à l’avance.",
    savet3: "Tendez le téléphone et dites seulement :", savet4: "« Écoute, c’est tout. »",
    korekciya: "Si un mot ou un prénom est mal prononcé, répondez-nous en indiquant lequel. Une correction est gratuite.",
    tp: "Et une petite demande, si vous avez un instant : laissez un avis sur Trustpilot. Cela prend une minute et aide d’autres personnes à nous trouver.",
    tpButon: "Donner un avis sur", kav: ["« ", " »"], alt: (zag) => "« " + zag + " »"
  },

  stranica: {
    lang: "fr", locale: "fr_FR", marka: MARKA.fr,
    /* za: без предлог, без промяна („Pour mon mari“, „Pour Michel“). ot: името както е; „Avec amour, “ не се слива с него. */
    za: (za) => "Pour " + za, ot: (ot) => "Avec amour, " + ot,
    opisanie: "Une chanson en cadeau. Écoutez-la, lisez les paroles et téléchargez-la.",
    pusni: (zag) => "Écouter « " + zag + " »", svali: "Télécharger", znak: "Chanson personnalisée · pesenta.bg", znakAria: MARKA.fr + " – chanson personnalisée", uslt: "fra"
  }
};
