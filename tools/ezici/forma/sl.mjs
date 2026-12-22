// Словенски: на „vi“, като /sl/. (22.12.2026) Формата с плочки, /sl/order.html; образецът е de.mjs.
// Ключът е английският надпис от en/order.html или от order.js / forma.js; „#“ е число, „{x}“ — името или цената.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Словенски", locale: "sl-SI", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici/sl.mjs */
  kusi: { "Словенска народно-забавна музика (алпийска полка с диатонична хармоника, кларинет и тромпет)": "Narodno-zabavna", "Акустична китара": "Ob kitari", "Далматинска песен (клапа, мандолина)": "Dalmatinska", "Детска песен": "Otroška" },
  t: {
    "Order a song | Pesenta": "Naročite pesem | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Nekaj kratkih vprašanj in pesem je naročena: 19,90 €, pripravljena v 24 urah po plačilu ali vam vrnemo denar.",
    "Skip to content": "Na vsebino", "Hear samples": "Poslušajte primer", "Pesenta — home": "{MARKA} – domača stran",
    "Back to the home page": "Nazaj na domačo stran", "Back": "Nazaj", "Progress": "Napredek", "1 of 9": "1 od 9", "of": "od",
    "Ready within 24 hours — or your money back": "Pripravljena v 24 urah po plačilu ali vam vrnemo denar",
    "One revision is free": "En popravek je brezplačen",
    "A free photo collage with the song": "K pesmi brezplačen kolaž fotografij",
    "Your song": "Vaša pesem", "It comes together as you answer": "Nastaja z vsakim odgovorom",

    "Who is the song for?": "Za koga je pesem?", "Who is it for?": "Za koga je?", "Pick one and we'll go on.": "Samo izberite in gremo naprej.",
    "Partner": "Partner / Partnerka", "Mom / Dad": "Mama / Oče", "Friend": "Prijatelj / Prijateljica", "Sibling": "Brat / Sestra", "Grandparent": "Babica / Dedek",
    "Son / Daughter": "Sin / Hči", "Coworker": "Sodelavec / Sodelavka", "For me": "Zame", "Boss": "Šef / Šefica", "Godparent": "Boter / Botra",
    "Teacher": "Učitelj / Učiteljica", "Best man / Maid of honour": "Priča na poroki", "Hunter": "Lovec / Lovka", "Coach": "Trener / Trenerka", "Someone else": "Nekdo drug",

    "What's their name?": "Kako je tej osebi ime?", "What's your name?": "Kako vam je ime?",
    "A name or a nickname — the way it should sound in the song.": "Ime ali vzdevek, kot naj se zapoje v pesmi.",
    "e.g. Sam, Grandma Rose": "npr. Janez, babica Marija",

    "What's the occasion?": "Kaj praznujete?",
    "Christmas": "Božič", "Birthday": "Rojstni dan", "Anniversary": "Obletnica", "Wedding": "Poroka", "Milestone": "Okrogli rojstni dan", "Milestone birthday": "Okrogli rojstni dan",
    "Love": "Izjava ljubezni", "Declaration of love": "Izjava ljubezni", "New baby": "Rojstvo otroka", "Just for fun": "Kar tako", "Just for fun / surprise": "Kar tako / presenečenje",
    "New Year": "Novo leto", "Valentine's": "Valentinovo", "Valentine's Day": "Valentinovo", "Graduation": "Diploma", "Bachelor party": "Fantovščina", "Bachelorette party": "Dekliščina",
    "Christening": "Krst", "Retirement": "Upokojitev", "Engagement": "Zaroka", "Prom / school graduation": "Matura", "18th birthday": "18. rojstni dan",
    "Company event": "Dogodek v podjetju", "Housewarming": "Vselitev", "Something else": "Druga priložnost", "More occasions": "Več priložnosti",

    "What mood?": "Kakšno razpoloženje?", "How it should feel when they hear it.": "Kakšen občutek naj pesem pusti ob poslušanju?",
    "Upbeat": "Veselo", "Touching": "Ganljivo", "Romantic": "Romantično", "Funny": "Šaljivo", "Epic": "Epsko", "Nostalgic": "Nostalgično",

    "Who should sing?": "Kdo naj poje?", "You can just go on — we'll choose.": "Lahko greste kar naprej, glas bomo izbrali mi.",
    "You choose": "Vseeno", "Male voice": "Moški", "Female voice": "Ženska", "Duet": "Duet",

    "What style of music?": "Kateri glasbeni slog?", "Up to two styles. Not sure? Leave it to us.": "Največ dva sloga. Niste prepričani? Prepustite izbiro nam.", "More styles": "Več slogov",

    "Tell us about them": "Povejte nam o tej osebi", "Tell us about": "Povejte nam, kdo je {x}", "Tell us about yourself": "Povejte nam o sebi",
    "Three or four sentences are enough. Write the way you talk.": "Dovolj so trije, štirje stavki. Pišite, kot govorite.",
    "How you met": "Od kod se poznate", "What they love": "Kaj ima najraje", "A funny moment": "Nekaj smešnega", "Nickname or catchphrase": "Vzdevek ali izrek",
    "What you're thankful for": "Za kaj ste hvaležni", "Be sure to mention": "Obvezno omenite", "Don't mention": "Ne omenjajte",
    "We met …": "Poznamo se", "More than anything they love …": "Največje veselje:", "The funniest thing that happened to us was …": "Najbolj smešno, kar se nam je zgodilo:",
    "Everyone knows them for …": "Vsi poznajo ta izrek:", "I want to say thank you for …": "Želim se zahvaliti za", "Be sure to mention …": "Prosim, obvezno omenite:", "Please don't mention …": "Prosim, ne omenjajte:",
    "Moments, in-jokes, memories…": "Doživetja, interne šale, spomini …",
    "Say it out loud": "Raje povem na glas", "You talk — your words appear in the box above.": "Vi govorite, besede pa se izpisujejo v polju zgoraj.", "Delete the recording": "Izbriši posnetek",
    "Record again": "Posnemi znova", "Stop recording": "Končaj snemanje",
    "Done. Check the text above — you can keep editing it.": "Končano. Preberite besedilo zgoraj, še vedno ga lahko spremenite.",
    "The recording is ready (# KB) and travels with your order.": "Posnetek je pripravljen (# KB) in bo poslan z naročilom.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Narekovanje ni dovoljeno, snemanje pa deluje. Lahko tudi preprosto pišete.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Poslušamo, kar brez hitenja. Na koncu pritisnite »Končaj snemanje«.",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Snemamo vaš glas. Samodejni zapis besedila deluje v brskalniku Chrome, sicer zgodbo napišite.",
    "No access to the microphone. Allow it in your browser or type the story.": "Ni dostopa do mikrofona. Dovolite ga v brskalniku ali napišite zgodbo.",
    "Recording deleted. Record again or type the story.": "Posnetek je izbrisan. Posnemite ga znova ali napišite zgodbo.",

    "Got any photos?": "Imate fotografije?", "Every song comes with a free photo collage. With your photos it becomes personal.": "K vsaki pesmi brezplačno dobite kolaž fotografij. Z vašimi fotografijami bo oseben.",
    "Add photos": "Dodaj fotografije", "Add more": "Dodaj še", "Up to 30 photos from your phone — of the person or the group. Optional.": "Do 30 fotografij s telefona, te osebe ali cele družbe. Neobvezno.",
    "Photo": "Fotografija", "Remove photo": "Odstrani: fotografija", "# photo, # KB — they travel with your order.": "# fotografija, # KB, bo poslana z naročilom.", "# photos, # KB — they travel with your order.": "Fotografije: #, skupaj # KB, bodo poslane z naročilom.",
    "JPG or PNG from your phone — we resize them for you.": "JPG ali PNG s telefona, pomanjšamo jih mi.", "Up to # photos — we took the first #.": "Največje število fotografij je #. Dodali smo samo prvih #.",
    "“{f}” won't open or is over # MB — try another one.": "Datoteke »{f}« ni mogoče odpreti ali pa je večja od # MB. Izberite drugo fotografijo.",

    "Where should we send it?": "Kam naj jo pošljemo?", "The song arrives in your inbox.": "Pesem pride po e-pošti.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>Pri vas v 24 urah po plačilu ali vam vrnemo denar.</strong> Kaj ni v redu? En popravek je brezplačen.",
    "One last thing: what should we sing about?": "Samo še nekaj: o čem naj govori pesem?", "One or two sentences are enough.": "Dovolj je stavek ali dva.",
    "Email": "E-naslov", "Your name (optional)": "Vaše ime (neobvezno)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Pesmi so najlepše, kadar vemo več. Dodajte stavek ali dva ali pritisnite še enkrat, pa pošljemo odlomek.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Napišite vsaj en stavek o tej osebi. Če ga raje pošljete pozneje, še enkrat pritisnite gumb za plačilo.",
    "Enter a valid email — that's where the song arrives.": "Preverite e-naslov: nanj pošljemo pesem.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Za nadaljevanje na plačilo potrdite, da sprejemate pogoje.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "Glasbo in glas ustvari umetna inteligenca, pomaga nam tudi pri besedilu. Osnova je vaša zgodba.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      "Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), matična št. 207427793, Veliko Trnovo, Bolgarija · " + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Za koga", "Occasion": "Priložnost", "Sound": "Glasba", "style of our choice": "slog izberemo mi", "other": "drugo",
    "Custom song": "Pesem po naročilu", "Total": "Skupaj", "Paid when you order — receipt by email right away": "Plačilo ob naročilu, račun takoj po e-pošti",

    "Next": "Naprej", "Next →": "Naprej →", "Skip": "Preskoči", "Pay": "Plačajte {x}", "Continue to payment": "Na plačilo", "Not sure yet? Hear a free sample first": "Najprej želim brezplačen odlomek",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · v 24 urah po plačilu ali vam vrnemo denar",
    "Secure payment by Stripe. We never see your card details.": "Varno plačilo prek Stripa. Podatkov vaše kartice nikoli ne vidimo.",
    "Sending…": "Pošiljamo …", "Uploading photos…": "Nalagamo fotografije …", "Uploading your recording…": "Nalagamo posnetek …",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Naročila ni bilo mogoče poslati. Poskusite znova čez trenutek ali nam pišite na sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Strežnik trenutno ni dosegljiv. Vaši odgovori so shranjeni v tej napravi, poskusite znova čez minuto.",
    "Or send the order from your email app →": "Ali pošljite naročilo iz svoje aplikacije za e-pošto →", "Download your recording to send it yourself →": "Prenesite posnetek in ga pošljite sami →",

    "Your request is in": "Vašo zgodbo smo prejeli",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Naredili bomo vašo pesem in refren, do 30 sekund, poslali na <strong id="otkas-email"></strong>. Če sporočila ne bo, poglejte še med vsiljeno pošto.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Ne želite čakati? Plačajte zdaj in cela pesem bo pri vas v 24 urah.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Na plačilo · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Brezplačen odlomek je refren vaše lastne pesmi, eden na e-naslov. Imate vprašanja? Pišite na " + MAIL + ".",
    "We've got your story": "Vašo zgodbo smo prejeli",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Vaša zgodba je prispela. Plačilo trenutno ni mogoče, kmalu vam po e-pošti pošljemo povezavo za plačilo. Pesem bo pripravljena v 24 urah po plačilu.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Imate vprašanja? Pišite na " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Nazaj na domačo stran</a>',
    "My orders": "Moja naročila", "Received": "Prejeto", "Done": "Končano", "Close": "Zapri",
    "A song for": "Pesem: {x}", "A song for you": "Pesem za vas"
  }
};
