// Шведски (22.12.2026): страницата за рожден ден под /sv/, на „du“. Moa и стиховете са измислени.
// Обичаи: сутрешно честитене в леглото с поднос; „fylla jämnt“ = кръгла годишнина. Имен ден не се споменава.
export default [
  {
    key: "rozhden",
    fail: "personlig-fodelsedagssang.html",
    title: "Personlig födelsedagssång med namn, 19,90 € | {MARKA}",
    opis: "En födelsedagssång med namn och era egna historier, på svenska. 19,90 €, klar inom 24 timmar efter betalning eller pengarna tillbaka. Lyssna gratis först.",
    ime: "Födelsedagssång",
    zagPovodi: "En låt för varje tillfälle",
    h1: 'En personlig födelsedagssång <span class="grad-text">med namn</span> och era egna historier',
    lead: 'Berätta vem som fyller år och vad ni alltid skojar om hemma. Vi gör en låt av det, lagom till tårtan, <strong class="garancia">klar inom 24 timmar efter betalning – annars får du pengarna tillbaka.</strong>',
    povod: "Рожден ден",
    razkazPh: "Till exempel: Moa fyller 30. Hon har döpt alla sina krukväxter, kommer alltid tio minuter för sent och har kaffe med sig som ursäkt …",
    zaPh: "Moa",
    uvod: {
      h2: "Efter fyra hurrarop är det dags för nästa låt",
      p: [
        "I många svenska hem börjar födelsedagen för tidigt. Någon tassar i trappan, brickan skramlar och hela familjen sjunger med morgonröst för en person som låtsas sova. Sången är densamma som i fjol, och så ska det vara. Sedan finns det plats för en till, som bara handlar om den under täcket.",
        "Det räcker att någon äntligen sjunger om krukväxterna som har fått namn eller om de där tio minuterna som alltid blir tjugo.",
        "Den passar när någon fyller jämnt och det ska hållas tal, men också när någon fyller 43 en tisdag."
      ]
    },
    kakvo: {
      h2: "Berätta det här om födelsedagsbarnet",
      tochki: [
        "Namnet eller smeknamnet som ni verkligen använder.",
        "Hur gammal personen blir, och om det får höras i låten.",
        "En vana som alla känner igen: kaffet i termos, listorna på kylskåpet, bastun varje fredag.",
        "Ett uttryck som personen alltid använder, ordagrant.",
        "Något som hände på riktigt, gärna en resa eller en flytt som inte gick som planerat.",
        "Vilka som ska nämnas. Är det mormor eller farmor? Skriv det, så blir det rätt."
      ]
    },
    stihove: {
      h2: "En refräng till en 30-åring",
      belezhka: "Moa finns inte på riktigt. Både hon och texten är påhittade för det här exemplet.",
      red: [
        "Fikusen har borstat bladen,",
        "kaktusen har knutit slips.",
        "Moa, du är sist i raden,",
        "här finns tårta, dans och chips!",
        "Trettio år i dag, hurra,",
        "sen som alltid, lika bra!"
      ]
    },
    stil: {
      h2: "Vilken stil passar?",
      tochki: [
        ["Dansband", "Till en 50- eller 60-årsfest där bordet ska flyttas undan så fort kaffet är urdrucket."],
        ["Pop", "Ett säkert kort för den som fyller 18, 25 eller 30. Refrängen sitter snabbt."],
        ["Visa med akustisk gitarr", "När ni är få och det viktigaste är att alla hör orden."],
        ["Schlager", "För den som har åsikter om varje deltävling och gärna sjunger med för högt."]
      ]
    },
    koga: {
      h2: "När ska du beställa, och när ska den spelas?",
      p: [
        "Låten kommer inom 24 timmar efter betalning. Har du några dagar på dig är det ännu bättre: då hinner du lyssna i lugn och ro och be om den kostnadsfria rättningen om ett namn låter fel.",
        "Ska den spelas på morgonen? Ladda ner filen kvällen före och ta med en liten högtalare på brickan. På en fest fungerar den bäst direkt efter tårtan eller som avslutning på ett tal."
      ]
    },
    vaprosi: [
      ["Vad kostar en personlig födelsedagssång?", "19,90 €, och det är slutpriset. Då ingår text av din berättelse, en hel låt som MP3, låttexten, en egen sida med omslag och en kostnadsfri rättning. Smakprovet av refrängen, upp till 30 sekunder, är gratis. Du betalar i euro."],
      ["Personen vill inte bli firad. Är det en bra idé ändå?", "Kanske, om du väljer rätt tillfälle. Skicka låten i ett meddelande och be oss om en lugn text utan ålder."],
      ["Hur mycket får man skoja?", "Så mycket som födelsedagsbarnet själv skulle skratta åt. Vanor och missöden går bra. Hoppa över vikt, hälsa och gamla kärlekar."],
      ["Kan flera ge bort låten tillsammans?", "Ja. Be var och en om en kort historia, välj de tre bästa och låt en person fylla i formuläret."],
      ["Passar den till ett barn?", "Ja. Berätta om gosedjuret, bästa kompisen och vad barnet vill bli just den här veckan. Skriv också hur gammalt barnet blir, så håller vi orden enkla."]
    ],
    krajH2: "Vem ska väckas med sång nästa gång?",
    krajP: "Skriv ett namn och ett par historier. Först får du ett gratis smakprov av refrängen, sedan bestämmer du dig."
  },
  // Сватба (24.12.2026). Elin, Jonas и диванът са измислени. Проверено в thelocal.se (10.02.2016, „Seven traditions that make a Swedish wedding“):
  // toastmaster от приятелите, 8–12 речи, видеа, игри и песни на вечерята; целуват булката, когато младоженецът излезе от залата.
  {
    key: "svatba",
    fail: "personlig-brollopslat.html",
    title: "Bröllopslåt på beställning till brudparet | {MARKA}",
    opis: "Ge brudparet en egen bröllopslåt om hur de träffades. Med namn, på svenska, för 19,90 €. Klar inom 24 timmar efter betalning.",
    ime: "Bröllopslåt",
    h1: 'En bröllopslåt som bara kan handla om <span class="grad-text">det här brudparet</span>',
    lead: 'Du vet hur det gick till när de blev ihop. Skriv ner det, så får hela middagen höra historien med musik till. <strong class="garancia">Klar inom 24 timmar efter betalning, annars får du pengarna tillbaka.</strong>',
    povod: "Сватба",
    razkazPh: "Till exempel: Jonas skulle köpa Elins gamla soffa på annons. Den gick inte att få ner för trappan, så han stannade på kaffe. Nu gifter de sig, och soffan står kvar …",
    zaPh: "Elin och Jonas",
    uvod: {
      h2: "Tal nummer nio kan vara en låt",
      p: [
        "En svensk bröllopsmiddag är lång. Toastmastern håller ordning på talen, någon har gjort ett bildspel och någon annan en frågesport. När brudgummen går på toaletten reser sig halva salen för att pussa bruden. Mitt i allt detta börjar en låt om en soffa som fastnade i en trappa.",
        "Den passar bra om du är syskon, tärna, marskalk eller förälder och helst slipper stå med darrande papper framför åttio personer. Du får sagt allt du vill säga, men någon annan sjunger det.",
        "Är det bara ni två och ett par vittnen i rådhuset? Då kan låten vara en present från den ena till den andra."
      ]
    },
    kakvo: {
      h2: "Fråga runt lite innan du skriver",
      tochki: [
        "Vad de heter och vad vännerna kallar dem",
        "Vem som tog första steget, och hur lång tid det tog för den andra att fatta",
        "Frieriet, särskilt om det regnade eller ringen låg i fel jacka",
        "Vad de är oense om hemma: termostaten, hyllorna, vem som kör",
        "Barn, hund, sommarstuga eller en bil som borde ha skrotats",
        "Ett ämne som du vet att de inte vill höra om på sitt bröllop"
      ]
    },
    stihove: {
      h2: "Refrängen om soffan",
      belezhka: "Elin och Jonas är påhittade för exemplets skull, och soffan har aldrig varit till salu.",
      red: [
        "Jonas kom för soffans skull,",
        "men i trappan tog det stopp.",
        "Elin kokte kannan full,",
        "och han tog en andra kopp.",
        "Soffan står hos Elin kvar.",
        "Vilket lyckat köp det var!"
      ]
    },
    stil: {
      h2: "Från vigseln till sista dansen",
      tochki: [
        ["Ballad", "Till första dansen, eller när det gärna får bli alldeles tyst i salen."],
        ["Visa med akustisk gitarr", "Till det lilla bröllopet i trädgården, där alla ser varandra."],
        ["Schlager / Mello", "När brudparet tål både tonartshöjning och glitter."],
        ["Dance / disco", "När borden är undanflyttade och ingen längre bryr sig om sina skor."]
      ]
    },
    koga: {
      h2: "Prata med toastmastern först",
      p: [
        "Lägg beställningen ett par veckor före bröllopet. Själva låten är klar inom 24 timmar efter betalning, men toastmastern vill veta hur lång den är och var i programmet den ska in. Du behöver också en dag eller två för att lyssna noga och be om den kostnadsfria rättningen.",
        "Efter huvudrätten är en bra plats, när gästerna har ätit men ännu inte börjat snegla mot baren. Ska den spelas vid vigseln, fråga prästen eller vigselförrättaren om det går att spela inspelad musik där. Ha filen på två telefoner."
      ]
    },
    vaprosi: [
      ["Vad kostar en egen bröllopslåt och hur snabbt går det?", "Priset är 19,90 € och det tillkommer inget. Inom 24 timmar efter betalning får du hela låten som MP3, låttexten och en länk till låtens egen sida med omslag, allt med e-post. En rättning ingår. Upp till 30 sekunder av refrängen får du höra gratis innan du betalar."],
      ["Kan brudparet dansa sin första dans till låten?", "Ja. Skriv det i berättelsen och ange om tempot ska vara lugnt eller lite snabbare. Är låten en överraskning kan den spelas direkt efter första dansen i stället, då behöver ingen ha övat."],
      ["Vi är ett helt gäng som vill ge den tillsammans. Ska alla nämnas?", "Skriv hellre vad ni är för gäng: innebandylaget, kusinerna, korridoren från studietiden. Det blir lättare att sjunga än tolv namn på rad."],
      ["Hur personligt får det bli när mormor sitter bland gästerna?", "Tänk dig att du berättar samma sak vid hennes köksbord. Går det bra där, så går det bra i låten."],
      ["Kan låten handla om två brudar eller två brudgummar?", "Självklart. Skriv namnen och vad de brukar kalla varandra, så utgår vi från det."]
    ],
    krajH2: "Vad är det alla skrattar åt när de två berättar?",
    krajP: "Börja där. Några rader räcker för ett gratis smakprov, och brudparet får inte veta något från oss."
  },
  // За мама (24.12.2026). Gunilla е измислена. Проверено: Mors dag — последната неделя на май (officeholidays.com: 30.05.2027; en.wikipedia.org/wiki/Mother's_Day);
  // Cecilia Bååth-Holmberg, 1919; закуска, цветя и домакинска работа от децата (svt.se „Historien bakom mors dag“, scb.se).
  {
    key: "mama",
    fail: "sang-till-mamma.html",
    title: "Sång till mamma på mors dag eller födelsedagen | {MARKA}",
    opis: "En personlig sång till mamma, full av sådant som bara ni i familjen känner till. Present till mors dag för 19,90 €, klar inom 24 timmar efter betalning.",
    ime: "Sång till mamma",
    h1: 'En sång till mamma om <span class="grad-text">allt hon tror att ingen märker</span>',
    lead: 'Matlådorna, lapparna, samtalen som börjar med ”jag ska inte störa”. Skriv vad din mamma brukar göra, så blir det en sång. <strong class="garancia">Den är klar inom 24 timmar efter betalning, annars betalar vi tillbaka.</strong>',
    povod: "За мама",
    razkazPh: "Till exempel: I mamma Gunillas frys står det ”glass” på alla burkar, men det är aldrig glass i dem. Det är sås, soppa och gamla lingon. Vi går på det varje gång …",
    zaPh: "Mamma Gunilla",
    uvod: {
      h2: "Hon har redan en vas",
      p: [
        "Mors dag infaller sista söndagen i maj i Sverige. Dagen har firats sedan 1919, och en tidig tanke var att barnen skulle sköta hushållet medan mamma vilade. Frukost på sängen hör till än i dag, liksom köket som hon får städa efteråt.",
        "En sång lämnar ingen disk efter sig. Den kan handla om glassburkarna i frysen, om skjutsen till träningen i snömodd eller om hur hon låtsades sova tills du kom hem. Tala om att du minns det.",
        "Du behöver inte heller vänta till maj. En 60-årsdag, en pensionering eller en trist söndag i november duger lika bra."
      ]
    },
    kakvo: {
      h2: "Leta i minnet, eller i hennes frys",
      tochki: [
        "Vad du kallar henne: mamma, morsan, mams",
        "Hur hon börjar ett telefonsamtal, och hur lång tid det tar att avsluta det",
        "Maten som du fortfarande ringer och frågar om receptet på",
        "Något hon gjorde när du var liten och som du förstod först som vuxen",
        "Vad hon gör när hon får vara i fred: korsord, kören, växthuset, vinterbad",
        "Namnen på syskon och barnbarn, om de är med och ger bort sången"
      ]
    },
    stihove: {
      h2: "En refräng ur frysen",
      belezhka: "Mamma Gunilla är uppdiktad, precis som burkarna. Vi skrev raderna för att visa hur en vardagssak kan bli refräng.",
      red: [
        "Mamma, det står ”glass” på burken,",
        "under locket finns det sås.",
        "Alla vet vem som är skurken,",
        "frysen borde ha ett lås!",
        "Ändå står vi här på rad",
        "med en sked, och du blir glad."
      ]
    },
    stil: {
      h2: "Vad brukar hon nynna på?",
      tochki: [
        ["Visa med akustisk gitarr", "Om sången ska låta som om ni satt på verandan och pratade."],
        ["Svensk pop", "Till mamman som höjer volymen i bilen och kan alla texter nästan rätt."],
        ["Dansband", "Om hon fortfarande har dansskorna i bagageluckan."],
        ["Barnvisa", "När avsändaren är fem år och vill sjunga med."]
      ]
    },
    koga: {
      h2: "Klart till sista söndagen i maj",
      p: [
        "Beställ gärna senast onsdagen före mors dag. Då finns det tid att samla minnen från syskonen, höra refrängen och ändra något om det behövs. Kommer du på det först på lördagen räknar du 24 timmar från betalningen och spelar den till kvällskaffet.",
        "Bjud på kaffe, sätt telefonen på bordet och säg ingenting. Bor hon långt bort ringer du ett videosamtal och spelar sången från din sida, så att du får se hennes min. Skicka länken efteråt."
      ]
    },
    vaprosi: [
      ["Hur beställer man en personlig sång till mamma, och vad kostar det?", "Du fyller i formuläret med namn, några minnen och en musikstil. Vi mejlar ett gratis smakprov av refrängen på upp till 30 sekunder. Vill du ha hela sången betalar du 19,90 €, och inom 24 timmar efter betalning får du den som MP3 med låttext och en egen sida med omslag. En rättning ingår."],
      ["Jag har två mammor. Kan båda vara med?", "Ja, i samma sång. Skriv vad du kallar dem och ge oss en egen historia om var och en. Ska de få varsin sång gör du två beställningar."],
      ["Går det att göra en sång till mormor, farmor eller bonusmamma?", "Ja. Tala om vad hon är för dig och vilket ord du använder. Vi skriver inte bonusmamma om du bara säger Lena."],
      ["Min mamma tycker att sådant här är larvigt. Vad gör jag?", "Välj humorn. Låt sången handla om frysen, parkeringen eller hennes åsikter om grannens häck, och spara det fina till en enda rad."],
      ["Kan sången vara till minne av en mamma som har gått bort?", "Ja. Berätta om henne i din egen takt och skriv om du vill att sången ska vara stilla eller ljus. Ta bara med det du själv vill höra igen."]
    ],
    krajH2: "Vad står det på burkarna hos din mamma?",
    krajP: "Skriv det första du kommer att tänka på. Refrängen får du provlyssna på gratis, och resten kan du bestämma sedan."
  }
];
