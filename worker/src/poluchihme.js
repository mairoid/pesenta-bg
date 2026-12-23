/* „Получихме историята“ (23.12.2026, идея на Мирослав): писмо веднага след „Искам безплатен откъс“.
   Човекът вижда какво е написал и отговаря с още подробности; грешният адрес се хваща, преди да
   сме направили песен. Без цена и без бутон „Плати“: продава писмото с откъса.
   Включва се със самата таблица poluchihme (worker/migracii/2026-12-23-poluchihme.sql).
   Без нея не се праща нищо. Изключване: DROP TABLE poluchihme.
   Адресът и текстът идват от публичен /brief, затова: по едно на поръчка, до два на адрес за DNI
   дни и вторият път само с нов разказ (както автоматът: vtoriOtkas в tools/demo.mjs; иначе писмото би
   обещало откъс, който няма да дойде), до NA_DEN на ден; връзките се махат, текстът се къси. */
import { ezikOtVid, imaPrevod, tekstove } from "./ezici.js";
import { podatelMarka } from "./marka.js";
import { toploPismo, toploAbzac as A, tekstOt } from "./pismo-toplo.js";
import { esc } from "./vaucher.js";
import { izvestiGreshenAdres } from "./telegram.js";

const DNI = 30, NA_ADRES = 2, NA_DEN = 80, ETIKET = "poluchihme";
const IMEIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* [тема, заглавие, увод, въпрос, как да отговори, защо идва] */
export const TEKST = {
  bg: ["Получихме историята ти ♪", "Получихме историята ти", "Правим припева и ще ти го пратим на този имейл. Ето какво ни каза:", "Какво да не пропуснем в песента?", "Отговори на това писмо с едно изречение: случка, навик или вътрешна шега.", "Пишем ти, защото на pesenta.bg поискаха безплатен откъс за този адрес. Ако не си ти, не е нужно да правиш нищо."],
  en: ["We’ve got your story ♪", "We’ve got your story", "We’re making the chorus and will send it to this address. Here’s what you told us:", "What shouldn’t we leave out?", "Just reply with one sentence: a story, a habit or an inside joke.", "You’re getting this because someone asked for a free sample at pesenta.bg with this address. If it wasn’t you, there’s nothing you need to do."],
  ru: ["Мы получили вашу историю ♪", "Мы получили вашу историю", "Делаем припев и пришлём его на этот адрес. Вот что вы нам рассказали:", "Что обязательно должно быть в песне?", "Ответьте на это письмо одним предложением: случай, привычка или шутка для своих.", "Вы получили это письмо, потому что на pesenta.bg для этого адреса запросили бесплатный отрывок. Если это были не вы, ничего делать не нужно."],
  el: ["Λάβαμε την ιστορία σας ♪", "Λάβαμε την ιστορία σας", "Φτιάχνουμε το ρεφρέν και θα το στείλουμε σε αυτή τη διεύθυνση. Να τι μας είπατε:", "Τι δεν πρέπει να λείπει από το τραγούδι;", "Απαντήστε σε αυτό το email με μία πρόταση: ένα περιστατικό, μια συνήθεια ή ένα δικό σας αστείο.", "Λάβατε αυτό το email επειδή ζητήθηκε δωρεάν απόσπασμα στο pesenta.bg με αυτή τη διεύθυνση. Αν δεν ήσασταν εσείς, δεν χρειάζεται να κάνετε τίποτα."],
  de: ["Ihre Geschichte ist bei uns ♪", "Ihre Geschichte ist bei uns", "Wir machen den Refrain und schicken ihn an diese Adresse. Das haben Sie uns erzählt:", "Was darf im Lied nicht fehlen?", "Antworten Sie einfach mit einem Satz: ein Erlebnis, eine Gewohnheit oder ein Insiderwitz.", "Sie erhalten diese E-Mail, weil auf pesenta.bg mit dieser Adresse eine kostenlose Hörprobe angefordert wurde. Waren Sie das nicht, müssen Sie nichts tun."],
  lt: ["Gavome Jūsų istoriją ♪", "Gavome Jūsų istoriją", "Kuriame priedainį ir atsiųsime jį šiuo adresu. Štai ką mums papasakojote:", "Ko dainoje negalima praleisti?", "Atsakykite į šį laišką vienu sakiniu: nutikimas, įprotis ar tik jums suprantamas juokelis.", "Gavote šį laišką, nes svetainėje pesenta.bg šiuo adresu paprašyta nemokamos ištraukos. Jei tai buvote ne Jūs, nieko daryti nereikia."],
  et: ["Saime teie loo kätte ♪", "Saime teie loo kätte", "Teeme refrääni valmis ja saadame selle siia aadressile. Seda te meile rääkisite:", "Mis ei tohi laulust puududa?", "Vastake sellele kirjale ühe lausega: mõni juhtum, harjumus või omavaheline nali.", "Saite selle kirja, sest lehel pesenta.bg küsiti selle aadressiga tasuta katkendit. Kui see polnud teie, ei pea te midagi tegema."],
  lv: ["Esam saņēmuši Jūsu stāstu ♪", "Esam saņēmuši Jūsu stāstu", "Veidojam piedziedājumu un atsūtīsim to uz šo adresi. Lūk, ko Jūs mums pastāstījāt:", "Kas dziesmā noteikti jāpiemin?", "Atbildiet uz šo vēstuli ar vienu teikumu: notikums, ieradums vai joks, ko saprotat tikai jūs.", "Saņēmāt šo vēstuli, jo vietnē pesenta.bg ar šo adresi pieprasīts bezmaksas fragments. Ja tas nebijāt Jūs, nekas nav jādara."],
  sk: ["Váš príbeh je u nás ♪", "Váš príbeh je u nás", "Pripravujeme refrén a pošleme ho na túto adresu. Toto ste nám povedali:", "Čo v piesni nesmie chýbať?", "Odpovedzte na tento e-mail jednou vetou: príhoda, zvyk alebo váš vtip.", "Tento e-mail ste dostali, lebo na pesenta.bg niekto s touto adresou požiadal o bezplatnú ukážku. Ak ste to neboli vy, nemusíte robiť nič."],
  hr: ["Primili smo Vašu priču ♪", "Primili smo Vašu priču", "Radimo refren i poslat ćemo ga na ovu adresu. Evo što ste nam rekli:", "Što u pjesmi ne smijemo izostaviti?", "Odgovorite na ovaj e-mail jednom rečenicom: zgoda, navika ili interna šala.", "Ovu ste poruku dobili jer je na pesenta.bg s ovom adresom zatražen besplatan isječak. Ako to niste bili Vi, ne trebate ništa učiniti."],
  ro: ["Am primit povestea dumneavoastră ♪", "Am primit povestea dumneavoastră", "Lucrăm la refren și îl trimitem la această adresă. Iată ce ne-ați spus:", "Ce nu trebuie să lipsească din cântec?", "Răspundeți la acest e-mail cu o singură propoziție: o întâmplare, un obicei sau o glumă de-a voastră.", "Primiți acest e-mail pentru că pe pesenta.bg s-a cerut un fragment gratuit cu această adresă. Dacă nu ați fost dumneavoastră, nu trebuie să faceți nimic."],
  hu: ["Megkaptuk a történetét ♪", "Megkaptuk a történetét", "Készítjük a refrént, és erre a címre küldjük. Ezt mesélte nekünk:", "Mi ne maradjon ki a dalból?", "Válaszoljon erre az e-mailre egyetlen mondattal: egy történet, egy szokás vagy egy közös vicc.", "Azért kapta ezt a levelet, mert a pesenta.bg oldalon ezzel a címmel ingyenes részletet kértek. Ha nem Ön volt, nincs teendője."],
  pl: ["Mamy Państwa historię ♪", "Mamy Państwa historię", "Przygotowujemy refren i wyślemy go na ten adres. Oto, co nam Państwo napisali:", "Czego nie może zabraknąć w piosence?", "Wystarczy odpowiedzieć na tę wiadomość jednym zdaniem: zdarzenie, zwyczaj albo wspólny żart.", "Ta wiadomość przyszła, bo na pesenta.bg ktoś podał ten adres i poprosił o bezpłatny fragment. Jeśli to pomyłka, nie trzeba nic robić."],
  cs: ["Váš příběh je u nás ♪", "Váš příběh je u nás", "Připravujeme refrén a pošleme ho na tuto adresu. Tohle jste nám řekli:", "Co v písničce nesmí chybět?", "Odpovězte na tento e-mail jednou větou: příhoda, zvyk nebo váš vtípek.", "Tento e-mail jste dostali, protože na pesenta.bg někdo s touto adresou požádal o ukázku zdarma. Pokud jste to nebyli vy, nemusíte dělat nic."],
  sl: ["Prejeli smo Vašo zgodbo ♪", "Prejeli smo Vašo zgodbo", "Pripravljamo refren in ga bomo poslali na ta naslov. To ste nam povedali:", "Česa v pesmi ne smemo izpustiti?", "Odgovorite na to e-pošto z enim stavkom: dogodek, navada ali interna šala.", "To sporočilo ste prejeli, ker je bil na pesenta.bg s tem naslovom naročen brezplačen odlomek. Če to niste bili Vi, Vam ni treba storiti ničesar."],
  fi: ["Saimme tarinanne ♪", "Saimme tarinanne", "Teemme kertosäkeen ja lähetämme sen tähän osoitteeseen. Tämän kerroitte meille:", "Mitä laulusta ei saa puuttua?", "Vastatkaa tähän viestiin yhdellä lauseella: tapahtuma, tapa tai yhteinen vitsi.", "Saitte tämän viestin, koska sivustolla pesenta.bg pyydettiin ilmaista näytettä tällä osoitteella. Jos se ette ollut te, teidän ei tarvitse tehdä mitään."],
  pt: ["Recebemos a sua história ♪", "Recebemos a sua história", "Estamos a fazer o refrão e vamos enviá-lo para este endereço. Eis o que nos contou:", "O que não pode faltar na canção?", "Responda a este e-mail com uma só frase: um episódio, um hábito ou uma piada vossa.", "Recebeu este e-mail porque em pesenta.bg foi pedida uma amostra grátis com este endereço. Se não foi o seu caso, não precisa de fazer nada."],
  "pt-br": ["Recebemos a sua história ♪", "Recebemos a sua história", "Estamos fazendo o refrão e vamos enviar para este endereço. Foi isto que você nos contou:", "O que não pode faltar na música?", "Responda a este e-mail com uma frase só: um caso, uma mania ou uma piada interna.", "Você recebeu este e-mail porque alguém pediu um trecho grátis em pesenta.bg com este endereço. Se não foi você, não precisa fazer nada."],
  it: ["Abbiamo ricevuto la sua storia ♪", "Abbiamo ricevuto la sua storia", "Stiamo preparando il ritornello e lo invieremo a questo indirizzo. Ecco cosa ci ha raccontato:", "Che cosa non può mancare nella canzone?", "Risponda a questa e-mail con una sola frase: un episodio, un’abitudine o una battuta vostra.", "Riceve questa e-mail perché su pesenta.bg è stata richiesta un’anteprima gratuita con questo indirizzo. Se non è stato lei, non deve fare nulla."],
  es: ["Hemos recibido su historia ♪", "Hemos recibido su historia", "Estamos haciendo el estribillo y lo enviaremos a esta dirección. Esto es lo que nos contó:", "¿Qué no puede faltar en la canción?", "Responda a este correo con una sola frase: una anécdota, una costumbre o una broma suya.", "Recibe este correo porque en pesenta.bg se pidió un fragmento gratis con esta dirección. Si no fue usted, no tiene que hacer nada."],
  fr: ["Nous avons reçu votre histoire ♪", "Nous avons reçu votre histoire", "Nous préparons le refrain et l’enverrons à cette adresse. Voici ce que vous nous avez raconté :", "Que ne faut-il surtout pas oublier dans la chanson ?", "Répondez à cet e-mail en une phrase : une anecdote, une habitude ou une plaisanterie entre vous.", "Vous recevez cet e-mail parce qu’un extrait gratuit a été demandé sur pesenta.bg avec cette adresse. Si ce n’était pas vous, vous n’avez rien à faire."],
  nl: ["We hebben uw verhaal ontvangen ♪", "We hebben uw verhaal ontvangen", "We maken het refrein en sturen het naar dit adres. Dit heeft u ons verteld:", "Wat mag in het liedje niet ontbreken?", "Beantwoord deze e-mail met één zin: een voorval, een gewoonte of een grapje van jullie samen.", "U krijgt deze e-mail omdat op pesenta.bg met dit adres een gratis fragment is aangevraagd. Was u dat niet, dan hoeft u niets te doen."],
  sv: ["Vi har fått din berättelse ♪", "Vi har fått din berättelse", "Vi gör refrängen och skickar den till den här adressen. Det här berättade du:", "Vad får inte saknas i låten?", "Svara på mejlet med en enda mening: ett minne, en vana eller ett internt skämt.", "Du får det här mejlet för att någon bad om ett gratis smakprov på pesenta.bg med den här adressen. Om det inte var du behöver du inte göra något."],
  da: ["Vi har fået din historie ♪", "Vi har fået din historie", "Vi laver omkvædet og sender det til denne adresse. Det her fortalte du os:", "Hvad må ikke mangle i sangen?", "Svar på denne mail med en enkelt sætning: en oplevelse, en vane eller en intern joke.", "Du får denne mail, fordi der på pesenta.bg er bedt om en gratis smagsprøve med denne adresse. Var det ikke dig, skal du ikke gøre noget."],
  tr: ["Hikâyenizi aldık ♪", "Hikâyenizi aldık", "Nakaratı hazırlıyoruz ve bu adrese göndereceğiz. Bize anlattıklarınız:", "Şarkıda neyi atlamayalım?", "Bu e-postayı tek cümleyle yanıtlayın: bir anı, bir alışkanlık ya da aranızdaki bir şaka.", "Bu e-postayı, pesenta.bg sitesinde bu adresle ücretsiz bir bölüm istendiği için aldınız. Siz değilseniz bir şey yapmanıza gerek yok."],
  uk: ["Ми отримали вашу історію ♪", "Ми отримали вашу історію", "Робимо приспів і надішлемо його на цю адресу. Ось що ви нам розповіли:", "Що обов’язково має бути в пісні?", "Дайте відповідь на цей лист одним реченням: випадок, звичка або ваш жарт.", "Ви отримали цей лист, бо на pesenta.bg для цієї адреси попросили безкоштовний уривок. Якщо це були не ви, нічого робити не треба."],
  ar: ["وصلتنا قصتكم ♪", "وصلتنا قصتكم", "نُعدّ اللازمة الآن وسنرسلها إلى هذا العنوان. هذا ما أخبرتمونا به:", "ما الذي يجب ألا نغفله في الأغنية؟", "ردّوا على هذه الرسالة بجملة واحدة: موقف أو عادة أو نكتة بينكم.", "وصلتكم هذه الرسالة لأن أحدهم طلب مقطعًا مجانيًا على pesenta.bg بهذا العنوان. إن لم تكونوا أنتم فلا داعي لفعل أي شيء."],
  zh: ["我們收到您的故事了 ♪", "我們收到您的故事了", "我們正在製作副歌，完成後會寄到這個信箱。您告訴我們的內容：", "歌裡一定不能少了什麼？", "直接回覆這封信，寫一句話就好：一件往事、一個習慣，或你們之間的玩笑。", "您收到這封信，是因為有人在 pesenta.bg 用這個信箱索取免費試聽。如果不是您本人，不需要做任何事。"]
};

/* Каквото е писал човек, се показва като негов текст: без връзки, на един ред, скъсено на дума. */
export function chist(t, max) {
  const s = String(t || "").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]+/g, " ")
    .replace(/(?:https?:\/\/|www\.)\S+/gi, " ").replace(/\S+@\S+/g, " ").replace(/[\p{L}\d-]+(?:\.[\p{L}\d-]+)*\.\p{L}{2,}(?:\/\S*)?/gu, (m) => /^(?:https?|www)|\/|\.(?:com|net|org|info|biz|xyz|top|site|online|shop|club|link|click|ru|cn|bg|io|me|co|app|dev|eu|de|uk|us|cc|tk|ly|gg)$/i.test(m) ? " " : m)
    .replace(/\s+/g, " ").trim();
  const zn = Array.from(s);
  if (zn.length <= max) return s;
  const r = zn.slice(0, max).join(""), i = r.lastIndexOf(" ");
  return (i > max * 0.6 ? r.slice(0, i) : r).replace(/[\s,.;:–—-]+$/, "") + "…";
}

export function poluchihmePismo({ ezik, ime, zaKogo, izbor, razkaz }) {
  const e = TEKST[ezik] ? ezik : "bg", T = TEKST[e], L = imaPrevod(e) ? tekstove(e) : null;
  const F = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif;", SERIF = "font-family:Georgia,'Times New Roman',serif;";
  const za = chist(zaKogo, 60), iz = chist(izbor, 90), ra = chist(razkaz, 220);
  const red = (t, st) => t ? '<p dir="auto" style="margin:0 0 6px 0;' + st + '">' + esc(t) + "</p>" : "";
  const karta = za || iz || ra ? '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 24px 0;"><tr>' +
    '<td bgcolor="#1A1830" style="background-color:#1A1830;border:1px solid #4A3F2A;border-radius:18px;padding:18px 18px 12px 18px;">' +
    red(za, SERIF + "font-size:20px;line-height:1.3;color:#F4F2FF;") + red(iz, F + "font-size:14px;line-height:1.5;color:#E8C27A;") +
    red(ra, F + "font-size:16px;line-height:1.6;color:#C9C5E2;") + "</td></tr></table>" : "";
  const pozdrav = L ? L.zdravey(esc(ime || "")) : e === "en" ? "Hi" + (ime ? " " + esc(ime) : "") + "!" : "Здравей" + (ime ? ", " + esc(ime) : "") + "!";
  const subject = za && e === "bg" ? "Получихме историята за " + za + " ♪" : za && e === "en" ? "We’ve got your story about " + za + " ♪" : T[0];
  return { subject, html: toploPismo({
    lang: e, subject, nadzaglavie: L ? L.podzaglavie : e === "en" ? "A song made for you" : "Песен по поръчка", zaglavie: T[1], predi: T[4],
    redove: [
      A(pozdrav + " " + (karta ? T[2] : T[2].replace(/([.!。])[^.!。]*$/, "$1"))), karta,
      A('<strong style="color:#F4F2FF;">' + T[3] + "</strong><br>" + T[4])
    ], zashto: T[5]
  }) };
}

const ednakav = (x) => String(x || "").replace(/\s+/g, " ").trim().toLowerCase();
const nyamaTablitsa = (e) => /no such table/i.test(String(e && e.message || e));

/* Вика се от handleBrief, след като брифът е записан. pom е SLED_DEMO_POM от index.js. */
export async function pratiPoluchihme(env, telo, pom, sega = new Date()) {
  const vid = String(telo && telo.vid || ""), orderNo = String(telo && telo.order_no || "");
  if (!/· иска откъс/.test(vid) || !env.BREVO_API_KEY || !env.MAIL_SENDER) return { prateno: false };
  const email = String(telo.email || "").trim().toLowerCase(), db = env.DB, t = sega.toISOString();
  if (!IMEIL_RE.test(email) || pom.VATRESHNI.test(email) || await pom.bezPisma(db, email)) return { prateno: false };
  const ot = new Date(sega - DNI * 864e5).toISOString();
  try {
    const n = await db.prepare("SELECT COUNT(*) AS d FROM poluchihme WHERE created_at >= ?").bind(t.slice(0, 10)).first();
    if (n.d >= NA_DEN) return { prateno: false };
    const drugi = ((await db.prepare("SELECT b.razkaz FROM (SELECT order_no FROM poluchihme WHERE email = ? AND created_at >= ? UNION " +
      "SELECT order_no FROM demota WHERE lower(email) = ? AND created_at >= ? AND status NOT IN ('propusnato','platena')) x " +
      "LEFT JOIN briefs b ON b.order_no = x.order_no WHERE x.order_no <> ?").bind(email, ot, email, ot, orderNo).all()).results || []).map((x) => ednakav(x.razkaz));
    const nov = ednakav(telo.razkaz);
    if (drugi.length && (drugi.length >= NA_ADRES || !nov || drugi.includes(nov))) return { prateno: false };
    /* Първият адрес се е върнал, а човекът прати поправен: започваме наново, и откъсът пак е разрешен. */
    const popr = await db.prepare("DELETE FROM poluchihme WHERE order_no = ? AND varnat_at IS NOT NULL AND email <> ?").bind(orderNo, email).run();
    if (popr.meta && popr.meta.changes > 0) await db.prepare("DELETE FROM demota WHERE order_no = ? AND status = 'propusnato' AND greshka LIKE 'грешен имейл%'").bind(orderNo).run();
    /* Редът първо: второ натискане или повторен опит не праща второ писмо. */
    const z = await db.prepare("INSERT OR IGNORE INTO poluchihme (order_no, created_at, email, ok, error) VALUES (?,?,?,0,'праща се')").bind(orderNo, t, email).run();
    if (!(z.meta && z.meta.changes > 0)) return { prateno: false };
  } catch (e) { if (nyamaTablitsa(e)) return { prateno: false, zashto: "изключено" }; throw e; }
  const ezik = ezikOtVid(vid);
  const m = poluchihmePismo({ ezik, ime: pom.napomnyaneIme(telo), zaKogo: telo.recipient, izbor: telo.izbor, razkaz: telo.razkaz });
  const r = await pom.brevo(env, {
    sender: { name: ezik === "bg" ? (env.MAIL_SENDER_NAME || "Песента") : podatelMarka(ezik), email: env.MAIL_SENDER }, replyTo: { email: env.MAIL_SENDER },
    to: [{ email }], subject: m.subject, htmlContent: m.html, textContent: tekstOt(m.html), tags: [ETIKET]
  });
  await db.prepare("UPDATE poluchihme SET ok = ?, error = ? WHERE order_no = ?").bind(r.ok ? 1 : 0, r.ok ? null : String(r.error).slice(0, 300), orderNo).run();
  return { prateno: r.ok };
}

/* На всеки час: пита Brevo кои от тези писма са се върнали. Грешен адрес → бележка в Telegram и
   без автоматичен откъс (ред propusnato в demota), за да не харчим кредити за песен без получател. */
export async function varnatiCron(env, sega = new Date()) {
  const db = env.DB; let redove;
  if (!env.BREVO_API_KEY) return { varnati: 0 };
  const ot = new Date(sega - 48 * 36e5).toISOString();
  try {
    redove = (await db.prepare("SELECT order_no, email FROM poluchihme WHERE ok = 1 AND varnat_at IS NULL AND created_at >= ?").bind(ot).all()).results || [];
  } catch (e) { if (nyamaTablitsa(e)) return { varnati: 0, zashto: "изключено" }; throw e; }
  if (!redove.length) return { varnati: 0 };
  const losh = new Set();
  for (const event of ["hardBounces", "invalid"]) {
    const res = await fetch("https://api.brevo.com/v3/smtp/statistics/events?limit=500&event=" + event + "&tags=" + ETIKET +
      "&startDate=" + ot.slice(0, 10) + "&endDate=" + sega.toISOString().slice(0, 10), { headers: { "api-key": env.BREVO_API_KEY, accept: "application/json" } });
    if (!res.ok) { console.log("poluchihme: Brevo events HTTP " + res.status); continue; }
    for (const s of (await res.json()).events || []) losh.add(String(s.email || "").toLowerCase());
  }
  let varnati = 0;
  for (const r of redove.filter((x) => losh.has(x.email))) {
    const t = sega.toISOString();
    const z = await db.prepare("UPDATE poluchihme SET varnat_at = ? WHERE order_no = ? AND varnat_at IS NULL").bind(t, r.order_no).run();
    if (!(z.meta && z.meta.changes > 0)) continue;
    try {
      await db.prepare("INSERT OR IGNORE INTO demota (order_no, status, email, greshka, created_at, updated_at) VALUES (?,'propusnato',?,'грешен имейл: писмото „Получихме“ се върна',?,?)")
        .bind(r.order_no, r.email, t, t).run();
    } catch (e) { /* база без demota */ }
    await izvestiGreshenAdres(env, r.order_no, r.email);
    varnati++;
  }
  return { varnati };
}
