/* Одобрение на песента през Telegram (28.11.2026)
   ─────────────────────────────────────────────────────────────────────
   Задачата на компютъра на Мирослав пише текста, генерира двете версии в
   Suno и праща съобщение в бота @pesenta_odobrenie_bot с бутони. Натискането
   идва тук (webhook) и се записва в таблица odobrenia в D1.

   Бутоните (callback_data, до 64 байта):
     v1:PSN-…  v2:PSN-…   — избрана версия        chaka_izbor → izbrana
     nanovo:PSN-…          — генерирай наново      chaka_izbor → nanovo
     otkaz:PSN-…           — ръчна обработка       chaka_izbor | chaka_izprashtane → otkaz
     izprati:PSN-…         — прати писмото         chaka_izprashtane → prashta → izpratena | greshka
     spri:PSN-…            — не пращай засега      chaka_izprashtane → spryana
     vok:PSN-…:N           — одобрявам видео N     chaka_video → video_ok (10.12.2026)
     vdr:PSN-…:N           — видеото иска поправка  пита какво; отговорът е обикновена бележка

   Връчването (етап 3):
     1. Задачата на компютъра сваля избраната версия, прави страницата и писмото
        и качва в R2 (PESNI): PSN-…/pismo.json и PSN-…/<име>.mp3.
     2. POST /odobrenie/gotova {order_no} с Bearer ODOBRENIE_KEY → Worker-ът
        проверява и праща в Telegram второто съобщение: преглед на писмото,
        страницата и бутоните „Изпрати“ / „Спри“. izbrana → chaka_izprashtane
     3. „Изпрати“ → Brevo от sales@, MP3-то по подписан адрес (/pesen-fail/…),
        скрито копие до NOTIFY_EMAILS; после sales.delivered_at и page_url.
   Получателят ТРЯБВА да е customer_email на поръчката в sales. Пробна поръчка
   (PSN-991231-…, няма я в sales) може да отиде само до адрес от NOTIFY_EMAILS.
   pismo.json: { to, toName, subject, html, text?, page_url, mp3: [{ key, name }] }

   Защита: Telegram праща тайната от setWebhook в заглавката
   X-Telegram-Bot-Api-Secret-Token; приема се само натискане от чата на
   Мирослав (TELEGRAM_CHAT_ID). Тайни: TELEGRAM_TOKEN, TELEGRAM_WEBHOOK_SECRET,
   TELEGRAM_CHAT_ID — с `wrangler secret put`, никога в кода (репото е публично).
   Отговорът към Telegram е винаги 200 след проверката на подписа, за да не
   ретрайва едно и също натискане.
   ───────────────────────────────────────────────────────────────────── */
import { tekstOt } from "./pismo-toplo.js";
import { imaPrevod, tekstove, podatelNa } from "./ezici.js";

const DATA_RE = /^(v1|v2|nanovo|otkaz|izprati|spri|dprati|dprati20|dprati0|dspri|dpak|dnovo|dnast):(PSN-[0-9]{6}-[0-9]{4})$/;
const VIDEO_RE = /^(vok|vdr):(PSN-[0-9]{6}-[0-9]{4}):([0-9]{1,2})$/;

const IMENA = {
  chaka_izbor: "чака избор на версия",
  izbrana: "избрана версия, чака подготовка",
  nanovo: "чака ново генериране",
  chaka_izprashtane: "чака „Изпрати“",
  prashta: "праща се в момента",
  izpratena: "пратена на клиента",
  spryana: "спряна преди пращане",
  otkaz: "за ръчна обработка",
  rachna: "за ръчна обработка",
  greshka: "грешка",
  generira: "генерира се в момента",
  zaseknata: "спряна от автомата",
  video_render: "видеото чака рендер на лаптопа",
  chaka_video: "чака преглед на видеото",
  video_ok: "видеото е одобрено, чака страницата и писмото"
};

/* Преходите — чиста логика върху D1, без Telegram. Връща
   { ok, kratko, belezhka } — kratko за изскачащия надпис, belezhka за отговор в чата. */
export async function prilozhi(db, deystvie, orderNo, nowIso) {
  let sql, args, ot, kratko, belezhka;
  if (deystvie === "v1" || deystvie === "v2") {
    const n = deystvie === "v1" ? 1 : 2;
    ot = ["chaka_izbor"];
    sql = "UPDATE odobrenia SET status='izbrana', izbrana=?, izbrano_at=?, updated_at=? WHERE order_no=? AND status='chaka_izbor'";
    args = [n, nowIso, nowIso, orderNo];
    kratko = "Избрана версия " + n;
    belezhka = "✓ " + orderNo + ": избрана версия " + n + ". Свалям я и подготвям страницата и писмото при следващото пускане.";
  } else if (deystvie === "nanovo") {
    ot = ["chaka_izbor"];
    sql = "UPDATE odobrenia SET status='nanovo', updated_at=? WHERE order_no=? AND status='chaka_izbor'";
    args = [nowIso, orderNo];
    kratko = "Ще генерирам наново";
    belezhka = "↻ " + orderNo + ": ще генерирам наново при следващото пускане (нови кредити в Suno).";
  } else if (deystvie === "otkaz") {
    ot = ["chaka_izbor", "chaka_izprashtane"];
    sql = "UPDATE odobrenia SET status='otkaz', updated_at=? WHERE order_no=? AND status IN ('chaka_izbor','chaka_izprashtane')";
    args = [nowIso, orderNo];
    kratko = "Оставена за ръчна обработка";
    belezhka = "✕ " + orderNo + ": автоматиката спира, поръчката остава за ръчна обработка.";
  } else if (deystvie === "spri") {
    ot = ["chaka_izprashtane"];
    sql = "UPDATE odobrenia SET status='spryana', updated_at=? WHERE order_no=? AND status='chaka_izprashtane'";
    args = [nowIso, orderNo];
    kratko = "Спряна, нищо не е пратено";
    belezhka = "⏸ " + orderNo + ": нищо не е пратено на клиента.";
  } else {
    return { ok: false, kratko: "Непознат бутон" };
  }

  const r = await db.prepare(sql).bind(...args).run();
  if (r.meta && r.meta.changes > 0) return { ok: true, kratko, belezhka };

  const red = await db.prepare("SELECT status FROM odobrenia WHERE order_no=?").bind(orderNo).first();
  if (!red) return { ok: false, kratko: "Няма такава поръчка в одобренията" };
  return { ok: false, kratko: "Вече е: " + (IMENA[red.status] || red.status) };
}

/* Бутоните под видеото. Номерът на версията пази от натискане под старо видео. */
export async function odobriVideo(db, orderNo, versia, nowIso) {
  const r = await db.prepare(
    "UPDATE odobrenia SET status='video_ok', updated_at=? WHERE order_no=? AND status='chaka_video' AND video_versia=? " +
    "AND NOT (belezhka_at IS NOT NULL AND belezhka_at > COALESCE(belezhka_vidyana_at, ''))"
  ).bind(nowIso, orderNo, versia).run();
  if (r.meta && r.meta.changes > 0) {
    return { ok: true, kratko: "Видеото е одобрено", belezhka: "✓ " + orderNo + ": видеото е одобрено. Слагам го в страницата и правя писмото; после идва бутонът „Изпрати“." };
  }
  const red = await db.prepare("SELECT status, video_versia, belezhka_at, belezhka_vidyana_at FROM odobrenia WHERE order_no=?").bind(orderNo).first();
  if (!red) return { ok: false, kratko: "Няма такава поръчка в одобренията" };
  if (red.status !== "chaka_video") return { ok: false, kratko: "Вече е: " + (IMENA[red.status] || red.status) };
  if (red.video_versia !== versia) return { ok: false, kratko: "Това е старо видео — има по-ново" };
  return { ok: false, kratko: "Има бележка, която още не е изпълнена — идва ново видео" };
}

async function poiskayDorabotka(env, orderNo, versia, chatId, msgId) {
  const red = await env.DB.prepare("SELECT status, video_versia FROM odobrenia WHERE order_no=?").bind(orderNo).first();
  if (!red) return "Няма такава поръчка в одобренията";
  if (red.status !== "chaka_video") return "Вече е: " + (IMENA[red.status] || red.status);
  if (red.video_versia !== versia) return "Това е старо видео — има по-ново";
  await tg(env, "sendMessage", {
    chat_id: chatId,
    text: "✎ " + orderNo + ": какво да сменя във видеото? Отговори с текст или гласово.\n" +
      "Например: „смени сцена 3“, „махни снимка 2“, „надписът в края да е …“, „нови рисунки за припева“.",
    reply_parameters: { message_id: msgId, allow_sending_without_reply: true },
    reply_markup: { force_reply: true }
  });
  return "Напиши или кажи какво да сменя";
}

async function tg(env, metod, telo) {
  const r = await fetch("https://api.telegram.org/bot" + env.TELEGRAM_TOKEN + "/" + metod, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(telo)
  });
  return r.json().catch(() => ({ ok: false }));
}

/* Оставя само бутоните с адрес (слушане), маха тези за избор — за да не се
   натисне два пъти. При ново натискане D1 и без това отказва. */
function samoAdresi(markup) {
  const redove = ((markup && markup.inline_keyboard) || [])
    .map(red => red.filter(b => b.url))
    .filter(red => red.length);
  return { inline_keyboard: redove };
}

/* ─────────────── Връчването (етап 3) ─────────────── */

const ORDER_RE = /^PSN-[0-9]{6}-[0-9]{4}$/;
const FAIL_RE = /^[a-z0-9-]{1,80}\.mp3$/;
const PROBA_RE = /^PSN-991231-[0-9]{4}$/;

function notifySpisak(env) {
  return String(env.NOTIFY_EMAILS || "").split(",").map(s => s.trim().toLowerCase()).filter(Boolean);
}

async function chetiPismo(env, orderNo) {
  const obj = await env.PESNI.get(orderNo + "/pismo.json");
  if (!obj) return { greshka: "няма pismo.json в R2" };
  let p;
  try { p = JSON.parse(await obj.text()); } catch (e) { return { greshka: "pismo.json не е валиден JSON" }; }
  if (!p || typeof p.to !== "string" || !p.to.includes("@")) return { greshka: "pismo.json: липсва получател" };
  if (!p.subject || !p.html) return { greshka: "pismo.json: липсва тема или html" };
  if (!Array.isArray(p.mp3) || !p.mp3.length) return { greshka: "pismo.json: няма MP3" };
  for (const f of p.mp3) {
    if (!f || !FAIL_RE.test(f.name || "") || f.key !== orderNo + "/" + f.name) return { greshka: "pismo.json: лошо име на MP3 (" + (f && f.name) + ")" };
    const h = await env.PESNI.head(f.key);
    if (!h) return { greshka: "липсва в R2: " + f.key };
    f.razmer = h.size;
  }
  return { p };
}

/* Получателят е този от плащането — писмо не тръгва към адрес, който не е платил
   за тази поръчка. Пробна поръчка — само към нас. */
async function proveriPoluchatel(env, orderNo, to) {
  const sale = await env.DB.prepare(
    "SELECT customer_email, delivered_at FROM sales WHERE order_no=? ORDER BY id LIMIT 1"
  ).bind(orderNo).first();
  const t = to.trim().toLowerCase();
  if (sale) {
    if (!sale.customer_email) return "в продажбата няма имейл на клиента";
    if (sale.customer_email.trim().toLowerCase() !== t) return "получателят в писмото (" + to + ") не е имейлът от плащането";
    return null;
  }
  if (PROBA_RE.test(orderNo) && notifySpisak(env).includes(t)) return null;
  return "няма продажба с този номер";
}

export async function pratiNaKlienta(env, orderNo, { signedToken }) {
  const sega = new Date().toISOString();
  /* Заключване: само един натиск минава от chaka_izprashtane към prashta. */
  const lock = await env.DB.prepare(
    "UPDATE odobrenia SET status='prashta', updated_at=? WHERE order_no=? AND status='chaka_izprashtane'"
  ).bind(sega, orderNo).run();
  if (!(lock.meta && lock.meta.changes > 0)) {
    const red = await env.DB.prepare("SELECT status FROM odobrenia WHERE order_no=?").bind(orderNo).first();
    return { ok: false, kratko: red ? "Вече е: " + (IMENA[red.status] || red.status) : "Няма такава поръчка в одобренията" };
  }
  const provali = async (prichina) => {
    await env.DB.prepare("UPDATE odobrenia SET status='greshka', greshka=?, updated_at=? WHERE order_no=?")
      .bind(prichina.slice(0, 500), new Date().toISOString(), orderNo).run();
    return { ok: false, kratko: "НЕ е пратено — " + prichina };
  };

  if (!env.BREVO_API_KEY || !env.AUDIT_TOKEN || !env.PUBLIC_BASE) return provali("липсва BREVO_API_KEY, AUDIT_TOKEN или PUBLIC_BASE");
  const { p, greshka } = await chetiPismo(env, orderNo);
  if (greshka) return provali(greshka);
  const zabrana = await proveriPoluchatel(env, orderNo, p.to);
  if (zabrana) return provali(zabrana);

  const prikacheni = [];
  for (const f of p.mp3) {
    const t = await signedToken("pesenfail", orderNo + "/" + f.name, env.AUDIT_TOKEN);
    prikacheni.push({ url: env.PUBLIC_BASE + "/pesen-fail/" + orderNo + "/" + f.name + "?t=" + t, name: f.name });
  }
  const skrito = notifySpisak(env).filter(a => a !== p.to.trim().toLowerCase()).map(email => ({ email }));
  const telo = {
    sender: { name: podatelNa(p.ezik) || env.MAIL_SENDER_NAME || "Песента", email: env.MAIL_SENDER },
    replyTo: { email: env.MAIL_SENDER },
    to: [{ email: p.to.trim(), name: p.toName || undefined }],
    subject: p.subject,
    htmlContent: p.html,
    attachment: prikacheni,
    tags: ["dostavka"]
  };
  telo.textContent = p.text || tekstOt(p.html);
  if (skrito.length) telo.bcc = skrito;

  let messageId = "";
  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": env.BREVO_API_KEY, "content-type": "application/json", "accept": "application/json" },
      body: JSON.stringify(telo)
    });
    const txt = await res.text();
    if (!res.ok) return provali("Brevo HTTP " + res.status + " " + txt.slice(0, 200));
    try { messageId = JSON.parse(txt).messageId || ""; } catch (e) { messageId = ""; }
  } catch (e) {
    return provali("Brevo: " + String(e && e.message || e));
  }

  const kraj = new Date().toISOString();
  await env.DB.prepare(
    "UPDATE odobrenia SET status='izpratena', brevo_id=?, izprateno_at=?, page_url=COALESCE(?, page_url), greshka=NULL, updated_at=? WHERE order_no=?"
  ).bind(messageId, kraj, p.page_url || null, kraj, orderNo).run();
  await env.DB.prepare(
    "UPDATE sales SET delivered_at=?, page_url=COALESCE(page_url, ?) WHERE order_no=? AND delivered_at IS NULL"
  ).bind(kraj, p.page_url || null, orderNo).run();

  const mb = p.mp3.reduce((s, f) => s + (f.razmer || 0), 0) / 1048576;
  return {
    ok: true,
    kratko: "Пратено",
    belezhka: "✓ " + orderNo + ": пратено до " + p.to + " (" + p.mp3.map(f => f.name).join(", ") + ", " + mb.toFixed(1) +
      " MB). Brevo: " + (messageId || "без номер") + ". Отбелязана като доставена."
  };
}

/* ─────────────── Демо за НЕПЛАТЕНА поръчка (07.12.2026) ───────────────
   Клиентът е попълнил историята и не е платил. Задачата на компютъра прави песента,
   реже припева (до 30 s), качва в R2 (PESNI) demo/<токен>.mp3, demo/<токен>.json
   (страницата с плейъра, demo.js) и demo/<токен>.pismo.json (писмото с кода за 10 %),
   и праща в Telegram съобщение „НЕПЛАТЕНА ПОРЪЧКА“ с бутоните:
     dprati:PSN-…   chaka_odobrenie → prashta → izprateno | platena | greshka
     dspri:PSN-…    chaka_odobrenie → spryano
     dnovo:PSN-…    „Ново демо“ (16.12.2026): записва бележка „не ми харесва, нова песен“ през
                    demoBelezhka. Автоматът я поема като всяка бележка (ZADACHA Е, belezhka).
   Състоянията са в таблица demota — отделно от odobrenia, за да не се пипа веригата
   на платените. Преди пращането се гледа ПАК дали не е платено междувременно: тогава
   писмо с отстъпка не тръгва. Получателят трябва да е имейлът от брифа на поръчката.
   След пращане автоматичните напомняния за поръчката спират (редове с ok = 0).
   demo/<токен>.pismo.json: { order_no, to, toName, subject, html, text?, fail, kod }

   От телефона (09.12.2026):
     • Отговор (Reply) с текст или гласово под съобщение за неплатена поръчка, или номерът
       ѝ в текста → demoBelezhka. Пропусната / спряна / с грешка → iskano („направи демо
       въпреки това“, текстът е указание за автомата). Демо, което чака „Прати“ → бележката
       се трупа, състоянието не се пипа; автоматът преправя демото и праща ново.
     • dpak:PSN-…   padna → povtori. Демото е било готово, но не е стигнало до Telegram
       (мрежата). Стражът на компютъра го праща пак със същите файлове, без Claude и без кредити.
     • /status — какво чака в двете вериги, направо от базата. */
const DEMO_IMENA = {
  iskano: "поискано от теб, чака автомата",
  padna: "готово, но не стигна до Telegram",
  povtori: "чака ново пращане от компютъра",
  generira: "прави се в момента",
  chaka_odobrenie: "чака „Прати“",
  prashta: "праща се в момента",
  izprateno: "демото е пратено",
  spryano: "спряно, не е пратено",
  platena: "платена междувременно",
  propusnato: "пропусната от автомата",
  greshka: "грешка"
};
const TOKEN_RE = /^[0-9a-f]{16}$/;

/* Платена ли е вече — по номер, с ваучер, или с друга поръчка от същия имейл след брифа.
   Връща причината или "". */
export async function demoPlatena(db, orderNo, email, otIso) {
  if (await db.prepare("SELECT 1 FROM sales WHERE order_no=? LIMIT 1").bind(orderNo).first()) return "поръчката вече е платена";
  try {
    if (await db.prepare("SELECT 1 FROM vaucheri WHERE izpolzvan_order=? LIMIT 1").bind(orderNo).first()) return "поръчката е осребрена с ваучер";
  } catch (e) { /* база без vaucheri */ }
  if (email && otIso && await db.prepare("SELECT 1 FROM sales WHERE lower(customer_email)=? AND created_at>=? LIMIT 1")
    .bind(email, otIso).first()) return "клиентът вече е платил с друга поръчка";
  return "";
}

function demoVecheE(red) {
  return red ? "Вече е: " + (DEMO_IMENA[red.status] || red.status) : "Няма такова демо";
}

export async function spriDemo(db, orderNo, nowIso) {
  /* padna: „Без демо“ под съобщението за паднало пращане (09.12.2026). */
  const r = await db.prepare("UPDATE demota SET status='spryano', updated_at=? WHERE order_no=? AND status IN ('chaka_odobrenie','padna')")
    .bind(nowIso, orderNo).run();
  if (r.meta && r.meta.changes > 0) {
    return { ok: true, kratko: "Не е пратено", belezhka: "⏸ " + orderNo + ": демото НЕ е пратено. Автоматичното напомняне за неплатена поръчка си върви по разписание." };
  }
  return { ok: false, kratko: demoVecheE(await db.prepare("SELECT status FROM demota WHERE order_no=?").bind(orderNo).first()) };
}

/* „Пробвай пак“: демото е готово на компютъра, но пращането към Telegram е паднало. */
export async function povtoriDemo(db, orderNo, nowIso) {
  const r = await db.prepare("UPDATE demota SET status='povtori', updated_at=? WHERE order_no=? AND status='padna'")
    .bind(nowIso, orderNo).run();
  if (r.meta && r.meta.changes > 0) {
    return { ok: true, kratko: "Ще го пратя пак", belezhka: "↻ " + orderNo + ": компютърът праща демото пак до няколко минути (ако е включен, 08:00–22:30). Нови кредити не се харчат." };
  }
  return { ok: false, kratko: demoVecheE(await db.prepare("SELECT status FROM demota WHERE order_no=?").bind(orderNo).first()) };
}

/* Бележка от Мирослав към неплатена поръчка. Редовете са като в odobrenia.belezhka:
     [<време ISO>|опит 1|<състоянието в момента>] текст
   Пропусната, спряна, с грешка или паднала → iskano: автоматът прави (или преправя) демото,
   текстът е указание. Чака „Прати“ или се прави в момента → състоянието остава.
   Поръчка без ред в demota (автоматът не я е стигнал или я е отсял по правилата): нов ред
   iskano, ако има бриф и не е платена. Пращането до клиента остава бутонът. */
const DEMO_BEZ_BELEZHKA = ["prashta", "izprateno", "platena"];
const DEMO_ISKANE_OT = ["propusnato", "spryano", "greshka", "padna", "povtori"];

export async function demoBelezhka(db, orderNo, tekst, nowIso) {
  const chist = String(tekst || "").replace(/\s+/g, " ").trim().slice(0, BELEZHKA_MAX);
  if (!chist) return { ok: false, otgovor: "Празна бележка — нищо не записах." };
  let red = await db.prepare("SELECT status, belezhka FROM demota WHERE order_no=?").bind(orderNo).first();
  if (!red) {
    if (await demoPlatena(db, orderNo, "", "")) {
      return { ok: false, otgovor: orderNo + " е платена, но автоматът още не я е поел. Бележка приемам, щом ти прати песента." };
    }
    const brif = await db.prepare("SELECT created_at, poleta FROM briefs WHERE order_no=? LIMIT 1").bind(orderNo).first();
    if (!brif) return { ok: false, otgovor: "Няма поръчка " + orderNo + " — нито платена, нито с попълнен бриф." };
    let email = "";
    try { email = String((JSON.parse(brif.poleta || "{}") || {}).email || "").trim().toLowerCase(); } catch (e) { email = ""; }
    const plat = await demoPlatena(db, orderNo, email, brif.created_at);
    if (plat) return { ok: false, otgovor: orderNo + ": " + plat + ". Демо не се прави." };
    await db.prepare("INSERT OR IGNORE INTO demota (order_no, status, email, created_at, updated_at) VALUES (?, 'iskano', ?, ?, ?)")
      .bind(orderNo, email || null, nowIso, nowIso).run();
    red = await db.prepare("SELECT status, belezhka FROM demota WHERE order_no=?").bind(orderNo).first();
    if (!red) return { ok: false, otgovor: orderNo + ": не успях да запиша. Прати я пак." };
  }
  if (DEMO_BEZ_BELEZHKA.includes(red.status)) {
    return { ok: false, otgovor: orderNo + " е „" + (DEMO_IMENA[red.status] || red.status) + "“ — тук бележка вече не помага." };
  }
  const staro = red.belezhka ? String(red.belezhka) : "";
  if (staro.length + chist.length > BELEZHKI_OBSHTO_MAX) {
    return { ok: false, otgovor: orderNo + ": събраха се твърде много бележки. Довърши я в сесия на компютъра." };
  }
  const iskano = DEMO_ISKANE_OT.includes(red.status);
  const nov = iskano ? "iskano" : red.status;
  const vsichko = (staro ? staro + "\n" : "") + "[" + nowIso + "|опит 1|" + red.status + "] " + chist;
  /* updated_at се мести само при iskano: от него напомнянето брои колко да изчака демото. */
  const r = await db.prepare(
    "UPDATE demota SET belezhka=?, belezhka_at=?, status=?, updated_at=CASE WHEN ?=1 THEN ? ELSE updated_at END " +
    "WHERE order_no=? AND status=? AND COALESCE(belezhka,'')=?"
  ).bind(vsichko, nowIso, nov, iskano ? 1 : 0, nowIso, orderNo, red.status, staro).run();
  if (!(r.meta && r.meta.changes > 0)) return { ok: false, otgovor: orderNo + ": нещо се смени в същия миг, не записах. Прати я пак." };
  return { ok: true, tekst: chist, predi: red.status, status: nov, iskano };
}

/* Писмото „Получихме историята“ се е върнало (poluchihme.js). */
export const izvestiGreshenAdres = (env, orderNo, email) => tg(env, "sendMessage", {
  chat_id: String(env.TELEGRAM_CHAT_ID), link_preview_options: { is_disabled: true },
  text: "✉️ ГРЕШЕН ИМЕЙЛ · " + orderNo + "\nПисмото до " + email + " се върна. Сигурно има правописна грешка в адреса. " +
    "Откъс няма да се прави сам. Ако знаеш верния адрес или телефона, пиши му."
});

/* Клиентът е сменил настройките след откъса (nastroyki.js). Ново демо не тръгва само:
   бутонът dnast го поисква. Разказът се реже — целият е в брифа. */
export async function izvestiNastroyki(env, orderNo, razliki) {
  const k = (v) => { const t = String(v || "").replace(/\s+/g, " ").trim(); return !t ? "(празно)" : t.length > 300 ? t.slice(0, 300) + "…" : t; };
  return tg(env, "sendMessage", {
    chat_id: String(env.TELEGRAM_CHAT_ID), link_preview_options: { is_disabled: true },
    text: ("🟡 НЕПЛАТЕНА ПОРЪЧКА · " + orderNo + "\nКлиентът смени настройките на песента след откъса:\n\n" +
      razliki.map((r) => "• " + r.ime + ": " + k(r.ot) + "\n   → " + k(r.na)).join("\n") +
      "\n\nБрифът е сменен. Плати ли така, песента се прави наново по него. Искаш ли първо да чуе нов откъс?").slice(0, 4000),
    reply_markup: { inline_keyboard: [[{ text: "🎵 Направи нов откъс", callback_data: "dnast:" + orderNo }]] }
  });
}
const NASTR_TEKST = "Клиентът смени настройките след откъса. Направи НОВА песен по брифа, както е сега в базата; старата песен не се ползва.";
export async function novOtkasPoNastroyki(db, orderNo, nowIso) {
  if (await demoPlatena(db, orderNo, "", "")) return { ok: false, kratko: "Вече е платена — песента идва по обичайния ред" };
  const r = await db.prepare(
    "UPDATE demota SET status='iskano', belezhka=CASE WHEN COALESCE(belezhka,'')='' THEN '' ELSE belezhka || char(10) END || ?, belezhka_at=?, updated_at=? " +
    "WHERE order_no=? AND status='izprateno'").bind("[" + nowIso + "|опит 1|izprateno] " + NASTR_TEKST, nowIso, nowIso, orderNo).run();
  if (!(r.meta && r.meta.changes > 0)) {
    const b = await demoBelezhka(db, orderNo, NASTR_TEKST, nowIso);
    if (!b.ok) return { ok: false, kratko: String(b.otgovor).slice(0, 190) };
  }
  return { ok: true, kratko: "Ще направя нов откъс", belezhka: "🎵 " + orderNo + ": компютърът прави нова песен по новите настройки (08:00–22:30) и ще ти я прати за одобрение. До клиента не тръгва нищо без твоя бутон." };
}

/* /status — какво чака в момента. Чете направо от базата; компютърът не трябва да е включен. */
const STATUS_RE = /^\/(status|start|help)\b|^(статус|състояние)\s*$/i;

function predi(iso, sega) {
  const min = Math.max(0, Math.round((sega.getTime() - Date.parse(iso)) / 60000));
  if (!(min >= 0)) return "";
  if (min < 60) return "от " + min + " мин";
  if (min < 48 * 60) return "от " + Math.round(min / 60) + " ч";
  return "от " + Math.round(min / 1440) + " дни";
}

export async function statusTekst(db, sega) {
  const vsichki = async (sql, ...a) => {
    try { return ((await db.prepare(sql).bind(...a).all()) || {}).results || []; } catch (e) { return []; }
  };
  const broy = async (sql, ...a) => { const r = await vsichki(sql, ...a); return (r[0] && r[0].n) || 0; };
  const den = new Date(sega.getTime() - 24 * 3600e3).toISOString();

  const plateni = await vsichki(
    "SELECT order_no, status, updated_at FROM odobrenia WHERE status NOT IN ('izpratena','otkaz') ORDER BY updated_at DESC LIMIT 15");
  const nepoeti = await broy(
    "SELECT COUNT(DISTINCT s.order_no) AS n FROM sales s WHERE s.delivered_at IS NULL " +
    "AND NOT EXISTS (SELECT 1 FROM refunds r WHERE r.order_no = s.order_no) " +
    "AND NOT EXISTS (SELECT 1 FROM odobrenia o WHERE o.order_no = s.order_no)");
  const demota = await vsichki(
    "SELECT order_no, status, zaglavie, greshka, updated_at FROM demota " +
    "WHERE status IN ('generira','chaka_odobrenie','iskano','padna','povtori','prashta') ORDER BY updated_at DESC LIMIT 15");
  const propusnati = await vsichki(
    "SELECT order_no, status, greshka, updated_at FROM demota " +
    "WHERE status IN ('propusnato','greshka','spryano') AND updated_at >= ? ORDER BY updated_at DESC LIMIT 10", den);
  const prateni = await broy("SELECT COUNT(*) AS n FROM demota WHERE status='izprateno' AND updated_at >= ?", den);
  const nepipnati = await broy(
    "SELECT COUNT(*) AS n FROM briefs b WHERE b.created_at >= ? " +
    "AND NOT EXISTS (SELECT 1 FROM sales s WHERE s.order_no = b.order_no) " +
    "AND NOT EXISTS (SELECT 1 FROM demota d WHERE d.order_no = b.order_no) " +
    "AND NOT EXISTS (SELECT 1 FROM odobrenia o WHERE o.order_no = b.order_no)", den);

  const chas = sega.toLocaleTimeString("bg-BG", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Sofia" });
  const red = ["📋 Състояние · " + chas, ""];
  red.push("ПЛАТЕНИ" + (plateni.length ? "" : ": няма отворени"));
  for (const p of plateni) red.push("• " + p.order_no + " — " + (IMENA[p.status] || p.status) + " (" + predi(p.updated_at, sega) + ")");
  if (nepoeti) red.push("• още " + nepoeti + " платени, които автоматът не е поел");
  red.push("", "НЕПЛАТЕНИ С ДЕМО" + (demota.length ? "" : ": нищо не чака"));
  for (const d of demota) {
    red.push("• " + d.order_no + (d.zaglavie ? " „" + d.zaglavie + "“" : "") + " — " + (DEMO_IMENA[d.status] || d.status) + " (" + predi(d.updated_at, sega) + ")");
  }
  if (propusnati.length) {
    red.push("", "БЕЗ ДЕМО, последните 24 часа");
    for (const d of propusnati) {
      const zashto = String(d.greshka || "").replace(/\s+/g, " ").trim();
      red.push("• " + d.order_no + " — " + (DEMO_IMENA[d.status] || d.status) + (zashto ? ": " + (zashto.length > 90 ? zashto.slice(0, 90) + "…" : zashto) : ""));
    }
  }
  red.push("", "Пратени демота за 24 часа: " + prateni + " · неплатени, които още не са гледани: " + nepipnati);
  red.push("", "Бележка: отговори (Reply) на съобщението на поръчката с текст или гласово, или напиши номера ѝ. " +
    "Под „без демо“ това значи „направи демо въпреки това“.");
  return red.join("\n").slice(0, 4000);
}

/* pct 20 (12.12.2026): бутонът „Прати + 20 %“ праща demo/<токен>.pismo20.json и слага
   meta20.json на мястото на страницата, за да показва и тя 20 %. */
export async function pratiDemo(env, orderNo, pct) {
  const s20 = Number(pct) === 20;
  const s0 = Number(pct) === 0;  // без отстъпка (12.12.2026): pismo0.json + meta0.json
  const nastavka = s20 ? "20" : s0 ? "0" : "";
  const sega = new Date().toISOString();
  const lock = await env.DB.prepare(
    "UPDATE demota SET status='prashta', updated_at=? WHERE order_no=? AND status='chaka_odobrenie'"
  ).bind(sega, orderNo).run();
  if (!(lock.meta && lock.meta.changes > 0)) {
    return { ok: false, kratko: demoVecheE(await env.DB.prepare("SELECT status FROM demota WHERE order_no=?").bind(orderNo).first()) };
  }
  const kraj = async (status, prichina) => {
    await env.DB.prepare("UPDATE demota SET status=?, greshka=?, updated_at=? WHERE order_no=?")
      .bind(status, prichina.slice(0, 500), new Date().toISOString(), orderNo).run();
    return { ok: false, kratko: "НЕ е пратено — " + prichina };
  };
  const provali = (prichina) => kraj("greshka", prichina);

  if (!env.BREVO_API_KEY || !env.MAIL_SENDER || !env.PUBLIC_BASE || !env.PESNI) return provali("липсва BREVO_API_KEY, MAIL_SENDER, PUBLIC_BASE или хранилището");
  const d = await env.DB.prepare("SELECT token FROM demota WHERE order_no=?").bind(orderNo).first();
  if (!d || !TOKEN_RE.test(d.token || "")) return provali("няма токен на демото");

  const brif = await env.DB.prepare("SELECT created_at, poleta FROM briefs WHERE order_no=? LIMIT 1").bind(orderNo).first();
  let brifEmail = "";
  if (brif) { try { brifEmail = String((JSON.parse(brif.poleta || "{}") || {}).email || "").trim().toLowerCase(); } catch (e) { brifEmail = ""; } }

  /* Най-важната проверка: платено ли е междувременно. */
  const platena = await demoPlatena(env.DB, orderNo, brifEmail, brif && brif.created_at);
  if (platena) return kraj("platena", platena + ". Писмо с отстъпка не тръгва; поема я обичайният ход за платени поръчки");

  /* Натиснал е „Не искам такива писма“ (bez-pisma.js) или е в списъка на ръка: откъс не тръгва. */
  if (brifEmail && await env.DB.prepare("SELECT 1 FROM bez_pisma WHERE email = ?").bind(brifEmail).first().catch(() => null)) return provali("клиентът не иска писма (bez_pisma)");

  const obj = await env.PESNI.get("demo/" + d.token + ".pismo" + nastavka + ".json");
  if (!obj) return provali(s20 ? "няма писмо с 20 % в R2 (за този пакет 20 % няма)" : s0 ? "няма писмо без отстъпка в R2 (демото е отпреди тази опция)" : "няма писмо в R2");
  let p;
  try { p = JSON.parse(await obj.text()); } catch (e) { return provali("писмото не е валиден JSON"); }
  if (!p || p.order_no !== orderNo) return provali("писмото е за друга поръчка");
  if (typeof p.to !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p.to.trim())) return provali("липсва получател");
  if (!p.subject || !p.html) return provali("липсва тема или html");
  if (!FAIL_RE.test(p.fail || "")) return provali("лошо име на MP3 (" + p.fail + ")");
  const glava = await env.PESNI.head("demo/" + d.token + ".mp3");
  if (!glava) return provali("липсва демото в R2");

  const to = p.to.trim().toLowerCase();
  if (brif) {
    if (!brifEmail) return provali("в брифа няма имейл");
    if (brifEmail !== to) return provali("получателят в писмото не е имейлът от брифа");
  } else if (!(PROBA_RE.test(orderNo) && notifySpisak(env).includes(to))) {
    return provali("няма бриф с този номер");
  }

  const skrito = notifySpisak(env).filter(a => a !== to).map(email => ({ email }));
  const telo = {
    sender: { name: podatelNa(p.ezik) || env.MAIL_SENDER_NAME || "Песента", email: env.MAIL_SENDER },
    replyTo: { email: env.MAIL_SENDER },
    to: [{ email: p.to.trim(), name: p.toName || undefined }],
    subject: p.subject,
    htmlContent: p.html,
    attachment: [{ url: env.PUBLIC_BASE + "/demo/" + d.token + ".mp3", name: p.fail }],
    tags: ["demo"]
  };
  telo.textContent = p.text || tekstOt(p.html);
  if (skrito.length) telo.bcc = skrito;

  let messageId = "";
  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": env.BREVO_API_KEY, "content-type": "application/json", "accept": "application/json" },
      body: JSON.stringify(telo)
    });
    const txt = await res.text();
    if (!res.ok) return provali("Brevo HTTP " + res.status + " " + txt.slice(0, 200));
    try { messageId = JSON.parse(txt).messageId || ""; } catch (e) { messageId = ""; }
  } catch (e) {
    return provali("Brevo: " + String(e && e.message || e));
  }

  const posle = new Date().toISOString();
  await env.DB.prepare("UPDATE demota SET status='izprateno', brevo_id=?, izprateno_at=?, greshka=NULL, updated_at=? WHERE order_no=?")
    .bind(messageId, posle, posle, orderNo).run();
  if (nastavka) {
    try {
      const mv = await env.PESNI.get("demo/" + d.token + ".meta" + nastavka + ".json");
      if (mv) await env.PESNI.put("demo/" + d.token + ".json", await mv.text(), { httpMetadata: { contentType: "application/json" } });
      await env.DB.prepare("UPDATE demota SET kod=? WHERE order_no=?").bind(p.kod || null, orderNo).run();
    } catch (e) { /* писмото е тръгнало; страницата остава с 10 % */ }
  }
  /* Демото замества напомнянията: ред с ok = 0 в първата таблица спира и двете; ако
     първото вече е тръгнало, редът във втората спира второто. */
  if (brif) {
    for (const t of ["napomnyania", "napomnyania2"]) {
      try {
        await env.DB.prepare("INSERT OR IGNORE INTO " + t + " (order_no, created_at, email, ok, error) VALUES (?,?,?,0,?)")
          .bind(orderNo, posle, to, "демо пратено").run();
      } catch (e) { /* база без таблицата */ }
    }
  }
  return {
    ok: true,
    kratko: "Демото е пратено",
    belezhka: "✓ " + orderNo + ": демото е пратено до " + p.to.trim() + " (" + p.fail + ", " + (glava.size / 1024).toFixed(0) +
      " KB)" + (p.kod ? ", с код " + p.kod : "") + ". Brevo: " + (messageId || "без номер") +
      ". Автоматичните напомняния за нея са спрени. Плати ли — поръчката идва по обичайния ред."
  };
}

/* Задачата на компютъра казва „готово за пращане“ → второто съобщение. */
export async function handleGotova(request, env, { timingSafeEqual, signedToken }) {
  const kl = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");  if (!env.ODOBRENIE_KEY || !timingSafeEqual(kl, env.ODOBRENIE_KEY)) return Response.json({ error: "забранено" }, { status: 403 });
  let telo; try { telo = await request.json(); } catch (e) { return Response.json({ error: "не е JSON" }, { status: 400 }); }
  const orderNo = String(telo && telo.order_no || "");
  if (!ORDER_RE.test(orderNo)) return Response.json({ error: "лош номер" }, { status: 400 });

  const red = await env.DB.prepare("SELECT status FROM odobrenia WHERE order_no=?").bind(orderNo).first();
  if (!red) return Response.json({ error: "няма ред в odobrenia" }, { status: 404 });
  /* generira: автоматът е заключил поръчката, за да преправи писмото по бележка. */
  if (!["izbrana", "spryana", "greshka", "generira"].includes(red.status)) {
    return Response.json({ error: "състоянието е " + red.status }, { status: 409 });
  }
  const { p, greshka } = await chetiPismo(env, orderNo);
  if (greshka) return Response.json({ error: greshka }, { status: 422 });
  const zabrana = await proveriPoluchatel(env, orderNo, p.to);
  if (zabrana) return Response.json({ error: zabrana }, { status: 422 });

  const pregled = env.PUBLIC_BASE + "/pismo-pregled/" + orderNo + "?t=" + await signedToken("pismo", orderNo, env.AUDIT_TOKEN);
  const mb = p.mp3.reduce((s, f) => s + (f.razmer || 0), 0) / 1048576;
  const text = "📨 " + (PROBA_RE.test(orderNo) ? "🧪 ПРОБА · " : "") + orderNo + " е готова за пращане\n\n" +
    "До: " + (p.toName ? p.toName + " <" + p.to + ">" : p.to) + "\n" +
    "Тема: " + p.subject + "\n" +
    "Прикачено: " + p.mp3.map(f => f.name).join(", ") + " (" + mb.toFixed(1) + " MB)\n\n" +
    "Отвори прегледа и страницата. Писмото тръгва чак след „Изпрати“.\n" +
    "Искаш промяна в писмото? Отговори тук с текст или гласово — ще ти пратя нов преглед.";
  const bt = [[{ text: "👁 Преглед на писмото", url: pregled }]];
  if (p.page_url) bt.push([{ text: "🎵 Страницата на песента", url: p.page_url }]);
  bt.push([{ text: "✓ Изпрати на клиента", callback_data: "izprati:" + orderNo }, { text: "⏸ Спри", callback_data: "spri:" + orderNo }]);
  const r = await tg(env, "sendMessage", { chat_id: String(env.TELEGRAM_CHAT_ID), text, reply_markup: { inline_keyboard: bt } });
  if (!r.ok) return Response.json({ error: "Telegram: " + (r.description || "неуспех") }, { status: 502 });

  await env.DB.prepare(
    "UPDATE odobrenia SET status='chaka_izprashtane', tg_msg2=?, page_url=COALESCE(?, page_url), greshka=NULL, updated_at=? WHERE order_no=?"
  ).bind(r.result.message_id, p.page_url || null, new Date().toISOString(), orderNo).run();
  return Response.json({ ok: true, message_id: r.result.message_id });
}

/* MP3-то за Brevo (и за преглед) — с подпис в адреса, иначе 404. */
export async function handlePesenFail(request, env, orderNo, ime, { signedToken, timingSafeEqual }) {
  if (!env.AUDIT_TOKEN || !FAIL_RE.test(ime)) return new Response("Not found", { status: 404 });
  const t = new URL(request.url).searchParams.get("t") || "";
  const ok = await signedToken("pesenfail", orderNo + "/" + ime, env.AUDIT_TOKEN);
  if (!timingSafeEqual(t, ok)) return new Response("Not found", { status: 404 });
  const obj = await env.PESNI.get(orderNo + "/" + ime);
  if (!obj) return new Response("Not found", { status: 404 });
  return new Response(obj.body, {
    headers: {
      "Content-Type": "audio/mpeg",
      "Content-Length": String(obj.size),
      "Content-Disposition": "attachment; filename=\"" + ime + "\"",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow"
    }
  });
}

/* Прегледът на писмото — точно този html, който ще тръгне, с лента отгоре. */
export async function handlePismoPregled(request, env, orderNo, { signedToken, timingSafeEqual }) {
  if (!env.AUDIT_TOKEN) return new Response("Not found", { status: 404 });
  const t = new URL(request.url).searchParams.get("t") || "";
  if (!timingSafeEqual(t, await signedToken("pismo", orderNo, env.AUDIT_TOKEN))) return new Response("Not found", { status: 404 });
  const { p, greshka } = await chetiPismo(env, orderNo);
  if (greshka) return new Response(greshka, { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const e = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const lenta = '<div style="font:14px/1.5 system-ui,sans-serif;background:#fff3cd;color:#222;padding:12px 16px;border-bottom:2px solid #d2577f">' +
    "<b>ПРЕГЛЕД — още не е пратено.</b><br>До: " + e(p.toName ? p.toName + " <" + p.to + ">" : p.to) +
    "<br>Тема: " + e(p.subject) + "<br>Прикачено: " + e(p.mp3.map(f => f.name).join(", ")) + "</div>";
  return new Response(lenta + p.html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" }
  });
}

/* ---------------- Бележка от Мирослав: отговор на съобщението на поръчката ----------------
   (28.11.2026; преправено 07.12.2026) Текст или гласово в чата на бота.
   Бележките се трупат в odobrenia.belezhka, по една на ред:
     [<време ISO>|опит N|<състоянието в момента>] текст
   (старите редове от преди 07.12 са „[опит N] текст“). Бележка се приема при ВСЯКО
   състояние освен пратена / праща се / ръчна — и колкото пъти трябва: за песента,
   за втора песен, за писмото. Състоянието НЕ се пипа тук; задачата на компютъра
   вижда, че belezhka_at е по-ново от belezhka_vidyana_at, заключва поръчката и чете
   всички нови бележки заедно. */
const PSN_V_TEKST = /PSN-[0-9]{6}-[0-9]{4}/;
const BELEZHKA_MAX = 1500;
/* Бележката, която записва бутонът „Ново демо“ (16.12.2026). Ясна за автомата: нова песен. */
const NOVO_DEMO_TEKST = "Не ми харесва това демо. Направи ново: нова песен в Suno по същия бриф (бутон „Ново демо“).";
const BELEZHKI_OBSHTO_MAX = 30000;
const GLAS_MAX_SEK = 180;
const GLAS_MODEL = "@cf/openai/whisper-large-v3-turbo";
const BEZ_BELEZHKA = ["prashta", "izpratena", "rachna"];
const RED_S_VREME = /^\[(\d{4}-\d\d-\d\dT[\d:.]+Z)\|/;

export async function prilozhiBelezhka(db, orderNo, tekst, nowIso) {
  const chist = String(tekst || "").replace(/\s+/g, " ").trim().slice(0, BELEZHKA_MAX);
  if (!chist) return { ok: false, otgovor: "Празна бележка — нищо не записах." };
  const red = await db.prepare(
    "SELECT status, opiti, belezhka, belezhka_vidyana_at FROM odobrenia WHERE order_no=?"
  ).bind(orderNo).first();
  if (!red) return { ok: false, otgovor: "Няма поръчка " + orderNo + " в одобренията." };
  if (BEZ_BELEZHKA.includes(red.status)) {
    return { ok: false, otgovor: orderNo + " е „" + (IMENA[red.status] || red.status) + "“ — тук бележка вече не помага." };
  }
  const staro = red.belezhka ? String(red.belezhka) : "";
  if (staro.length + chist.length > BELEZHKI_OBSHTO_MAX) {
    return { ok: false, otgovor: orderNo + ": събраха се твърде много бележки. Довърши я в сесия на компютъра." };
  }
  const vsichko = (staro ? staro + "\n" : "") + "[" + nowIso + "|опит " + red.opiti + "|" + red.status + "] " + chist;
  /* updated_at не се пипа: по него се мери заседнало генериране и ключалката на zapochni. */
  const r = await db.prepare(
    "UPDATE odobrenia SET belezhka=?, belezhka_at=? WHERE order_no=? AND status NOT IN ('prashta','izpratena','rachna') AND COALESCE(belezhka,'')=?"
  ).bind(vsichko, nowIso, orderNo, staro).run();
  if (!(r.meta && r.meta.changes > 0)) return { ok: false, otgovor: orderNo + ": нещо се смени в същия миг, не записах. Прати я пак." };
  const vidyana = red.belezhka_vidyana_at || "";
  const chakat = vsichko.split("\n").filter(l => { const m = RED_S_VREME.exec(l); return m && m[1] > vidyana; }).length;
  return { ok: true, tekst: chist, opit: red.opiti, status: red.status, chakat };
}

/* За коя поръчка е съобщението: 1) Reply на съобщение с номер; 2) номер в самия текст;
   3) ако има точно една отворена поръчка — за нея (гласово от телефона без Reply). */
async function koyaPorachka(db, m) {
  const otg = m.reply_to_message;
  const a = otg && PSN_V_TEKST.exec(String(otg.text || otg.caption || ""));
  if (a) return { nomer: a[0] };
  const b = PSN_V_TEKST.exec(String(m.text || m.caption || ""));
  if (b) return { nomer: b[0] };
  const r = await db.prepare(
    "SELECT order_no FROM odobrenia WHERE status NOT IN ('prashta','izpratena','rachna','otkaz') ORDER BY updated_at DESC LIMIT 2"
  ).all();
  const redove = ((r && r.results) || []).slice();
  /* И демата, които чакат Мирослав (09.12.2026). Пропуснатите не се броят за отворени:
     за тях трябва Reply или номер, за да не тръгне демо по случайно съобщение. */
  try {
    const d = await db.prepare("SELECT order_no FROM demota WHERE status IN ('chaka_odobrenie','padna') ORDER BY updated_at DESC LIMIT 2").all();
    for (const x of (d && d.results) || []) if (!redove.some(y => y.order_no === x.order_no)) redove.push(x);
  } catch (e) { /* база без demota */ }
  if (redove.length === 1) return { nomer: redove[0].order_no, edinstvena: true };
  return { nomer: null, broy: redove.length };
}

async function glasVTekst(env, glas) {
  if (!env.AI) throw new Error("разпознаването на глас не е включено");
  if ((glas.duration || 0) > GLAS_MAX_SEK) throw new Error("гласовото е над " + (GLAS_MAX_SEK / 60) + " минути");
  const f = await tg(env, "getFile", { file_id: glas.file_id });
  if (!f.ok || !f.result || !f.result.file_path) throw new Error("не мога да взема файла от Telegram");
  const r = await fetch("https://api.telegram.org/file/bot" + env.TELEGRAM_TOKEN + "/" + f.result.file_path);
  if (!r.ok) throw new Error("файлът не се сваля (" + r.status + ")");
  const u8 = new Uint8Array(await r.arrayBuffer());
  const out = await env.AI.run(GLAS_MODEL, { audio: u8.toBase64(), language: "bg", task: "transcribe" });
  return String((out && out.text) || "").trim();
}

async function handleSaobshtenie(env, m) {
  const chat = m.chat.id;
  const kazhi = (text) => tg(env, "sendMessage", { chat_id: chat, text, reply_parameters: { message_id: m.message_id, allow_sending_without_reply: true } });
  const glas = m.voice || m.audio;
  if (!m.text && !glas) return kazhi("Приемам текст или гласово.");
  if (m.text && STATUS_RE.test(m.text.trim())) return kazhi(await statusTekst(env.DB, new Date()));
  if (m.text && m.text.startsWith("/")) return kazhi("Знам само /status. Всичко друго е бележка към поръчка — с текст или гласово.");
  const koya = await koyaPorachka(env.DB, m);
  if (!koya.nomer) {
    return kazhi(koya.broy
      ? "Има няколко отворени поръчки. Отговори (Reply) на съобщението на тази, за която е бележката."
      : "Не знам за коя поръчка е. Отговори (Reply) на съобщението ѝ или напиши номера (PSN-…). /status показва какво чака.");
  }
  const nomer = [koya.nomer];
  let tekst = m.text || "";
  if (glas) {
    try { tekst = await glasVTekst(env, glas); }
    catch (e) { return kazhi("⚠ Гласовото не стана: " + String(e && e.message || e) + ". Напиши го с текст."); }
    if (!tekst) return kazhi("⚠ Не разбрах нищо от гласовото. Опитай пак или го напиши.");
  }
  /* Платените са в odobrenia. Всичко друго с този номер е неплатена поръчка (demota). */
  const platena = await env.DB.prepare("SELECT 1 AS x FROM odobrenia WHERE order_no=?").bind(nomer[0]).first();
  if (!platena) {
    const d = await demoBelezhka(env.DB, nomer[0], tekst, new Date().toISOString());
    if (!d.ok) return kazhi("⚠ " + d.otgovor);
    const sled = d.iskano
      ? "НЕПЛАТЕНА. Автоматът ще направи демо при следващото си пускане (компютърът работи 08:00–22:30) и ще ти го прати тук за одобрение."
      : d.status === "generira"
        ? "НЕПЛАТЕНА. Автоматът работи по нея в момента — ще прочете бележката, щом свърши."
        : "НЕПЛАТЕНА. Автоматът ще преправи демото по бележката и ще ти прати ново; бутоните под старото спират да важат, щом започне.";
    return kazhi((glas ? "🎙 Чух: " : "📝 Записах: ") + "„" + d.tekst + "“\n\n" + nomer[0] + " · " + sled +
      " До клиента не тръгва нищо без твоя бутон.");
  }
  const rez = await prilozhiBelezhka(env.DB, nomer[0], tekst, new Date().toISOString());
  if (!rez.ok) return kazhi("⚠ " + rez.otgovor);
  const sled = rez.status === "generira"
    ? "Автоматът работи по нея в момента — ще я прочете, щом свърши."
    : "Автоматът я поема до няколко минути.";
  return kazhi((glas ? "🎙 Чух: " : "📝 Записах: ") + "„" + rez.tekst + "“\n\n" + nomer[0] +
    (rez.chakat > 1 ? " · " + rez.chakat + " бележки чакат" : "") + "\n" + sled +
    " Можеш да пратиш още — събирам всички. Ако съм чул грешно, поправи ме със следваща бележка.");
}

export async function handleTelegram(request, env, pom) {
  const { timingSafeEqual } = pom;
  if (!env.TELEGRAM_TOKEN || !env.TELEGRAM_WEBHOOK_SECRET || !env.TELEGRAM_CHAT_ID) {
    return new Response("not configured", { status: 503 });
  }
  const tayna = request.headers.get("X-Telegram-Bot-Api-Secret-Token") || "";
  if (!timingSafeEqual(tayna, env.TELEGRAM_WEBHOOK_SECRET)) {
    return new Response("forbidden", { status: 403 });
  }

  try {
    const upd = await request.json();
    const moyChat = String(env.TELEGRAM_CHAT_ID);
    const cq = upd.callback_query;

    if (!cq) {
      const m = upd.message;
      if (m && String(m.chat && m.chat.id) === moyChat) {
        await handleSaobshtenie(env, m);
      }
      return new Response("ok");
    }

    if (String(cq.from && cq.from.id) !== moyChat) {
      await tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Нямаш права." });
      return new Response("ok");
    }

    const video = VIDEO_RE.exec(cq.data || "");
    if (video && video[1] === "vdr") {
      /* Бутоните остават: може да размисли и да одобри. */
      const kratko = await poiskayDorabotka(env, video[2], Number(video[3]), cq.message && cq.message.chat.id, cq.message && cq.message.message_id);
      await tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: kratko });
      return new Response("ok");
    }

    const m = video || DATA_RE.exec(cq.data || "");
    let rez;
    if (!m) rez = { ok: false, kratko: "Непознат бутон" };
    else if (m[1] === "vok") rez = await odobriVideo(env.DB, m[2], Number(m[3]), new Date().toISOString());
    else if (m[1] === "izprati") {
      /* Отговорът на бутона идва веднага — пращането може да отнеме секунди. */
      await tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Пращам…" });
      rez = await pratiNaKlienta(env, m[2], pom);
      rez.vecheOtgovoreno = true;
    } else if (m[1] === "dprati" || m[1] === "dprati20" || m[1] === "dprati0") {
      const pct = m[1] === "dprati20" ? 20 : m[1] === "dprati0" ? 0 : 10;
      await tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Проверявам плащането и пращам" + (pct === 20 ? " с 20 %" : pct === 0 ? " без отстъпка" : "") + "…" });
      rez = await pratiDemo(env, m[2], pct);
      rez.vecheOtgovoreno = true;
    } else if (m[1] === "dspri") rez = await spriDemo(env.DB, m[2], new Date().toISOString());
    else if (m[1] === "dpak") rez = await povtoriDemo(env.DB, m[2], new Date().toISOString());
    else if (m[1] === "dnast") rez = await novOtkasPoNastroyki(env.DB, m[2], new Date().toISOString());
    else if (m[1] === "dnovo") {
      const r = await demoBelezhka(env.DB, m[2], NOVO_DEMO_TEKST, new Date().toISOString());
      rez = r.ok
        ? { ok: true, kratko: "Ще направя ново", belezhka: "↻ " + m[2] + ": записах „ново демо“. Компютърът прави нова песен при следващата проверка (08:00–22:30), около 10 кредита в Suno. Ако искаш нещо конкретно различно, отговори под демото с какво." }
        : { ok: false, kratko: String(r.otgovor || "Не записах").slice(0, 190) };
    }
    else rez = await prilozhi(env.DB, m[1], m[2], new Date().toISOString());

    if (!rez.vecheOtgovoreno) await tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: rez.kratko });
    else if (!rez.ok && cq.message) {
      await tg(env, "sendMessage", {
        chat_id: cq.message.chat.id,
        text: "⚠ " + m[2] + ": " + rez.kratko,
        reply_parameters: { message_id: cq.message.message_id }
      });
    }
    if (rez.ok && cq.message) {
      await tg(env, "editMessageReplyMarkup", {
        chat_id: cq.message.chat.id,
        message_id: cq.message.message_id,
        reply_markup: samoAdresi(cq.message.reply_markup)
      });
      await tg(env, "sendMessage", {
        chat_id: cq.message.chat.id,
        text: rez.belezhka,
        reply_parameters: { message_id: cq.message.message_id }
      });
    }
  } catch (e) {
    console.log("telegram:", String(e && e.message || e));
  }
  return new Response("ok");
}
