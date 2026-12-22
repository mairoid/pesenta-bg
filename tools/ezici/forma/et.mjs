// Естонски (22.12.2026): формата с плочки, /et/order.html. Ключове като в de.mjs; „#“ е число, „{x}“ — името, винаги в именителен. На „teie“.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Естонски", locale: "et-EE", cena: "# €",
  /* по-къси надписи за плочките; пълните са в tools/ezici/et.mjs */
  kusi: {"Естонски шлагер (танцувална музика)":"Šlaager","Естонска народна (с хармоника)":"Rahvalik"},
  t: {
    "Order a song | Pesenta": "Laulu tellimine | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Mõni lühike küsimus ja teie laul on tellitud: 19,90 €, valmis 24 tunni jooksul pärast maksmist või tagastame raha.",
    "Skip to content": "Liigu sisu juurde", "Hear samples": "Kuulake näidet", "Pesenta — home": "{MARKA} – avaleht",
    "Back to the home page": "Tagasi avalehele", "Back": "Tagasi", "Progress": "Edenemine", "1 of 9": "1 / 9", "of": "/",
    "Ready within 24 hours — or your money back": "Valmis 24 tunni jooksul pärast maksmist, muidu tagastame raha",
    "One revision is free": "Üks parandus on tasuta",
    "A free photo collage with the song": "Lauluga koos tasuta fotokollaaž",
    "Your song": "Teie laul", "It comes together as you answer": "Valmib vastus vastuse haaval",

    "Who is the song for?": "Kellele laul on?", "Who is it for?": "Kellele see on?", "Pick one and we'll go on.": "Valige üks ja lähme edasi.",
    "Partner": "Elukaaslane", "Mom / Dad": "Ema / isa", "Friend": "Sõber", "Sibling": "Õde / vend", "Grandparent": "Vanaema / vanaisa",
    "Son / Daughter": "Poeg / tütar", "Coworker": "Kolleeg", "For me": "Mulle endale", "Boss": "Ülemus", "Godparent": "Ristivanem",
    "Teacher": "Õpetaja", "Best man / Maid of honour": "Peiupoiss / pruutneitsi", "Hunter": "Jahimees", "Coach": "Treener", "Someone else": "Keegi teine",

    "What's their name?": "Mis on tema nimi?", "What's your name?": "Mis on teie nimi?",
    "A name or a nickname — the way it should sound in the song.": "Nimi või hüüdnimi nii, nagu seda laulus laulda tuleb.",
    "e.g. Sam, Grandma Rose": "nt Tõnu, vanaema Helgi",

    "What's the occasion?": "Mis on tähtpäev?",
    "Christmas": "Jõulud", "Birthday": "Sünnipäev", "Anniversary": "Aastapäev", "Wedding": "Pulmad", "Milestone": "Juubel", "Milestone birthday": "Juubel",
    "Love": "Ma armastan sind", "Declaration of love": "Armastusavaldus", "New baby": "Beebi sünd", "Just for fun": "Niisama", "Just for fun / surprise": "Niisama / üllatus",
    "New Year": "Uusaasta", "Valentine's": "Sõbrapäev", "Valentine's Day": "Sõbrapäev", "Graduation": "Lõpetamine", "Bachelor party": "Poissmeeste pidu", "Bachelorette party": "Tüdrukuteõhtu",
    "Christening": "Ristsed", "Retirement": "Pensionile jäämine", "Engagement": "Kihlus", "Prom / school graduation": "Kooli lõpetamine", "18th birthday": "18. sünnipäev",
    "Company event": "Firmapidu", "Housewarming": "Soolaleib", "Something else": "Muu tähtpäev", "More occasions": "Veel tähtpäevi",

    "What mood?": "Milline meeleolu?", "How it should feel when they hear it.": "Mis tunde peaks laul tekitama?",
    "Upbeat": "Rõõmus", "Touching": "Liigutav", "Romantic": "Romantiline", "Funny": "Naljakas", "Epic": "Võimas", "Nostalgic": "Nostalgiline",

    "Who should sing?": "Kes võiks laulda?", "You can just go on — we'll choose.": "Võite lihtsalt edasi minna, siis valime meie.",
    "You choose": "Pole vahet", "Male voice": "Mees", "Female voice": "Naine", "Duet": "Duett",

    "What style of music?": "Milline muusikastiil?", "Up to two styles. Not sure? Leave it to us.": "Kuni kaks stiili. Ei ole kindel? Jätke valik meie hooleks.", "More styles": "Veel stiile",

    "Tell us about them": "Rääkige meile temast", "Tell us about": "Rääkige meile, milline on {x}", "Tell us about yourself": "Rääkige meile endast",
    "Three or four sentences are enough. Write the way you talk.": "Kolmest-neljast lausest piisab. Kirjutage nii, nagu räägite.",
    "How you met": "Kuidas te kohtusite", "What they love": "Mida ta armastab", "A funny moment": "Midagi naljakat", "Nickname or catchphrase": "Hüüdnimi või lemmikütlus",
    "What you're thankful for": "Mille eest tänada", "Be sure to mention": "Kindlasti mainida", "Don't mention": "Mitte mainida",
    "We met …": "Me kohtusime", "More than anything they love …": "Üle kõige armastab ta", "The funniest thing that happened to us was …": "Kõige naljakam asi, mis meiega on juhtunud:",
    "Everyone knows them for …": "Kõik teavad tema ütlust:", "I want to say thank you for …": "Tahan tänada selle eest, et", "Be sure to mention …": "Kindlasti mainige:", "Please don't mention …": "Palun ärge mainige:",
    "Moments, in-jokes, memories…": "Juhtumised, omavahelised naljad, mälestused…",
    "Say it out loud": "Rääkige häälega", "You talk — your words appear in the box above.": "Teie räägite ja sõnad ilmuvad ülal olevasse kasti.", "Delete the recording": "Kustuta salvestis",
    "Record again": "Salvesta uuesti", "Stop recording": "Lõpeta salvestamine",
    "Done. Check the text above — you can keep editing it.": "Valmis. Lugege ülal olev tekst üle, saate seda edasi muuta.",
    "The recording is ready (# KB) and travels with your order.": "Salvestis on valmis (# KB) ja läheb tellimusega kaasa.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Dikteerimine ei ole lubatud, aga salvestamine käib. Võite ka lihtsalt kirjutada.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Kuulame. Rääkige rahulikult ja vajutage lõpus „Lõpeta salvestamine“.",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Teie häält salvestatakse. Automaatne tekst töötab Chrome’is, muidu kirjutage lugu ise.",
    "No access to the microphone. Allow it in your browser or type the story.": "Mikrofonile ei ole ligipääsu. Lubage see brauseris või kirjutage lugu.",
    "Recording deleted. Record again or type the story.": "Salvestis on kustutatud. Salvestage uuesti või kirjutage lugu.",

    "Got any photos?": "Kas teil on fotosid?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Iga lauluga saate tasuta fotokollaaži. Teie fotodega muutub see isiklikuks.",
    "Add photos": "Lisa fotosid", "Add more": "Lisa veel", "Up to 30 photos from your phone — of the person or the group. Optional.": "Kuni 30 fotot telefonist, temast või kogu seltskonnast. Soovi korral.",
    "Photo": "Foto", "Remove photo": "Eemalda foto", "# photo, # KB — they travel with your order.": "# foto, # KB, läheb tellimusega kaasa.", "# photos, # KB — they travel with your order.": "# fotot, # KB, lähevad tellimusega kaasa.",
    "JPG or PNG from your phone — we resize them for you.": "JPG või PNG telefonist, vähendame need ise.", "Up to # photos — we took the first #.": "Kuni # fotot. Võtsime esimesed #.",
    "“{f}” won't open or is over # MB — try another one.": "„{f}“ ei avane või on suurem kui # MB. Valige mõni teine foto.",

    "Where should we send it?": "Kuhu laulu saata?", "The song arrives in your inbox.": "Laul tuleb e-postiga.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>Teie postkastis 24 tunni jooksul pärast maksmist, muidu tagastame raha.</strong> Midagi on valesti? Üks parandus on tasuta.",
    "One last thing: what should we sing about?": "Veel üks asi: millest laul rääkida võiks?", "One or two sentences are enough.": "Ühest-kahest lausest piisab.",
    "Email": "E-posti aadress", "Your name (optional)": "Teie nimi (soovi korral)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Laulud tulevad kõige ilusamad, kui teame rohkem. Lisage lause või paar või vajutage uuesti ja saadame katkendi.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Kirjutage temast vähemalt üks lause. Kui soovite selle saata hiljem, vajutage maksenuppu uuesti.",
    "Enter a valid email — that's where the song arrives.": "Kontrollige e-posti aadressi: sinna saadame laulu.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Maksma minekuks märkige, et nõustute tingimustega.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "Muusika ja hääle loob tehisintellekt, ka sõnade kirjutamisel on see meile abiks. Aluseks on teie lugu.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>': "Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), registrikood 207427793, Veliko Tarnovo, Bulgaaria · " + MAIL + ' · <a href="/en/privacy.html#cookies">Küpsised</a>',
    "For": "Kellele", "Occasion": "Tähtpäev", "Sound": "Muusika", "style of our choice": "stiil meie valikul", "other": "muu",
    "Custom song": "Laul tellimisel", "Total": "Kokku", "Paid when you order — receipt by email right away": "Maksate tellimisel, müügidokument tuleb kohe e-postiga",

    "Next": "Edasi", "Next →": "Edasi →", "Skip": "Jäta vahele", "Pay": "Maksma · {x}", "Continue to payment": "Maksma", "Not sure yet? Hear a free sample first": "Soovin enne tasuta katkendit kuulata",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · valmis 24 tunni jooksul pärast maksmist või tagastame raha",
    "Secure payment by Stripe. We never see your card details.": "Turvaline makse Stripe’i kaudu. Teie kaardiandmeid me ei näe.",
    "Sending…": "Saadame…", "Uploading photos…": "Laadime fotosid üles…", "Uploading your recording…": "Laadime salvestist üles…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Saatmine ei õnnestunud. Proovige veidi aja pärast uuesti või kirjutage aadressil sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Serveriga ei saa praegu ühendust. Teie vastused on selles seadmes alles, proovige minuti pärast uuesti.",
    "Or send the order from your email app →": "Või saatke tellimus oma e-postirakendusest →", "Download your recording to send it yourself →": "Laadige salvestis alla ja saatke see ise →",

    "Your request is in": "Saime teie loo kätte",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Teeme teie laulu ja saadame refrääni, kuni 30 sekundit, aadressile <strong id="otkas-email"></strong>. Kui kirja ei ole, vaadake ka rämpsposti kausta.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Ei soovi oodata? Makske kohe ja terve laul on teil 24 tunniga käes.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Maksma · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Tasuta katkend on teie enda laulu refrään, üks e-posti aadressi kohta. Küsimusi? Kirjutage aadressil " + MAIL + ".",
    "We've got your story": "Saime teie loo kätte",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Teie lugu jõudis kohale. Maksta praegu ei saa, saadame teile peagi e-postiga makselingi. Laul on valmis 24 tunni jooksul pärast maksmist.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Küsimusi? Kirjutage aadressil " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Tagasi avalehele</a>',
    "My orders": "Minu tellimused", "Received": "Vastu võetud", "Done": "Valmis", "Close": "Sulge",
    "A song for": "Laul: {x}", "A song for you": "Laul teile"
  }
};
