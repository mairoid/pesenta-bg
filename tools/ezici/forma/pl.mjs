// Полски: на учтива форма („Proszę…“, „Państwo“), като /pl/. (22.12.2026) Формата с плочки, /pl/order.html; образецът е de.mjs.
// Ключът е английският надпис от en/order.html или от order.js / forma.js; „#“ е число, „{x}“ — името или цената.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Полски", locale: "pl-PL", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici/pl.mjs */
  kusi: { "Полска трапезна празнична музика (бесядна, с акордеон)": "Biesiadna", "Акустична китара": "Z gitarą", "Ретро / естрада": "Retro", "Рап / Хип-хоп": "Rap", "Диско": "Disco 80/90", "Детска песен": "Dla dzieci" },
  t: {
    "Order a song | Pesenta": "Zamówienie piosenki | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Kilka krótkich pytań i piosenka zamówiona: 19,90 €, gotowa w 24 godziny od zapłaty albo zwrot pieniędzy.",
    "Skip to content": "Przejdź do treści", "Hear samples": "Posłuchaj przykładu", "Pesenta — home": "{MARKA} – strona główna",
    "Back to the home page": "Powrót na stronę główną", "Back": "Wstecz", "Progress": "Postęp", "1 of 9": "1 z 9", "of": "z",
    "Ready within 24 hours — or your money back": "Gotowa w 24 godziny od zapłaty albo zwrot pieniędzy",
    "One revision is free": "Jedna poprawka jest bezpłatna",
    "A free photo collage with the song": "Kolaż ze zdjęć do piosenki gratis",
    "Your song": "Państwa piosenka", "It comes together as you answer": "Powstaje z każdą odpowiedzią",

    "Who is the song for?": "Dla kogo jest piosenka?", "Who is it for?": "Dla kogo jest?", "Pick one and we'll go on.": "Wystarczy wybrać i od razu idziemy dalej.",
    "Partner": "Partner / Partnerka", "Mom / Dad": "Mama / Tata", "Friend": "Przyjaciel / Przyjaciółka", "Sibling": "Brat / Siostra", "Grandparent": "Babcia / Dziadek",
    "Son / Daughter": "Syn / Córka", "Coworker": "Ktoś z pracy", "For me": "Dla mnie", "Boss": "Szef / Szefowa", "Godparent": "Chrzestny / Chrzestna",
    "Teacher": "Nauczyciel / Nauczycielka", "Best man / Maid of honour": "Świadek / Świadkowa", "Hunter": "Myśliwy", "Coach": "Trener / Trenerka", "Someone else": "Ktoś inny",

    "What's their name?": "Jak ta osoba ma na imię?", "What's your name?": "Jak mają Państwo na imię?",
    "A name or a nickname — the way it should sound in the song.": "Imię lub przezwisko, tak jak ma być zaśpiewane w piosence.",
    "e.g. Sam, Grandma Rose": "np. Marek, Babcia Halinka",

    "What's the occasion?": "Jaka to okazja?",
    "Christmas": "Boże Narodzenie", "Birthday": "Urodziny", "Anniversary": "Rocznica", "Wedding": "Ślub / wesele", "Milestone": "Okrągłe urodziny", "Milestone birthday": "Okrągłe urodziny",
    "Love": "Wyznanie miłości", "Declaration of love": "Wyznanie miłości", "New baby": "Narodziny dziecka", "Just for fun": "Bez okazji", "Just for fun / surprise": "Bez okazji / niespodzianka",
    "New Year": "Nowy Rok", "Valentine's": "Walentynki", "Valentine's Day": "Walentynki", "Graduation": "Ukończenie studiów", "Bachelor party": "Wieczór kawalerski", "Bachelorette party": "Wieczór panieński",
    "Christening": "Chrzest", "Retirement": "Przejście na emeryturę", "Engagement": "Zaręczyny", "Prom / school graduation": "Matura / koniec szkoły", "18th birthday": "Osiemnastka",
    "Company event": "Impreza firmowa", "Housewarming": "Parapetówka", "Something else": "Inna okazja", "More occasions": "Więcej okazji",

    "What mood?": "Jaki nastrój?", "How it should feel when they hear it.": "Jakie wrażenie ma zrobić piosenka?",
    "Upbeat": "Wesoły", "Touching": "Wzruszający", "Romantic": "Romantyczny", "Funny": "Żartobliwy", "Epic": "Epicki", "Nostalgic": "Nostalgiczny",

    "Who should sing?": "Kto ma śpiewać?", "You can just go on — we'll choose.": "Można po prostu przejść dalej, wtedy my wybierzemy głos.",
    "You choose": "Obojętnie", "Male voice": "Mężczyzna", "Female voice": "Kobieta", "Duet": "Duet",

    "What style of music?": "Jaki styl muzyki?", "Up to two styles. Not sure? Leave it to us.": "Najwyżej dwa style. Trudno się zdecydować? Proszę zostawić to nam.", "More styles": "Więcej stylów",

    "Tell us about them": "Proszę opowiedzieć nam o tej osobie", "Tell us about": "Proszę opowiedzieć, kim jest {x}", "Tell us about yourself": "Proszę opowiedzieć nam o sobie",
    "Three or four sentences are enough. Write the way you talk.": "Wystarczą trzy, cztery zdania. Proszę pisać tak, jak się mówi.",
    "How you met": "Skąd się znacie", "What they love": "Co lubi najbardziej", "A funny moment": "Coś zabawnego", "Nickname or catchphrase": "Przezwisko lub powiedzonko",
    "What you're thankful for": "Za co chcecie podziękować", "Be sure to mention": "Koniecznie wspomnieć", "Don't mention": "O tym nie wspominać",
    "We met …": "Znamy się", "More than anything they love …": "Największa pasja:", "The funniest thing that happened to us was …": "Najzabawniejsze, co nam się przydarzyło:",
    "Everyone knows them for …": "Wszyscy znają to powiedzonko:", "I want to say thank you for …": "Chcę podziękować za", "Be sure to mention …": "Proszę koniecznie wspomnieć:", "Please don't mention …": "Proszę nie wspominać o tym:",
    "Moments, in-jokes, memories…": "Przeżycia, żarty dla wtajemniczonych, wspomnienia…",
    "Say it out loud": "Wolę opowiedzieć na głos", "You talk — your words appear in the box above.": "Państwo mówią, a słowa pojawiają się w polu powyżej.", "Delete the recording": "Usuń nagranie",
    "Record again": "Nagraj ponownie", "Stop recording": "Zakończ nagrywanie",
    "Done. Check the text above — you can keep editing it.": "Gotowe. Proszę przeczytać tekst powyżej, można go jeszcze zmieniać.",
    "The recording is ready (# KB) and travels with your order.": "Nagranie jest gotowe (# KB) i zostanie wysłane z zamówieniem.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Dyktowanie jest zablokowane, ale nagrywanie działa. Można też po prostu pisać.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Słuchamy, proszę mówić spokojnie. Na koniec wystarczy nacisnąć „Zakończ nagrywanie”.",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Nagrywamy Państwa głos. Automatyczny zapis tekstu działa w Chrome, w innej przeglądarce historię można wpisać.",
    "No access to the microphone. Allow it in your browser or type the story.": "Brak dostępu do mikrofonu. Proszę zezwolić na niego w przeglądarce albo wpisać historię.",
    "Recording deleted. Record again or type the story.": "Nagranie usunięte. Można nagrać je ponownie albo wpisać historię.",

    "Got any photos?": "Mają Państwo zdjęcia?", "Every song comes with a free photo collage. With your photos it becomes personal.": "Do każdej piosenki dodajemy gratis kolaż ze zdjęć. Z Państwa zdjęciami będzie osobisty.",
    "Add photos": "Dodaj zdjęcia", "Add more": "Dodaj kolejne", "Up to 30 photos from your phone — of the person or the group. Optional.": "Do 30 zdjęć z telefonu: tej osoby albo całej ekipy. Nieobowiązkowo.",
    "Photo": "Zdjęcie", "Remove photo": "Usuń zdjęcie", "# photo, # KB — they travel with your order.": "# zdjęcie, # KB, zostanie wysłane z zamówieniem.", "# photos, # KB — they travel with your order.": "Zdjęcia: #, razem # KB, zostaną wysłane z zamówieniem.",
    "JPG or PNG from your phone — we resize them for you.": "JPG lub PNG z telefonu, sami je zmniejszymy.", "Up to # photos — we took the first #.": "Limit zdjęć: #. Dodaliśmy tylko pierwsze #.",
    "“{f}” won't open or is over # MB — try another one.": "Pliku „{f}” nie da się otworzyć albo ma ponad # MB. Proszę wybrać inne zdjęcie.",

    "Where should we send it?": "Dokąd wysłać piosenkę?", "The song arrives in your inbox.": "Piosenka przyjdzie e-mailem.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>U Państwa w 24 godziny od zapłaty albo zwrot pieniędzy.</strong> Coś nie pasuje? Jedna poprawka jest bezpłatna.",
    "One last thing: what should we sing about?": "Jeszcze tylko jedno: o czym ma być piosenka?", "One or two sentences are enough.": "Wystarczy jedno lub dwa zdania.",
    "Email": "Adres e-mail", "Your name (optional)": "Imię (nieobowiązkowo)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Piosenki wychodzą najpiękniej, gdy wiemy więcej. Proszę dodać zdanie lub dwa albo nacisnąć jeszcze raz, a wyślemy fragment.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Proszę napisać o tej osobie choć jedno zdanie. Jeśli wolą je Państwo przysłać później, proszę jeszcze raz nacisnąć przycisk płatności.",
    "Enter a valid email — that's where the song arrives.": "Proszę sprawdzić adres e-mail: tam wyślemy piosenkę.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Aby przejść do płatności, proszę zaakceptować regulamin.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "Muzykę i głos generuje sztuczna inteligencja, pomaga nam też przy tekście. Podstawą jest Państwa historia.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      "Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), nr rejestrowy 207427793, Wielkie Tyrnowo, Bułgaria · " + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Dla kogo", "Occasion": "Okazja", "Sound": "Klimat", "style of our choice": "styl wybierzemy my", "other": "inny",
    "Custom song": "Piosenka na zamówienie", "Total": "Razem", "Paid when you order — receipt by email right away": "Płatność przy zamówieniu, dowód zakupu od razu e-mailem",

    "Next": "Dalej", "Next →": "Dalej →", "Skip": "Pomiń", "Pay": "Zapłać {x}", "Continue to payment": "Do płatności", "Not sure yet? Hear a free sample first": "Najpierw posłucham fragmentu za darmo",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · w 24 godziny od zapłaty albo zwrot pieniędzy",
    "Secure payment by Stripe. We never see your card details.": "Bezpieczna płatność przez Stripe. Nigdy nie widzimy danych Państwa karty.",
    "Sending…": "Wysyłanie…", "Uploading photos…": "Przesyłanie zdjęć…", "Uploading your recording…": "Przesyłanie nagrania…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Nie udało się wysłać zamówienia. Proszę za chwilę spróbować jeszcze raz albo napisać na sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Serwer chwilowo nie odpowiada. Odpowiedzi są zapisane na tym urządzeniu, proszę spróbować ponownie za minutę.",
    "Or send the order from your email app →": "Albo wyślij zamówienie z aplikacji pocztowej →", "Download your recording to send it yourself →": "Pobierz nagranie, aby wysłać je samodzielnie →",

    "Your request is in": "Mamy Państwa historię",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Zrobimy piosenkę i wyślemy refren, do 30 sekund, na adres <strong id="otkas-email"></strong>. Jeśli wiadomość nie dotrze, proszę zajrzeć też do folderu ze spamem.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Nie chcą Państwo czekać? Wystarczy zapłacić teraz, a cała piosenka będzie u Państwa w 24 godziny.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Do płatności · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Darmowy fragment to refren Państwa własnej piosenki, jeden na adres e-mail. Pytania? Proszę pisać na " + MAIL + ".",
    "We've got your story": "Mamy Państwa historię",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Państwa historia do nas dotarła. Płatność jest teraz niedostępna, wkrótce wyślemy e-mailem link do płatności. Piosenka będzie gotowa w 24 godziny od zapłaty.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Pytania? Proszę pisać na " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Powrót na stronę główną</a>',
    "My orders": "Moje zamówienia", "Received": "Przyjęte", "Done": "Gotowe", "Close": "Zamknij",
    "A song for": "Piosenka: {x}", "A song for you": "Piosenka dla Państwa"
  }
};
