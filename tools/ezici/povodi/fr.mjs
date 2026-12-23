// Френски (22.12.2026): страницата за рожден ден под /fr/, на „vous“. Julien и припевът са измислени за примера.
// Пред ! ? : ; » и €, и след «, стои непрекъсваем интервал (U+00A0), както в ../fr.mjs.
export default [
  {
    key: "rozhden",
    fail: "chanson-anniversaire-personnalisee.html",
    title: "Chanson d’anniversaire personnalisée, 19,90 € | {MARKA}",
    opis: "Une chanson d’anniversaire avec son prénom, ses manies et vos souvenirs. 19,90 €, prête dans les 24 heures après le paiement. Extrait du refrain gratuit.",
    ime: "Chanson d’anniversaire",
    zagPovodi: "Une chanson pour chaque occasion",
    h1: 'Une chanson d’anniversaire <span class="grad-text">avec son prénom</span> et ses petites manies',
    lead: 'Dites-nous qui souffle ses bougies et ce qui fait rire tout le monde autour de la table. Nous en faisons une chanson entière, paroles et musique, <strong class="garancia">prête dans les 24 heures après le paiement, ou nous vous remboursons.</strong>',
    povod: "Рожден ден",
    razkazPh: "Par exemple : Julien fête ses 30 ans. Il fait son pain lui-même, a baptisé son levain Gérard et nous invite à dîner à 20 heures pour passer à table à 22 heures…",
    zaPh: "Julien",
    uvod: {
      h2: "Après les bougies, une chanson qui ne parle que d’une personne",
      p: [
        "On éteint la lumière, le gâteau arrive, quelqu’un lance « Joyeux anniversaire » et chacun suit dans sa propre tonalité. Le moment est joli, mais il est le même pour tout le monde. Votre chanson, elle, ne peut servir qu’une fois : elle raconte le pain raté, le train manqué, la phrase que toute la famille répète.",
        "On y pense surtout quand on change de dizaine : la trentaine, la quarantaine, le demi-siècle. C’est aussi une idée pour ceux qui répondent « surtout pas de cadeau » quand on leur demande ce qui leur ferait plaisir."
      ]
    },
    kakvo: {
      h2: "Ce qu’il faut nous raconter",
      tochki: [
        "Le prénom ou le surnom que vous utilisez vraiment, et la façon de le prononcer s’il est rare.",
        "L’âge, si l’on peut le chanter. Sinon, écrivez-nous « pas de chiffre » et nous parlerons d’autre chose.",
        "Une manie bien précise. « Il est gourmand » ne donne pas grand-chose ; « il cache le chocolat derrière les pâtes » donne un couplet.",
        "Une scène que tous les invités connaissent : un déménagement, des vacances sous la pluie.",
        "Ce que vous aimez chez cette personne, dit simplement."
      ]
    },
    stihove: {
      h2: "Un refrain pour les 30 ans de Julien",
      belezhka: "Julien, son levain et ces paroles ont été inventés pour l’exemple.",
      red: [
        "Julien, trente ans, quel numéro !",
        "Ton levain dort dans le frigo,",
        "tu lui parles, tu l’appelles Gérard,",
        "et nous, on dîne toujours trop tard.",
        "Allez, souffle, souffle plus fort :",
        "du pain, demain, on en veut encore !"
      ]
    },
    stil: {
      h2: "Quel style pour quelle fête ?",
      tochki: [
        ["Chanson française", "pour un repas de famille où l’on écoute vraiment les paroles."],
        ["Variété française", "quand il y a trois générations dans la pièce et que le refrain doit être repris par tous."],
        ["Disco", "pour une quarantaine ou une cinquantaine qui se termine sur la piste de danse."],
        ["Guitare acoustique", "pour un dîner à quelques-uns, ou un message plus tendre que drôle."]
      ]
    },
    koga: {
      h2: "Quand la commander et comment la lancer",
      p: [
        "La chanson arrive dans les 24 heures après le paiement. Prenez malgré tout quelques jours d’avance si vous le pouvez : vous aurez le temps d’écouter l’extrait, puis de demander la correction gratuite si un prénom est mal prononcé.",
        "Le jour venu, téléchargez le MP3 sur votre téléphone et testez l’enceinte. Laissez passer le « Joyeux anniversaire » et les bougies, puis lancez la chanson pendant qu’on coupe le gâteau."
      ]
    },
    vaprosi: [
      ["Combien coûte une chanson d’anniversaire personnalisée ?", "19,90 €, prix final : la chanson entière en MP3, les paroles, une page dédiée avec sa pochette et une correction gratuite. L’extrait du refrain, jusqu’à 30 secondes, est gratuit et s’écoute avant de payer."],
      ["Nous sommes plusieurs à offrir la chanson. Comment faire ?", "Une seule personne remplit le formulaire et règle la commande. Demandez une anecdote à chacun et gardez les trois meilleures."],
      ["La surprise ne risque-t-elle pas d’être gâchée ?", "Nous écrivons uniquement à l’adresse e-mail que vous indiquez. Si vous partagez cette boîte avec la personne fêtée, donnez-nous-en une autre."],
      ["Est-ce que cela convient à un enfant ?", "Oui. Donnez-nous son âge, le nom de son doudou, son jeu du moment et les prénoms des copains. Nous garderons des mots simples."],
      ["Peut-on se moquer un peu de la personne ?", "Oui, si elle en rit aussi. Signalez-nous les sujets à éviter, comme l’âge ou une séparation."]
    ],
    krajH2: "Qui souffle bientôt ses bougies ?",
    krajP: "Un prénom, deux ou trois anecdotes, et nous nous y mettons. Vous écoutez l’extrait du refrain avant de décider."
  },
  // Сватба и „За мама“ (24.12.2026). Claire и Antoine, Sylvie и припевите са измислени.
  // Проверено с търсене: гражданският брак е в кметството и е преди църковния (paris.fr, чл. 433-21 от Наказателния кодекс);
  // vin d’honneur, pièce montée, ouverture de bal — abcsalles.com, mariages.net.
  {
    key: "svatba",
    fail: "chanson-mariage-personnalisee.html",
    title: "Offrir une chanson de mariage personnalisée | {MARKA}",
    opis: "Les prénoms des mariés, leur rencontre et une anecdote avouable, en chanson. 19,90 €, prête dans les 24 heures après le paiement. Refrain gratuit.",
    ime: "Chanson de mariage",
    h1: 'Une chanson de mariage personnalisée, <span class="grad-text">rien que pour ces deux-là</span>',
    lead: 'Comment se sont-ils rencontrés, et lequel des deux a fait semblant de ne rien remarquer ? Écrivez-le-nous, et les mariés auront leur chanson, paroles et musique, <strong class="garancia">prête dans les 24 heures après le paiement, ou nous vous remboursons.</strong>',
    povod: "Сватба",
    razkazPh: "Par exemple : dans le train de Nantes, Antoine dormait sur le siège réservé par Claire. Elle n’a pas osé le réveiller et a voyagé dans le couloir. Il s’est excusé à l’arrivée. Ils se marient en juin…",
    zaPh: "Claire et Antoine",
    uvod: {
      h2: "Entre le « oui » à la mairie et la pièce montée",
      p: [
        "Un mariage commence à la mairie, continue parfois à l’église, puis tout le monde se retrouve au vin d’honneur, un petit four dans une main et une coupe dans l’autre. Plus tard, à table, viennent les discours. Certains sont formidables. D’autres durent vingt-cinq minutes et parlent surtout de celui qui tient le micro.",
        "Si l’idée de prendre ce micro vous empêche déjà de dormir, une chanson peut raconter l’histoire à votre place. Elle convient aux témoins, aux frères et sœurs, aux parents, et aussi à l’un des mariés qui prépare une surprise à l’autre.",
        "Les amis de la mariée ne connaissent pas toujours les histoires du marié, et inversement. Après le refrain, les deux moitiés de la salle ont au moins une anecdote en commun."
      ]
    },
    kakvo: {
      h2: "Ce que les témoins savent et que nous ignorons",
      tochki: [
        "Les deux prénoms, et celui qui vient en premier. Dans certains couples, la question n’est toujours pas réglée.",
        "La rencontre, avec le lieu exact et celui des deux qui a parlé d’abord.",
        "Ce qui a failli tout faire rater : un message resté sans réponse, une adresse mal notée.",
        "La demande en mariage, si on peut la raconter devant les grands-parents.",
        "Un désaccord qui dure, comme la température de la chambre ou l’itinéraire des vacances.",
        "Qui offre la chanson, pour que l’on sache qui parle : « tes sœurs » ou « la bande de Rennes »."
      ]
    },
    stihove: {
      h2: "Et si Claire avait réveillé Antoine ?",
      belezhka: "Claire, Antoine et leur train sont inventés, tout comme ces paroles. Les vôtres partiront d’une vraie rencontre.",
      red: [
        "Claire avait la place côté fenêtre,",
        "Antoine y dormait comme un loir.",
        "Elle aurait pu le réveiller, peut-être,",
        "elle est restée dans le couloir.",
        "Aujourd’hui, vous partez à deux,",
        "cette fois assis côte à côte.",
        "Antoine, ouvre donc grand les yeux :",
        "si Claire sourit, c’est ta faute !"
      ]
    },
    stil: {
      h2: "Pour la cérémonie, le dîner ou la piste",
      tochki: [
        ["Ballade", "pendant une cérémonie laïque, ou pour ouvrir le bal en se serrant un peu."],
        ["Chanson française", "avec accordéon et guitare, si la rencontre se raconte le sourire en coin."],
        ["Variété française", "au dîner, pour que chaque table puisse reprendre le refrain."],
        ["Disco / Funk", "pour passer du dessert à la piste sans discours de transition."]
      ]
    },
    koga: {
      h2: "À quel moment du mariage la passer ?",
      p: [
        "Commandez-la une à deux semaines avant la date. Il nous faut au plus 24 heures après le paiement, mais le DJ aimera peut-être boucler sa liste plus tôt. Envoyez-lui le MP3 et désignez un complice qui lui fera signe.",
        "Au vin d’honneur, on bavarde et l’on n’entend pas grand-chose. Choisissez plutôt le dîner, entre deux plats, ou l’arrivée de la pièce montée. Pour l’ouverture de bal, parlez-en d’abord aux mariés : ils répètent peut-être une valse depuis des mois. À l’église, demandez au célébrant si l’on peut diffuser un enregistrement."
      ]
    },
    vaprosi: [
      ["Quel est le prix d’une chanson personnalisée pour un mariage ?", "Elle coûte 19,90 €, sans supplément. Pour ce prix, vous recevez par e-mail la chanson entière en MP3, les paroles et une page rien que pour elle, avec sa pochette, au plus tard 24 heures après le paiement. Une correction est comprise. Avant de payer, vous écoutez gratuitement le refrain, jusqu’à 30 secondes."],
      ["Les mariés peuvent-ils ouvrir le bal sur cette chanson ?", "Oui. Précisez si vous voulez une danse lente ou un rythme plus vif. Pour les répétitions, attendez le MP3 complet : l’extrait ne contient que le refrain."],
      ["Tous les témoins se cotisent. Peut-on citer tout le monde ?", "Trois ou quatre prénoms se chantent bien. Au-delà, trouvez un nom de groupe, par exemple « les cousins de Bretagne »."],
      ["Et pour deux mariées ou deux mariés ?", "Donnez-nous les prénoms et les mots que le couple emploie. Nous ferons les accords en conséquence."],
      ["Que remettre aux mariés, puisqu’il n’y a rien à déballer ?", "Glissez les paroles imprimées dans l’enveloppe des vœux, avec l’adresse de la page. Vous pouvez aussi en faire un QR code et le coller dans le livre d’or."]
    ],
    krajH2: "Vous étiez là quand tout a commencé ?",
    krajP: "Alors vous tenez déjà le premier couplet. Racontez-nous la suite et écoutez le refrain sans rien payer."
  },
  // Fête des Mères: последната неделя на май; ако е Петдесетница — първата неделя на юни (закон от 24.05.1950,
  // чл. R215-1 от Code de l’action sociale et des familles; laposte.fr, assemblee-nationale.fr). Colliers de nouilles: citizenkid.com, frenchtoday.com.
  {
    key: "mama",
    fail: "chanson-pour-maman.html",
    title: "Une chanson personnalisée pour maman à 19,90 € | {MARKA}",
    opis: "Pour la fête des Mères ou son anniversaire : une chanson avec ses expressions, ses plats et vos souvenirs. Prête dans les 24 heures après le paiement.",
    ime: "Chanson pour maman",
    h1: 'Une chanson <span class="grad-text">pour maman</span>, avec les phrases qu’elle répète depuis toujours',
    lead: 'Que dit-elle quand vous partez, et qu’avez-vous dans les mains à ce moment-là ? Vous nous le racontez, elle l’entend en musique. <strong class="garancia">Chanson prête dans les 24 heures après le paiement, ou nous vous remboursons.</strong>',
    povod: "За мама",
    razkazPh: "Par exemple : chez maman Sylvie, on ne repart jamais les mains vides. Elle nous donne du gratin pour trois jours, puis appelle le mardi pour savoir quand ses boîtes reviennent…",
    zaPh: "Maman Sylvie",
    uvod: {
      h2: "Du collier de nouilles à la chanson",
      p: [
        "En France, la fête des Mères tombe le dernier dimanche de mai, ou le premier dimanche de juin si la Pentecôte occupe déjà la place. À l’école maternelle, le cadeau était tout trouvé : un collier de nouilles, une carte, un poème récité d’une traite. Depuis, c’est plus compliqué.",
        "Demandez à votre mère ce qui lui ferait plaisir, et elle répondra peut-être : « Que vous soyez là. » Très bien, mais cela ne s’emballe pas. Une chanson peut parler de la table où vous vous retrouvez, du gratin et du coup de fil du mardi.",
        "Elle se passe aussi de date officielle. Un anniversaire, un départ à la retraite ou un dimanche de novembre où vous passez la voir conviennent très bien."
      ]
    },
    kakvo: {
      h2: "Regardez dans sa cuisine, puis dans vos souvenirs",
      tochki: [
        "Le mot que vous employez pour l’appeler : maman, mam, ou un petit nom qui n’existe que chez vous.",
        "Ce qu’elle dit sur le pas de la porte, comme « Envoie un message quand tu arrives ».",
        "Le plat que vous avez essayé de refaire et qui n’a jamais le même goût.",
        "Une chose qu’elle a faite pour vous et dont elle ne parle pas.",
        "Sa vie à elle : la chorale, le vélo, les mots fléchés, les copines du jeudi.",
        "Les prénoms de ceux qui signent la chanson, petits-enfants compris."
      ]
    },
    stihove: {
      h2: "Le gratin de Sylvie, version refrain",
      belezhka: "Sylvie et ses boîtes sont inventées, et ce refrain aussi. Votre mère a sûrement une autre spécialité.",
      red: [
        "Maman, j’ai fini ton gratin,",
        "tes boîtes sont là, dans l’entrée.",
        "Je te les rends demain matin,",
        "la bleue s’est encore égarée.",
        "Tu dis : « Garde-les, ce n’est rien »,",
        "mais tu sais bien qu’il en manque une.",
        "Je repars, et le coffre est plein,",
        "et tu fais signe sous la lune."
      ]
    },
    stil: {
      h2: "La musique qui lui ressemble",
      tochki: [
        ["Guitare acoustique", "pour lui parler à mi-voix, comme à la fin d’un repas."],
        ["Variété française", "si elle chante en voiture et connaît tous les refrains."],
        ["Ballade", "pour lui dire merci une bonne fois, avec un mouchoir à portée de main."],
        ["Chanson pour enfant", "quand ce sont les petits qui offrent et qu’ils veulent chanter avec elle."]
      ]
    },
    koga: {
      h2: "Avant le dernier dimanche de mai",
      p: [
        "Essayez de nous écrire avant le mercredi qui précède la fête. Vous pourrez découvrir le refrain, régler, puis faire corriger un mot si nécessaire. Le samedi, c’est encore possible, puisque la chanson est prête dans les 24 heures après le paiement, mais il ne restera guère de marge.",
        "Faites asseoir votre mère, ce qui est parfois le plus difficile, et lancez la chanson au café. Si vous habitez loin, appelez-la d’abord, envoyez le lien ensuite et restez en ligne. S’il y a un petit silence à la fin, laissez-le durer."
      ]
    },
    vaprosi: [
      ["Peut-on offrir une chanson personnalisée pour la fête des Mères ?", "Oui. Vous racontez vos souvenirs, nous en faisons des paroles et une musique. La chanson coûte 19,90 €, prix final, et arrive par e-mail dans les 24 heures après le paiement : le MP3 entier, les paroles, une page avec sa pochette et une correction gratuite. Le refrain, jusqu’à 30 secondes, s’écoute d’abord gratuitement."],
      ["Et pour une grand-mère, une belle-mère ou une marraine ?", "C’est possible aussi. Dites-nous qui elle est pour vous et comment vous l’appelez : mamie, mémé ou par son prénom. Le mot « belle-mère » n’apparaîtra que si vous y tenez."],
      ["Elle n’aime pas les grandes déclarations. Que faire ?", "Prévenez-nous. Le texte restera du côté du gratin, des manies et des fous rires, avec une seule phrase tendre vers la fin."],
      ["Mes frères et sœurs n’ont pas les mêmes souvenirs que moi. Comment choisir ?", "Demandez à chacun une seule scène. Si deux versions se contredisent, envoyez-nous les deux : la dispute peut devenir un couplet."],
      ["Ma mère est décédée. Peut-on lui dédier une chanson ?", "Oui. Choisissez « Autre occasion » dans le formulaire et racontez-nous ce que vous aimez vous rappeler d’elle. Dites-nous aussi ce que vous préférez ne pas entendre."]
    ],
    krajH2: "Quelle est sa phrase à elle ?",
    krajP: "Notez-la comme elle la dit, sans la corriger. Nous partons de là, et vous écoutez le refrain avant de vous engager."
  }
];
