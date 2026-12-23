// Словенски (22.12.2026): страницата за рожден ден под /sl/, на „vi“. Човекът (Мая, 30) и стиховете са измислени.
// Кавичките са » «, както в tools/ezici/sl.mjs; имената на стиловете са оттам.
export default [
  {
    key: "rozhden",
    fail: "pesem-za-rojstni-dan-po-narocilu.html",
    title: "Pesem za rojstni dan po naročilu, 19,90 € | {MARKA}",
    opis: "Pesem za rojstni dan z imenom slavljenca in zgodbami, ki jih poznate samo vi. 19,90 €, v 24 urah po plačilu, odlomek refrena je brezplačen.",
    ime: "Pesem za rojstni dan",
    zagPovodi: "Pesem za vsako priložnost",
    h1: 'Pesem za rojstni dan, <span class="grad-text">v kateri se slavljenec prepozna</span>',
    lead: 'Zaupajte nam, kdo praznuje in kaj počne tako, kot ne počne nihče drug. Iz tega nastane pesem z njegovim imenom, <strong class="garancia">pripravljena v 24 urah po plačilu, sicer vam vrnemo denar.</strong>',
    povod: "Рожден ден",
    razkazPh: "Na primer: sestra Maja bo stara 30 let. V vlaku je pozabila že štiri dežnike, kavo si skuha trikrat na dan in vsakič pusti, da se ohladi …",
    zaPh: "Maja",
    uvod: {
      h2: "Rojstni dan, na katerem se ne poje samo »Vse najboljše«",
      p: [
        "»Vse najboljše za te« znamo vsi in brez nje ni torte. Traja pa komaj toliko, da kdo na telefonu najde kamero. Če za njo zazveni pesem o izgubljenih dežnikih in mrzli kavi, se bodo gostje najprej spogledali, potem pa začeli kazati na Majo.",
        "Pri okroglih letih imamo v Sloveniji radi malo predstave. Za petdesetletnika postavijo mlaj in povabijo Abrahama, na vasi pomagajo še sosedje. Pesem zraven lepo sede. Prav tako dobro pa deluje pri tridesetih, ko pride deset prijateljev, ali v krogu družine ob nedeljskem kosilu."
      ]
    },
    kakvo: {
      h2: "Kaj nam povedati o slavljencu",
      tochki: [
        "Kako ga kličete doma in kako prijatelji. Če je na imenu kaj posebnega, dodajte še naglas.",
        "Koliko let praznuje in ali jih v pesmi smemo omeniti.",
        "Kaj vedno izgubi, pozabi ali zamudi.",
        "Kaj mu gre od rok bolje kot vsem drugim: potica, parkiranje, tarok.",
        "Dogodek, ob katerem se še danes vsi smejete.",
        "Kdo pesem podarja: sestra, sodelavci, vsa družina?"
      ]
    },
    stihove: {
      h2: "Primer refrena za trideseti rojstni dan",
      belezhka: "Maja in njeni dežniki so izmišljeni, prav tako besedilo. Nastalo je samo za ta primer.",
      red: [
        "Maja, kje je tvoj dežnik?",
        "V vlaku – to je stari trik!",
        "Spet se hladi tretja kava,",
        "danes te čaka zabava.",
        "Trideset je svečk na mizi,",
        "kdo je rekel, da si v krizi?"
      ]
    },
    stil: {
      h2: "Kateri slog izbrati",
      tochki: [
        ["Narodno-zabavna, s harmoniko", "Za abrahama, za praznovanje pod kozolcem in za vse, ki ob polki težko obsedijo."],
        ["Pop", "Za trideset ali štirideset let in za družbo, ki bo refren že drugič pela zraven."],
        ["Popevka, retro", "Za mamo, očeta ali staro mamo, ki ob starih popevkah še vedno pripeva."],
        ["Ob akustični kitari", "Za manjši krog, kjer se besede slišijo in ni treba preglasiti gostilne."]
      ]
    },
    koga: {
      h2: "Kdaj jo naročiti in kdaj jo predvajati",
      p: [
        "Pesem prejmete v 24 urah po plačilu. Če jo naročite nekaj dni pred praznovanjem, jo lahko v miru poslušate in po potrebi izkoristite brezplačen popravek, na primer če je naglas v imenu napačen.",
        "Predvajajte jo takrat, ko so vsi za mizo in še nihče ne pleše, najbolje tik po svečkah. V planinski koči ali na vikendu brez signala vam bo prav prišel MP3, ki ste ga prej shranili v telefon. Besedilo lahko natisnete in priložite voščilnici, da slavljencu ostane tudi na papirju."
      ]
    },
    vaprosi: [
      ["Koliko stane pesem za rojstni dan?", "19,90 €. To je končna cena za celo pesem v MP3, besedilo, posebno stran pesmi z naslovnico in en brezplačen popravek. Odlomek refrena, dolg do 30 sekund, lahko pred plačilom poslušate brezplačno."],
      ["Ali naredite tudi pesem za abrahama?", "Da. V obrazcu izberite »Okrogla obletnica / abraham« in napišite, ali naj bo Abraham v pesmi omenjen. Nekateri ga čakajo z veseljem, drugi o njem raje ne bi slišali."],
      ["Smo sodelavci. Kaj naj napišemo, da ne bo preveč osebno?", "Držite se službenih zgodb: kdo prvi pride, kdo skriva piškote, katero besedo slišite na vsakem sestanku. To je dovolj za dober refren."],
      ["Ali je lahko pesem nežna namesto smešna?", "Seveda. Napišite nam, za kaj ste človeku hvaležni, in izberite slog »Balada« ali »Ob akustični kitari«. Ena sama resnična podrobnost pove več kot dolge čestitke."],
      ["Praznovanje je že jutri. Bo pesem pravočasno?", "Pesem pride najpozneje 24 ur po plačilu. Če se praznovanje začne prej, vam ne moremo obljubiti, da jo boste do takrat že imeli."]
    ],
    krajH2: "Kdo bo naslednji upihnil svečke?",
    krajP: "Napišite nam ime in dve zgodbi. Refren najprej brezplačno poslušate, šele nato se odločite."
  },
  // Сватба (24.12.2026). Нежа, Блаж и пералнята са измислени. Šranga (преграждане на пътя, откуп и задачи като цепене на дърва, жива в много краища):
  // rtvslo.si/news-in-english/an-ancient-rite-of-passage/431796. За двама навсякъде е двойствено число.
  {
    key: "svatba",
    fail: "pesem-za-poroko.html",
    title: "Pesem za poroko kot poročno darilo | {MARKA}",
    opis: "Pesem za poroko z imenoma mladoporočencev in zgodbo, kako sta se našla. Poročno darilo za 19,90 €, pripravljeno v 24 urah po plačilu.",
    ime: "Pesem za poroko",
    h1: 'Poročno darilo, ki zapoje: <span class="grad-text">pesem o nevesti in ženinu</span>',
    lead: 'Kje sta se spoznala, kdo je koga osvajal in kaj o tem pravi priča? Napišite nam po resnici, mi pa bomo naredili pesem za njun dan. <strong class="garancia">Dobite jo v 24 urah po plačilu, sicer vam denar vrnemo.</strong>',
    povod: "Сватба",
    razkazPh: "Na primer: Blaž je prišel k Neži popravit pralni stroj. Delal je že po prvem obisku, vendar je Blaž prišel pogledat še dvakrat. Septembra se poročita …",
    zaPh: "Neža in Blaž",
    uvod: {
      h2: "Šranga, svatje in ena sama pesem",
      p: [
        "V marsikaterem slovenskem kraju fantje še vedno postavijo šrango. Ženin mora plačati odkupnino, včasih pa tudi nacepiti drva, preden sme nevesto odpeljati. Kdor to zdrži, bo prenesel tudi pesem o tem, kako je trikrat popravljal pralni stroj, ki je delal že po prvem obisku.",
        "Podarijo jo lahko priči, starši, sodelavci ali prijatelji, ki so zgodbo spremljali od blizu. Prav pride zlasti dvema vrstama ljudi: tistim, ki vedo preveč za kratko voščilo, in tistim, ki jim pred mikrofonom zmanjka glasu.",
        "Pesem lahko naroči tudi eden od mladoporočencev za drugega. Takrat bo besedilo pelo o »naju«, zato nam povejte, kdo pripoveduje."
      ]
    },
    kakvo: {
      h2: "Kaj naj izvemo o nevesti in ženinu",
      tochki: [
        "Imeni, kakor ju kličejo prijatelji, in naglas, če je nenavaden.",
        "Prvo srečanje, vključno z nerodnostmi.",
        "Koliko časa sta potrebovala, da sta priznala, da sta par.",
        "Kaj počneta skupaj: hribi, čebele, obnova hiše, kvizi v gostilni.",
        "O čem se nikoli ne strinjata, pa zaradi tega še ni bilo hude krvi.",
        "Kdo pesem podarja in katera zgodba naj ostane med vami."
      ]
    },
    stihove: {
      h2: "Tako bi lahko zvenel refren za Nežo in Blaža",
      belezhka: "Neža, Blaž in pralni stroj so izmišljeni. V vaši pesmi bo to, kar se je mladoporočencema res zgodilo.",
      red: [
        "Blaž je spet popravljal stroj,",
        "ki je delal že takoj.",
        "Zdaj pa pere za oba,",
        "vsa dvorana ju pozna!",
        "Trikrat je prišel do Neže,",
        "danes ju že prstan veže."
      ]
    },
    stil: {
      h2: "Za prvi ples ali za poln šotor",
      tochki: [
        ["Narodno-zabavna, s harmoniko", "Za svatbo, na kateri se po kosilu mize kar same odmaknejo."],
        ["Balada", "Za prvi ples, ko sta na plesišču samo onadva."],
        ["Dalmatinska, z mandolino", "Za poroko na Obali ali za par, ki vsako poletje preživi na istem otoku."],
        ["Pop", "Za svate različnih let, ki naj pojejo isti refren."]
      ]
    },
    koga: {
      h2: "Dogovorite se z ansamblom",
      p: [
        "Naročite jo teden ali dva pred poroko. Pesem sicer dobite v 24 urah po plačilu, toda ansambel ali DJ bo posnetek raje prejel vnaprej, vi pa boste lahko brez hitenja uporabili brezplačni popravek. Vprašajte tudi, kako se v dvorani predvaja MP3, da na dan poroke nihče ne išče kabla.",
        "Izberite trenutek, ko svatje sedijo, na primer pred razrezom torte ali po prvem krogu zdravic. Če načrtujete predvajanje v cerkvi ali na matičnem uradu, se prej pogovorite s tistim, ki obred vodi. Za konec večera je pesmi škoda, saj besedila takrat nihče več ne posluša."
      ]
    },
    vaprosi: [
      ["Koliko stane pesem za poroko in kaj je vključeno?", "Stane 19,90 €, brez doplačil. Po e-pošti prejmete celo pesem v MP3, besedilo in posebno stran pesmi z naslovnico, in sicer v 24 urah po plačilu. Če zamudimo, vam denar vrnemo. En popravek je brezplačen, prav tako odlomek refrena do 30 sekund, ki ga slišite pred plačilom."],
      ["Ali lahko mladoporočenca ob njej zaplešeta prvi ples?", "Lahko. V zgodbi napišite, da gre za prvi ples in ali naj bo to počasen valček ali kaj hitrejšega. Posnetek jima dajte dovolj zgodaj, da lahko vadita."],
      ["Je denar v kuverti ob tem še potreben?", "To presodite sami. Pesem gre lepo zraven: povezavo do nje napišite na voščilnico ali jo natisnite kot kodo QR."],
      ["Poročata se dve nevesti. Bo besedilo ustrezno?", "Seveda. Napišite nam imeni in izraze, ki jih zase uporabljata, in besedilo bo v ženski dvojini."],
      ["Kako ohraniti skrivnost do poroke?", "Pišemo samo na e-naslov, ki ga vpišete v obrazec. Preostalo je odvisno od svatov, zato povejte le tistemu, ki bo pesem predvajal."]
    ],
    krajH2: "Kaj bi o njiju povedali pri šrangi?",
    krajP: "Zaupajte nam zgodbo, ki na poroki ne sme manjkati. Refren boste slišali brezplačno, potem se odločite."
  },
  // За мама (24.12.2026). Мама Ирена и потицата са измислени. Materinski dan = 25 март (Благовещение), не е почивен ден; след войната надделява
  // 8 март, утвърждава се след 1991 г.: 24ur.com/novice/slovenija/25-marec-materinski-dan-2.html, rtvslo.si/slovenija/praznujemo-materinski-dan/616997, data.si.
  {
    key: "mama",
    fail: "pesem-za-mamo.html",
    title: "Pesem za mamo ob materinskem dnevu | {MARKA}",
    opis: "Pesem za mamo z njenimi navadami in vašimi spomini. Darilo za materinski dan ali rojstni dan, 19,90 €, pripravljena v 24 urah po plačilu.",
    ime: "Pesem za mamo",
    h1: 'Pesem za mamo, <span class="grad-text">ki pravi, da nič ne potrebuje</span>',
    lead: 'Opišite nam jo takšno, kot je: kaj speče, kaj reče in koga najprej pokliče, ko se kaj zgodi. Iz tega bo pesem samo zanjo. <strong class="garancia">Pripravimo jo v 24 urah po plačilu ali pa vam denar vrnemo.</strong>',
    povod: "За мама",
    razkazPh: "Na primer: mama Irena za vsak obisk speče potico in vsakič reče, da je tokrat presuha. Oče medtem skuha kavo, mi pa se prepiramo za zadnji kos …",
    zaPh: "mama Irena",
    uvod: {
      h2: "Osmega ali petindvajsetega marca?",
      p: [
        "Slovenski marec je do pozabljivih otrok prijazen. Osmega je dan žena, petindvajsetega materinski dan, torej imate za isto mamo dve priložnosti. Marsikje v tujini ga praznujejo šele maja, zato se na opomnike s tujih spletnih strani ne zanašajte.",
        "Po vojni je bil pri nas v ospredju 8. marec, materinski dan se je uveljavil po letu 1991. Morda se tudi pri vas doma ne strinjate povsem, kateri šteje. Pesmi tega ni treba razrešiti. V njej je dovolj prostora za potico, za copate, ki jih je prinesla za vami v šolo, in za večere, ko je hodila spat zadnja."
      ]
    },
    kakvo: {
      h2: "Mama v nekaj stavkih",
      tochki: [
        "Kako ji rečete: mami, mama, mamica, mati?",
        "Stavek, ki ga izreče, še preden sezujete čevlje.",
        "Njena jed ali pecivo in kaj ob tem vedno pripomni.",
        "Kaj zna popraviti, zašiti ali urediti z enim klicem.",
        "Spomin iz otroštva, ob katerem vam je še danes toplo.",
        "Kdo poje: sin, hči, vsi otroci ali tudi vnuki? Od tega je odvisen tudi spol v besedilu."
      ]
    },
    stihove: {
      h2: "Primer: refren o potici",
      belezhka: "Mama Irena je izmišljena, skupaj s svojo potico in temi verzi.",
      red: [
        "Praviš: »Malo je presuha.«",
        "Oče kavo zraven skuha.",
        "Mama, čista je resnica:",
        "vsem najljubša je potica!",
        "Tretji kos je že na poti,",
        "nihče naj se ga ne loti."
      ]
    },
    stil: {
      h2: "Glasba po mamini meri",
      tochki: [
        ["Popevka, retro", "Za mamo, ki ob nedeljah še vedno poje z radiem."],
        ["Narodno-zabavna, s harmoniko", "Za mamo, ki ob dobrem valčku odloži kuhalnico."],
        ["Ob akustični kitari", "Za zahvalo, ki jo želite povedati potiho."],
        ["Otroška pesem", "Za najmlajše, ki mamici voščijo sami."]
      ]
    },
    koga: {
      h2: "Materinski dan je lahko sredi tedna",
      p: [
        "Datum je vsako leto isti, 25. marec, dan v tednu pa ne, in dela prost ni. Pesem naročite nekaj dni prej: pripravljena bo v 24 urah po plačilu, vam pa ostane čas, da slišite, ali je ime pravilno naglašeno, in po potrebi izkoristite brezplačni popravek.",
        "Če se vsa družina zbere šele v nedeljo, ji povezavo pošljite že zjutraj na praznik, skupaj pa pesem poslušajte ob kosilu. Počakajte, da se mama usede. Če pravi, da mora samo še nekaj pospraviti, ji vzemite krpo iz rok in pritisnite na predvajanje."
      ]
    },
    vaprosi: [
      ["Koliko stane pesem za mamo in kdaj jo dobim?", "Končna cena je 19,90 €. V 24 urah po plačilu prejmete po e-pošti celo pesem v MP3, besedilo in posebno stran z naslovnico, sicer vam vrnemo denar. En popravek je vključen. Refren, do 30 sekund, lahko brezplačno poslušate, preden plačate."],
      ["Ali lahko otroci iz vrtca pojejo zraven?", "Izberite slog »Otroška pesem« in nam napišite, koliko so stari. Besedilo bo iz kratkih vrstic, ki si jih hitro zapomnijo, pojejo pa ga lahko doma ob posnetku."],
      ["Z mamo se ne slišiva pogosto. Je pesem vseeno primerna?", "Je, če ostane iskrena. Napišite nam en lep spomin in kaj bi ji radi rekli danes. O starih zamerah ni treba peti."],
      ["Bi se dalo narediti pesem za taščo ali babico?", "Da. V obrazcu izberite »Druga priložnost« in dodajte, kako jo kličete, na primer babi, nona ali stara mama."],
      ["Mama je umrla. Ali pripravite tudi pesem v spomin?", "Da. Povejte nam, česa se radi spominjate in ali naj bo pesem tiha ali svetla. Držali se bomo tega, kar nam zaupate."]
    ],
    krajH2: "Je potica že v pečici?",
    krajP: "Potem imate še ravno dovolj časa. Napišite nam eno mamino navado in en spomin, refren pa najprej brezplačno poslušajte."
  }
];
