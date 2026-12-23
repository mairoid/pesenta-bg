// Датски (22.12.2026): страницата за рожден ден под /da/, на „du“. Farmor Inge и стиховете са измислени.
// Обичаи: знаменца на масата, „rund fødselsdag“, festsang по позната мелодия, lagkage. Имен ден в Дания не се празнува.
export default [
  {
    key: "rozhden",
    fail: "personlig-foedselsdagssang.html",
    title: "Personlig fødselsdagssang med navn, 19,90 € | {MARKA}",
    opis: "En fødselsdagssang med navn og jeres egne historier. 19,90 €, klar senest 24 timer efter betaling – ellers får du pengene tilbage. Hør omkvædet gratis.",
    ime: "Fødselsdagssang",
    zagPovodi: "En sang til enhver anledning",
    h1: 'En personlig fødselsdagssang <span class="grad-text">med navn</span> og jeres egne historier',
    lead: 'Fortæl os, hvem der har fødselsdag, og hvad I altid driller med derhjemme. Vi laver det til en sang, I kan spille til kagen, <strong class="garancia">klar senest 24 timer efter betaling – ellers får du pengene tilbage.</strong>',
    povod: "Рожден ден",
    razkazPh: "For eksempel: Farmor Inge fylder 80. Hun strikker sokker til hele familien, snyder i ludo med et stort smil og har altid kage i fryseren …",
    zaPh: "Inge",
    uvod: {
      h2: "En festsang, ingen behøver at øve sig på",
      p: [
        "Der er flag på bordet, lagkagen venter, og nogen deler sanghæfter ud. En hjemmelavet festsang hører med til en rund fødselsdag, men den skal også skrives, og melodien skal passe til ordene.",
        "Her kan du nøjes med at fortælle. Du skriver, hvordan farmor flytter sin brik, når hun tror, at ingen kigger, og så bliver det til en færdig sang med musik og stemme. Gæsterne kan læne sig tilbage og synge med, når omkvædet kommer anden gang.",
        "Den kan også bruges på en helt almindelig fødselsdag med kun fire om bordet."
      ]
    },
    kakvo: {
      h2: "Det må du gerne fortælle om fødselaren",
      tochki: [
        "Navnet eller kælenavnet, som I bruger det til daglig.",
        "Hvor gammel fødselaren bliver, og om tallet må synges højt.",
        "En vane, som alle ved bordet kender: ludo, krydsord, en cykel, der aldrig bliver låst.",
        "En sætning, fødselaren altid siger. Skriv den ordret.",
        "En historie, der bliver fortalt hvert år.",
        "Hvem sangen er fra: børnebørnene, kollegerne eller hele vejen."
      ]
    },
    stihove: {
      h2: "Et omkvæd til en 80-års fødselsdag",
      belezhka: "Inge findes ikke. Både hun og teksten er opdigtet til dette eksempel.",
      red: [
        "Inge, du er firs i dag,",
        "kom og tag et ærligt slag!",
        "Terningen får lov at trille,",
        "du får lov at snyde lidt,",
        "ingen af os tier stille,",
        "og vi hepper ved hvert skridt!"
      ]
    },
    stil: {
      h2: "Hvilken stil skal du vælge?",
      tochki: [
        ["Dansktop", "Til den runde fødselsdag med langbord, hvor flere generationer skal kunne synge med."],
        ["Vise", "Når der er kaffe på kanden, og alle gerne vil høre hvert ord."],
        ["Pop", "Til 18, 25 og 30 år og til festen, der først rigtig begynder efter maden."],
        ["Rock", "Til fødselaren, der stadig skruer op, når der ikke er andre i bilen."]
      ]
    },
    koga: {
      h2: "Hvornår skal du bestille, og hvornår skal den spilles?",
      p: [
        "Sangen kommer senest 24 timer efter betaling. Har du et par dage at løbe på, så brug dem: Lyt den igennem i ro og mag, og bed om den gratis rettelse, hvis et navn lyder forkert.",
        "Er der en toastmaster til festen, så giv besked i god tid, så sangen ikke lander midt mellem to taler. Den gør sig godt, lige før kagen bliver skåret. Hent filen ned på telefonen hjemmefra, og prøv anlægget, inden gæsterne kommer."
      ]
    },
    vaprosi: [
      ["Hvad koster en personlig fødselsdagssang?", "19,90 €, og det er den endelige pris. Du får tekst ud fra din historie, hele sangen som mp3, sangteksten, en side kun til sangen med cover og én gratis rettelse. Smagsprøven på omkvædet, op til 30 sekunder, er gratis. Du betaler i euro."],
      ["Er det en tekst på en kendt melodi?", "Nej. Du får en ny sang med sin egen melodi i den stil, du vælger. I behøver altså ingen noder."],
      ["Må vi drille fødselaren?", "Ja, så længe fødselaren selv kan grine med. Skriv også, hvad vi skal holde os fra. Vægt, helbred og gamle kærester plejer at være en dårlig idé."],
      ["Kan vi være flere om gaven?", "Ja. Få en lille historie fra hver, vælg de tre bedste, og lad én udfylde formularen."],
      ["Festen er i morgen. Kan vi nå det?", "Betaler du nu, har du sangen senest om 24 timer. Begynder festen før det, kan vi ikke love, at den er kommet."]
    ],
    krajH2: "Hvem skal have flag på bordet næste gang?",
    krajP: "Skriv et navn og et par historier. Først hører du en gratis smagsprøve på omkvædet, så beslutter du dig."
  },
  // Сватба (24.12.2026). Freja, Emil и вдлъбнатината са измислени. Проверено в kokken-jomfruen.dk („25 bryllupstraditioner“) и lex.dk/brudevals:
  // brudevals преди полунощ, тропане = целувка под масата, прибори по чиниите = целувка върху столовете, toastmaster и речи.
  {
    key: "svatba",
    fail: "bryllupssang-til-brudeparret.html",
    title: "Bryllupssang til brudeparret, skrevet til dem | {MARKA}",
    opis: "Bestil en personlig bryllupssang med brudeparrets navne og deres egen historie. 19,90 €, klar senest 24 timer efter betaling. Hør først omkvædet gratis.",
    ime: "Bryllupssang",
    h1: 'En bryllupssang, der <span class="grad-text">kun passer på de to</span>',
    lead: 'Hvem blev forelsket først, og hvem opdagede det sidst? Giv os historien om brudeparret, så giver vi den en melodi. <strong class="garancia">Sangen er klar senest 24 timer efter betaling, ellers får du pengene tilbage.</strong>',
    povod: "Сватба",
    razkazPh: "For eksempel: Emil så på Freja i stedet for på vejen og cyklede direkte ind i hendes parkerede bil. Hun ville have en kop kaffe i erstatning. Nu skal de giftes, og bulen er der endnu …",
    zaPh: "Freja og Emil",
    uvod: {
      h2: "Når gæsterne har trampet i gulvet for tredje gang",
      p: [
        "Et dansk bryllup larmer på den gode måde. Gæsterne tramper, og brudeparret må ind under bordet og kysse. Bestikket slår mod tallerknerne, og så skal de op på stolene. Ind imellem er der taler, og toastmasteren kigger på uret.",
        "Sangen om den bulede bildør er et indslag, hvor brudeparret bare kan blive siddende. Forlovere, søskende og forældre kan bruge den i stedet for en tale eller som slutning på en. Det hjælper, hvis stemmen plejer at knække efter »Kære Freja«.",
        "Bliver de gift på rådhuset med seks gæster og frokost bagefter, kan sangen spilles fra en telefon midt på bordet."
      ]
    },
    kakvo: {
      h2: "Spørg forloveren, svigermor og dig selv",
      tochki: [
        "Brudeparrets navne, og hvad de kalder hinanden, når ingen lytter",
        "Hvordan de fandt sammen, gerne med det pinlige taget med",
        "Frieriet: hvem, hvor, og om svaret kom med det samme",
        "Den evige diskussion: opvasken, kortlæsningen eller vinduet om natten",
        "Børn, hund, kolonihave og andet, der følger med i ægteskabet",
        "Hvem der giver sangen, så det kan høres i teksten"
      ]
    },
    stihove: {
      h2: "Omkvædet om en bule",
      belezhka: "Hverken Freja, Emil eller bilen findes. Vi har fundet på dem og på omkvædet, så du kan se, hvad en enkelt episode kan blive til.",
      red: [
        "Emil, hurtig som en pil,",
        "kørte ind i Frejas bil.",
        "Kaffe blev hans straf den dag,",
        "nu er kaffen begges sag.",
        "Bulen er der stadig. Skål!",
        "Emil kom jo helt i mål."
      ]
    },
    stil: {
      h2: "Musik før og efter brudevalsen",
      tochki: [
        ["Festsang til fællessang", "Når teksten skal deles ud, og hele langbordet skal synge med på omkvædet."],
        ["Ballade", "Til det øjeblik, hvor selv onklerne holder op med at snakke."],
        ["Akustisk guitar", "Til receptionen i haven og det lille bryllup med få gæster."],
        ["Dance / disco", "Når jakkerne hænger på stolene, og dansegulvet er åbent."]
      ]
    },
    koga: {
      h2: "Find en plads i programmet",
      p: [
        "Bestil et par uger før brylluppet, hvis du kan. Sangen er klar senest 24 timer efter betaling, men toastmasteren skal have den på listen, og du skal selv have tid til at høre den, før andre gør. Er der et ord, der skal laves om, er én rettelse gratis.",
        "Et godt sted er mellem hovedretten og desserten. Brudevalsen skal efter traditionen danses inden midnat, så læg ikke sangen lige op ad den. Skal I synge med, så print teksten, og læg den ved kuverterne."
      ]
    },
    vaprosi: [
      ["Hvad koster en bryllupssang, og hvad følger med?", "En bryllupssang koster 19,90 €. Senest 24 timer efter betaling får du en e-mail med hele sangen som mp3, sangteksten og et link til sangens egen side med cover. Én rettelse er med i prisen. Du kan høre op til 30 sekunder af omkvædet gratis, før du betaler."],
      ["Kan den erstatte min tale?", "Ja. Rejs dig, sig to sætninger om, hvem du er, og sæt sangen i gang. Så har du holdt tale på under et minut."],
      ["Kan brudeparret danse til den?", "Ja, skriv, at det er meningen, og om de helst vil danse roligt eller hurtigt. Selve brudevalsen har sin egen faste musik, så brug sangen til dansen bagefter."],
      ["Hvor groft må vi drille gommen?", "Så groft, at brudens mormor også kan grine. Et cykelstyrt er fint. Ekskærester og polterabenden hører hjemme et andet sted."],
      ["Vi kender kun den ene halvdel af parret godt. Hvad gør vi?", "Ring til den andens søster eller bedste ven, og bed om én historie. Ellers kommer sangen til at handle om gommen med bruden som gæst."]
    ],
    krajH2: "Hvilken historie bliver altid fortalt om de to?",
    krajP: "Skriv den, som du ville fortælle den til din sidemand ved bordet. Omkvædet kan du høre uden at betale, og brudeparret hører intet fra os."
  },
  // За мама (24.12.2026). Birthe е измислена. Проверено: Mors dag — втората неделя на май, в Дания от 1929, най-вече с цвете (lex.dk/mors_dag, videnskab.dk).
  {
    key: "mama",
    fail: "sang-til-mor.html",
    title: "Sang til mor – gave til mors dag og fødselsdag | {MARKA}",
    opis: "Giv din mor en personlig sang om hende, som I kender hende derhjemme. Til mors dag eller fødselsdag, 19,90 €, klar senest 24 timer efter betaling.",
    ime: "Sang til mor",
    h1: 'En sang til mor, der siger det, <span class="grad-text">I glemmer at sige</span>',
    lead: 'Hun ringer for at høre, om du har fået bestilt tid hos tandlægen. Hun har altid en pose, du skal have med hjem. Fortæl om hende, så laver vi sangen. <strong class="garancia">Den er klar senest 24 timer efter betaling, ellers får du pengene tilbage.</strong>',
    povod: "За мама",
    razkazPh: "For eksempel: Når mor Birthe ringer med video, holder hun telefonen op til øret. Vi taler med hendes øre i et kvarter, og hun spørger, hvorfor vi griner …",
    zaPh: "Mor Birthe",
    uvod: {
      h2: "Buketten fra tanken har hun fået",
      p: [
        "Mors dag ligger den anden søndag i maj, og siden 1929 har danskerne især fejret den med en blomst. Den skik er der ikke noget i vejen med. Men blomsten siger ikke, hvem den er til, og det gør en sang om et øre på en skærm.",
        "Måske siger hun, at det er for meget. Så hører hun den en gang til, bare lige for at få det sidste med.",
        "Sangen kan sagtens vente til hendes fødselsdag, eller den kan komme på en tirsdag, fordi du kom til at tænke på hende i køen i supermarkedet."
      ]
    },
    kakvo: {
      h2: "Små ting, der er store hjemme hos jer",
      tochki: [
        "Hvad du kalder hende: mor, mams eller hendes fornavn",
        "Det første, hun spørger om, når du træder ind ad døren",
        "En ret, som aldrig smager helt rigtigt, når du selv laver den",
        "En dag, hvor hun reddede situationen uden at gøre et nummer ud af det",
        "Hendes egne glæder: koret, højbedene, krimierne, veninderne om torsdagen",
        "Hvem I er, der giver sangen, med navne på børn og børnebørn"
      ]
    },
    stihove: {
      h2: "Omkvæd til et videoopkald",
      belezhka: "Mor Birthe og hendes øre er fri fantasi, og teksten er kun et eksempel. Din mor har helt sikkert sit eget nummer.",
      red: [
        "Mor, jeg ser dit højre øre",
        "og en smule af dit hår.",
        "Det er nok, jeg kan jo høre,",
        "at du ler, og at det går.",
        "Vend nu skærmen. Dér er du!",
        "Tak for alt, mor, før og nu."
      ]
    },
    stil: {
      h2: "Hvad skruer hun op for i køkkenet?",
      tochki: [
        ["Vise", "Når det skal lyde som en snak over kaffen, med plads til et smil."],
        ["Dansktop", "Til moren, der kan synge med på omkvædet, næsten før det er begyndt."],
        ["Soul / funk", "Hvis hun danser, mens hun rører i sovsen."],
        ["Børnesang", "Når det er de små, der giver gaven og vil synge for hende."]
      ]
    },
    koga: {
      h2: "Så er du klar den anden søndag i maj",
      p: [
        "Bestil senest onsdagen før mors dag, så er der tid til at høre omkvædet, betale og få rettet et ord. Er I flere søskende, så skriv til hinanden allerede om mandagen. Den ene husker campingferien, den anden husker, hvem der glemte teltpløkkerne.",
        "Spil sangen, når hun har sat sig. Det kan godt tage lidt tid. Bor du langt væk, så ring først, og send linket, mens I taler sammen. Så hører du selv, hvornår hun griner."
      ]
    },
    vaprosi: [
      ["Hvad koster en personlig sang til mor, og hvad får jeg?", "Du betaler 19,90 € for hele sangen som mp3, sangteksten, en side med cover, som kun er til hendes sang, og én gratis rettelse. Alt kommer på din e-mail senest 24 timer efter betaling. Inden da får du op til 30 sekunder af omkvædet gratis, så du kan høre, om det ligner hende."],
      ["Kan jeg bestille en sang til min mormor, farmor eller svigermor?", "Ja. Skriv, hvad du kalder hende, og hvordan I kender hinanden. En svigermor må gerne få en sang, der ikke lyder, som om du er vokset op hos hende."],
      ["Hun bliver let rørt. Kan vi undgå tårer?", "Vi kan holde os til det sjove, hvis du skriver det. Men vi kan ikke love noget, så hav en serviet klar."],
      ["Min mor bor på plejehjem og husker ikke så godt. Giver det mening?", "Det kan det. Vælg noget fra hendes unge år, brug navne, hun kender, og bed om et roligt tempo. Spørg personalet, om de vil afspille mp3-filen for hende, når du ikke er der."],
      ["Kan sangen handle om en mor, vi har mistet?", "Ja. Skriv om hende, som du vil huske hende, og fortæl, om sangen skal være stille eller lys. Vi tager kun det med, du har skrevet."]
    ],
    krajH2: "Hvornår ringede hun sidst?",
    krajP: "Skriv ned, hvad hun sagde, også det med tandlægen. Du kan høre et gratis omkvæd om hende, før du bestemmer dig."
  }
];
