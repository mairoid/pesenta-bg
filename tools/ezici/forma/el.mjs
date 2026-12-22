// Гръцки (22.12.2026): формата с плочки, /el/order.html. Ключът е английският надпис от en/order.html
// или от order.js / forma.js; „#“ е число, „{x}“ — името (остава в именителен). На „εσείς“, като останалата част от /el/.
const MAIL = '<a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>';
export default {
  ezik: "Гръцки", locale: "el-GR", cena: "# €",
  /* по-къси надписи за плочките; клиентът вижда пълните в списъка от tools/ezici-stranici.mjs */
  kusi: { "Гръцко лаико (бузуки)": "Λαϊκό", "Гръцка народна музика (кларино и лауто)": "Παραδοσιακό", "Детска песен": "Παιδικό" },
  t: {
    "Order a song | Pesenta": "Παραγγελία τραγουδιού | {MARKA}",
    "A few short questions and your song is ordered: €19.90, ready within 24 hours or your money back.": "Λίγες σύντομες ερωτήσεις και το τραγούδι σας παραγγέλθηκε: 19,90 €, έτοιμο σε 24 ώρες από την πληρωμή ή επιστροφή χρημάτων.",
    "Skip to content": "Στο περιεχόμενο", "Hear samples": "Ακούστε ένα δείγμα", "Pesenta — home": "{MARKA} – αρχική",
    "Back to the home page": "Αρχική σελίδα", "Back": "Πίσω", "Progress": "Πρόοδος", "1 of 9": "1 από 9", "of": "από",
    "Ready within 24 hours — or your money back": "Έτοιμο σε 24 ώρες από την πληρωμή, αλλιώς επιστροφή χρημάτων",
    "One revision is free": "Μία διόρθωση δωρεάν",
    "A free photo collage with the song": "Δώρο ένα κολάζ φωτογραφιών με το τραγούδι",
    "Your song": "Το τραγούδι σας", "It comes together as you answer": "Παίρνει μορφή με κάθε απάντηση",

    "Who is the song for?": "Για ποιον είναι το τραγούδι;", "Who is it for?": "Για ποιον είναι;", "Pick one and we'll go on.": "Πατήστε ένα και συνεχίζουμε.",
    "Partner": "Το ταίρι μου", "Mom / Dad": "Μαμά / μπαμπάς", "Friend": "Φίλος / φίλη", "Sibling": "Αδελφός / αδελφή", "Grandparent": "Παππούς / γιαγιά",
    "Son / Daughter": "Γιος / κόρη", "Coworker": "Συνάδελφος", "For me": "Για μένα", "Boss": "Αφεντικό", "Godparent": "Νονός / νονά",
    "Teacher": "Δάσκαλος / δασκάλα", "Best man / Maid of honour": "Κουμπάρος / κουμπάρα", "Hunter": "Κυνηγός", "Coach": "Προπονητής", "Someone else": "Κάποιος άλλος",

    "What's their name?": "Ποιο είναι το όνομα;", "What's your name?": "Πώς σας λένε;",
    "A name or a nickname — the way it should sound in the song.": "Όνομα ή παρατσούκλι, όπως θέλετε να τραγουδηθεί.",
    "e.g. Sam, Grandma Rose": "π.χ. Γιάννης, γιαγιά Ελένη",

    "What's the occasion?": "Ποια είναι η περίσταση;",
    "Christmas": "Χριστούγεννα", "Birthday": "Γενέθλια", "Anniversary": "Επέτειος", "Wedding": "Γάμος", "Milestone": "Γενέθλια σταθμός", "Milestone birthday": "Γενέθλια σταθμός",
    "Love": "Ερωτική εξομολόγηση", "Declaration of love": "Ερωτική εξομολόγηση", "New baby": "Γέννηση μωρού", "Just for fun": "Έτσι, για πλάκα", "Just for fun / surprise": "Έτσι, για πλάκα / έκπληξη",
    "New Year": "Πρωτοχρονιά", "Valentine's": "Αγίου Βαλεντίνου", "Valentine's Day": "Αγίου Βαλεντίνου", "Graduation": "Πτυχίο", "Bachelor party": "Μπάτσελορ γαμπρού", "Bachelorette party": "Μπάτσελορ νύφης",
    "Christening": "Βάφτιση", "Retirement": "Σύνταξη", "Engagement": "Αρραβώνας", "Prom / school graduation": "Αποφοίτηση Λυκείου", "18th birthday": "18α γενέθλια",
    "Company event": "Εταιρική γιορτή", "Housewarming": "Νέο σπίτι", "Something else": "Άλλη περίσταση", "More occasions": "Κι άλλες περιστάσεις",

    "What mood?": "Τι διάθεση να έχει;", "How it should feel when they hear it.": "Τι θέλετε να νιώσει όποιος το ακούει;",
    "Upbeat": "Χαρούμενη", "Touching": "Συγκινητική", "Romantic": "Ρομαντική", "Funny": "Αστεία", "Epic": "Επική", "Nostalgic": "Νοσταλγική",

    "Who should sing?": "Ποιος θα τραγουδήσει;", "You can just go on — we'll choose.": "Μπορείτε απλώς να συνεχίσετε και θα διαλέξουμε εμείς.",
    "You choose": "Δεν έχει σημασία", "Male voice": "Ανδρική φωνή", "Female voice": "Γυναικεία φωνή", "Duet": "Ντουέτο",

    "What style of music?": "Τι στιλ μουσικής;", "Up to two styles. Not sure? Leave it to us.": "Έως δύο στιλ. Δεν είστε σίγουροι; Αφήστε το σε εμάς.", "More styles": "Κι άλλα στιλ",

    "Tell us about them": "Πείτε μας για τον άνθρωπο", "Tell us about": "{x}: πείτε μας περισσότερα", "Tell us about yourself": "Πείτε μας για εσάς",
    "Three or four sentences are enough. Write the way you talk.": "Τρεις, τέσσερις προτάσεις φτάνουν. Γράψτε όπως μιλάτε.",
    "How you met": "Πώς γνωριστήκατε", "What they love": "Τι αγαπάει", "A funny moment": "Μια αστεία στιγμή", "Nickname or catchphrase": "Παρατσούκλι ή ατάκα",
    "What you're thankful for": "Για τι λέτε ευχαριστώ", "Be sure to mention": "Να αναφερθεί οπωσδήποτε", "Don't mention": "Να μην αναφερθεί",
    "We met …": "Γνωριστήκαμε", "More than anything they love …": "Πιο πολύ απ’ όλα αγαπάει", "The funniest thing that happened to us was …": "Το πιο αστείο που μας έχει συμβεί:",
    "Everyone knows them for …": "Όλοι ξέρουν την ατάκα:", "I want to say thank you for …": "Θέλω να πω ευχαριστώ για", "Be sure to mention …": "Αναφέρετε οπωσδήποτε:", "Please don't mention …": "Παρακαλώ μην αναφέρετε:",
    "Moments, in-jokes, memories…": "Στιγμές, δικά σας αστεία, αναμνήσεις…",
    "Say it out loud": "Πείτε το με τη φωνή σας", "You talk — your words appear in the box above.": "Εσείς μιλάτε και τα λόγια σας εμφανίζονται στο πεδίο επάνω.", "Delete the recording": "Διαγραφή ηχογράφησης",
    "Record again": "Νέα ηχογράφηση", "Stop recording": "Τέλος ηχογράφησης",
    "Done. Check the text above — you can keep editing it.": "Έτοιμο. Ελέγξτε το κείμενο επάνω, μπορείτε να το αλλάξετε κι άλλο.",
    "The recording is ready (# KB) and travels with your order.": "Η ηχογράφηση είναι έτοιμη (# KB) και θα σταλεί μαζί με την παραγγελία.",
    "Dictation isn't allowed, but we are recording. Or just type it.": "Η υπαγόρευση δεν επιτρέπεται, αλλά η ηχογράφηση συνεχίζεται. Ή απλώς γράψτε το.",
    "Listening… take your time. Tap “Stop recording” when you're done.": "Σας ακούμε, με την ησυχία σας. Όταν τελειώσετε, πατήστε «Τέλος ηχογράφησης».",
    "Recording your voice. For automatic text use Chrome — or type the story.": "Ηχογραφούμε τη φωνή σας. Για αυτόματο κείμενο χρησιμοποιήστε Chrome ή γράψτε την ιστορία.",
    "No access to the microphone. Allow it in your browser or type the story.": "Δεν υπάρχει πρόσβαση στο μικρόφωνο. Επιτρέψτε την στον browser ή γράψτε την ιστορία.",
    "Recording deleted. Record again or type the story.": "Η ηχογράφηση διαγράφηκε. Ηχογραφήστε ξανά ή γράψτε την ιστορία.",

    "Got any photos?": "Έχετε φωτογραφίες;", "Every song comes with a free photo collage. With your photos it becomes personal.": "Κάθε τραγούδι συνοδεύεται από ένα δωρεάν κολάζ. Με τις δικές σας φωτογραφίες γίνεται προσωπικό.",
    "Add photos": "Προσθήκη φωτογραφιών", "Add more": "Προσθέστε κι άλλες", "Up to 30 photos from your phone — of the person or the group. Optional.": "Έως 30 φωτογραφίες από το κινητό, του ανθρώπου ή της παρέας. Προαιρετικά.",
    "Photo": "Φωτογραφία", "Remove photo": "Αφαίρεση φωτογραφίας", "# photo, # KB — they travel with your order.": "# φωτογραφία, # KB, θα σταλεί μαζί με την παραγγελία.", "# photos, # KB — they travel with your order.": "# φωτογραφίες, # KB, θα σταλούν μαζί με την παραγγελία.",
    "JPG or PNG from your phone — we resize them for you.": "JPG ή PNG από το κινητό, τις μικραίνουμε εμείς.", "Up to # photos — we took the first #.": "Έως # φωτογραφίες. Κρατήσαμε τις πρώτες #.",
    "“{f}” won't open or is over # MB — try another one.": "Το αρχείο «{f}» δεν ανοίγει ή ξεπερνά τα # MB. Δοκιμάστε άλλη φωτογραφία.",

    "Where should we send it?": "Πού να το στείλουμε;", "The song arrives in your inbox.": "Το τραγούδι έρχεται με email.",
    "<strong>In your inbox within 24 hours — or your money back.</strong> Not quite right? One revision is free.": "<strong>Στο email σας σε 24 ώρες από την πληρωμή, αλλιώς επιστροφή χρημάτων.</strong> Κάτι δεν σας ταιριάζει; Μία διόρθωση είναι δωρεάν.",
    "One last thing: what should we sing about?": "Και κάτι τελευταίο: τι να λέει το τραγούδι;", "One or two sentences are enough.": "Μία, δύο προτάσεις φτάνουν.",
    "Email": "Email", "Your name (optional)": "Το όνομά σας (προαιρετικά)",
    "Songs turn out best with more detail. Add a sentence or two, or tap again for the sample.": "Τα τραγούδια βγαίνουν πιο όμορφα με περισσότερες λεπτομέρειες. Προσθέστε μία-δύο προτάσεις ή πατήστε ξανά για το απόσπασμα.",
    "Write at least one sentence about them. If you'd rather send it later, tap the payment button again.": "Γράψτε τουλάχιστον μία πρόταση για τον άνθρωπο. Αν προτιμάτε να τη στείλετε αργότερα, πατήστε ξανά το κουμπί πληρωμής.",
    "Enter a valid email — that's where the song arrives.": "Ελέγξτε το email: εκεί θα έρθει το τραγούδι.",
    "Please tick the box to agree to the Terms — we can't start without it.": "Σημειώστε ότι συμφωνείτε με τους όρους για να συνεχίσετε στην πληρωμή.",
    "We write the lyrics ourselves, from your story. The music and the voice are generated from them with music software.": "Τη μουσική και τη φωνή τις δημιουργεί τεχνητή νοημοσύνη, και μας βοηθά και στους στίχους. Η βάση είναι η δική σας ιστορία.",
    'Pesenta.bg — BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), company no. 207427793, Veliko Tarnovo, Bulgaria · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · <a href="tel:+359899456326">+359 899 456 326</a> · <a href="/en/privacy.html#cookies">Cookies</a>':
      'Pesenta.bg – BAUFIZIK EOOD („БАУФИЗИК“ ЕООД), αρ. μητρώου 207427793, Βελίκο Τάρνοβο, Βουλγαρία · ' + MAIL + ' · <a href="/en/privacy.html#cookies">Cookies</a>',
    "For": "Για", "Occasion": "Περίσταση", "Sound": "Ήχος", "style of our choice": "στιλ της επιλογής μας", "other": "άλλη",
    "Custom song": "Τραγούδι κατά παραγγελία", "Total": "Σύνολο", "Paid when you order — receipt by email right away": "Πληρωμή με την παραγγελία, το παραστατικό έρχεται αμέσως με email",

    "Next": "Συνέχεια", "Next →": "Συνέχεια →", "Skip": "Παράλειψη", "Pay": "Πληρωμή {x}", "Continue to payment": "Στην πληρωμή", "Not sure yet? Hear a free sample first": "Θέλω πρώτα ένα δωρεάν απόσπασμα",
    "<b>€19.90</b> · ready within 24 hours or your money back": "<b>19,90 €</b> · σε 24 ώρες από την πληρωμή ή επιστροφή χρημάτων",
    "Secure payment by Stripe. We never see your card details.": "Ασφαλής πληρωμή μέσω Stripe. Δεν βλέπουμε ποτέ τα στοιχεία της κάρτας σας.",
    "Sending…": "Στέλνουμε…", "Uploading photos…": "Ανεβάζουμε τις φωτογραφίες…", "Uploading your recording…": "Ανεβάζουμε την ηχογράφηση…",
    "We couldn't send your request. Please try again in a moment, or email sales@pesenta.bg.": "Δεν καταφέραμε να στείλουμε το αίτημα. Δοκιμάστε ξανά σε λίγο ή γράψτε μας στο sales@pesenta.bg.",
    "We can't reach the order server. Your answers are saved on this device — try again in a minute.": "Ο διακομιστής δεν απαντά αυτή τη στιγμή. Οι απαντήσεις σας έχουν αποθηκευτεί σε αυτή τη συσκευή, δοκιμάστε ξανά σε ένα λεπτό.",
    "Or send the order from your email app →": "Ή στείλτε την παραγγελία από την εφαρμογή email →", "Download your recording to send it yourself →": "Κατεβάστε την ηχογράφηση για να τη στείλετε εσείς →",

    "Your request is in": "Λάβαμε την ιστορία σας",
    'We\'ll make your song and email the chorus, up to 30 seconds, to <strong id="otkas-email"></strong>. If you can\'t find it, check your spam folder.': 'Φτιάχνουμε το τραγούδι σας και στέλνουμε το ρεφρέν, έως 30 δευτερόλεπτα, στο <strong id="otkas-email"></strong>. Αν δεν το βρείτε, κοιτάξτε και στα ανεπιθύμητα.',
    "Don't want to wait? Pay now and the full song is yours within 24 hours.": "Δεν θέλετε να περιμένετε; Πληρώστε τώρα και ολόκληρο το τραγούδι θα είναι κοντά σας σε 24 ώρες.",
    '<a class="btn btn-primary" id="otkas-kasa" href="./">Pay now · €19.90</a>': '<a class="btn btn-primary" id="otkas-kasa" href="./">Στην πληρωμή · 19,90 €</a>',
    'The free sample is the chorus of your own song, one per email address. Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Το δωρεάν απόσπασμα είναι το ρεφρέν του δικού σας τραγουδιού, ένα ανά διεύθυνση email. Ερωτήσεις; Γράψτε μας στο " + MAIL + ".",
    "We've got your story": "Λάβαμε την ιστορία σας",
    'Your story reached us. Card payment isn\'t available right now — we\'ll email you a payment link shortly. The song is ready within 24 hours after payment.<span id="success-eta" hidden></span>': 'Η ιστορία σας έφτασε. Η πληρωμή δεν είναι διαθέσιμη αυτή τη στιγμή, θα σας στείλουμε σύντομα με email έναν σύνδεσμο πληρωμής. Το τραγούδι είναι έτοιμο σε 24 ώρες από την πληρωμή.<span id="success-eta" hidden></span>',
    'Questions? Email <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.': "Ερωτήσεις; Γράψτε μας στο " + MAIL + ".",
    '<a class="btn btn-ghost" href="./">← Back to the home page</a>': '<a class="btn btn-ghost" href="./">← Αρχική σελίδα</a>',
    "My orders": "Οι παραγγελίες μου", "Received": "Ελήφθη", "Done": "Έτοιμο", "Close": "Κλείσιμο",
    "A song for": "Τραγούδι: {x}", "A song for you": "Ένα τραγούδι για εσάς"
  }
};
