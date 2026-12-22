/* Защитата на брифа (22.12.2026, одит П2 и П3)
   ─────────────────────────────────────────────────────────────────────
   /brief е публичен по необходимост: вика го браузърът на клиента, без вход.
   Чужд можеше (1) да засипе базата с измислени поръчки, а оттам — писма за
   напомняне и демота до непознати хора, и (2) да презапише разказа на чужда
   поръчка, защото номерът е само PSN-<дата>-<четири цифри>.

   Правилото тук: НИКОГА не се спира клиент към касата. Над тавана брифът пак се
   записва и отговорът пак е 200 — формите на чуждите езици не пускат към касата
   при грешка от /brief. Спират само нещата, които той поражда: напомняния,
   автоматично демо и писмо до нас за всеки ред. Счупи ли се броячът — пуска.

   Броячите са в готовата таблица vaucher_opiti (чисти я vaucherCron след ден).
   Новите таблици са brif_istoriya и brif_mrezha (migracii/2026-12-22-sigurnost.sql);
   без тях неплатеният бриф се презаписва както досега. */

import { broyach } from "./vaucher.js";

/* Нови номера на час от една мрежа. Истинският поток е до 17 брифа на ДЕН за целия
   сайт; 30 стигат и за мобилен оператор с общ адрес. Повторен опит със същия номер
   не се брои. */
export const BRIF_NA_MREZHA = 30;
/* Нови номера на ден общо — около 17 пъти над най-силния ден досега. */
export const BRIF_NA_DEN = 300;
/* Една серия напомняния (първо + второ) на имейл за толкова дни, колкото и поръчки да има. */
export const NAP_DNI = 30;
/* Напомняния на ден общо. Най-силният ден би дал до 34 (17 поръчки по две писма). */
export const NAP_NA_DEN = 100;
/* Втори разкази към една поръчка: колко се пазят (от всяка причина) и колко известяваме на ден. */
const ISTORIYA_MAX = 20, VTORI_NA_PORUCHKA = 3, VTORI_NA_DEN = 50;

const ZAPOCHNATA = /започната/;
const den = (iso) => iso.slice(0, 10);

/* "" = в тавана; „mrezha“ или „den“ = кой таван е минат. Мрежа над своя таван не яде
   от общия — един досадник да не спре напомнянията на всички останали. */
export async function tavanBrif(db, mrezha, iso) {
  if ((await broyach(db, "brif:" + mrezha, iso.slice(0, 13))) > BRIF_NA_MREZHA) return "mrezha";
  if ((await broyach(db, "brif:obshto", den(iso))) > BRIF_NA_DEN) return "den";
  return "";
}

/* Поръчка над тавана: ред с ok = 0 значи „не се напомня“ (виж napomniNeplateni), а
   „propusnato“ — „без автоматично демо“ (tools/odobrenie.mjs neplateni). Отговор под
   съобщението в Telegram пак може да поиска демо. Платената не се засяга от никое. */
export async function bezPoslednitsi(db, orderNo, email, iso) {
  const z = "над тавана за нови поръчки";
  try {
    await db.prepare("INSERT OR IGNORE INTO napomnyania (order_no, created_at, email, ok, error) VALUES (?,?,?,0,?)")
      .bind(orderNo, iso, email || null, z).run();
  } catch (e) { /* база без таблицата */ }
  try {
    await db.prepare("INSERT OR IGNORE INTO demota (order_no, status, email, greshka, created_at, updated_at) VALUES (?,'propusnato',?,?,?,?)")
      .bind(orderNo, email || null, z, iso, iso).run();
  } catch (e) { /* база без таблицата */ }
}

/* { platena, kupuvach } — kupuvach е имейлът от първото плащане („“ при ваучер или неплатена). */
export async function platenaLi(db, orderNo) {
  const s = await db.prepare("SELECT customer_email FROM sales WHERE order_no = ? ORDER BY id LIMIT 1").bind(orderNo).first();
  if (s) return { platena: true, kupuvach: chist(s.customer_email).toLowerCase() };
  try {
    return { platena: !!(await db.prepare("SELECT 1 FROM vaucheri WHERE izpolzvan_order = ? LIMIT 1").bind(orderNo).first()), kupuvach: "" };
  } catch (e) { return { platena: false, kupuvach: "" }; }
}

/* ============ Чий е вторият бриф ============ */

const chist = (v) => String(v === undefined || v === null ? "" : v).replace(/\s+/g, " ").trim();
export const imeylOt = (p) => chist(p && p.email).toLowerCase();
export function poletaOt(s) {
  try { const p = JSON.parse(s || "{}"); return p && typeof p === "object" ? p : {}; } catch (e) { return {}; }
}
/* Само това, от което се пише песента. Часът, рекламата и видът се менят и при същия текст. */
const SASHTINA = ["email", "phone", "ime", "name", "recipient", "relation", "povod", "event_date", "stilove", "ezik",
  "razkaz", "qualities", "jokes", "must_have", "avoid", "reference", "plan"];
export const edinSmisal = (a, b) => SASHTINA.every((k) => chist(a[k]) === chist(b[k]));

/* Същият човек ли праща? Стига едно: същият имейл; същата мрежа; същият телефон; същият
   разказ. Чужд, налучкал номера, не знае нито едно от тях. Разказът и телефонът са за
   истинския клиент, който поправя сгрешен имейл, докато телефонът му сменя адреса си. */
export function svoyE(star, nov, parvaMrezha, mrezha) {
  const e = imeylOt(star), r = chist(star.razkaz), t = chist(star.phone).replace(/\D/g, "");
  if (!e || e === imeylOt(nov)) return true;
  if (parvaMrezha && parvaMrezha === mrezha) return true;
  if (t.length >= 8 && t === chist(nov.phone).replace(/\D/g, "")) return true;
  return r.length >= 20 && r === chist(nov.razkaz);
}

/* Какво става с втори бриф за номер, който вече има бриф. Чиста функция.
     nishto     — няма какво да се пише (същото, или закъсняла „започната“ след готова)
     prezapis   — новият отива на мястото на стария, старият — в историята
     platena    — платена е: първият остава, новият отива в историята и при нас
     drug_imeyl — чужд имейл: първият остава, новият отива в историята и при нас
   k = { platena, kupuvach, parvaMrezha, mrezha, bezTablitsi } */
export function reshiPrezapis(starRed, telo, k) {
  const star = poletaOt(starRed.poleta);
  const starZap = ZAPOCHNATA.test(String(starRed.vid || "")), novZap = ZAPOCHNATA.test(String(telo.vid || ""));
  if (novZap && !starZap) return "nishto";
  const svoy = svoyE(star, telo, k.parvaMrezha, k.mrezha);
  if (k.platena) {
    /* Платил е, преди да пристигне готовият бриф: в базата е само „започната“. */
    if (starZap && !novZap && svoy) return "prezapis";
    /* В базата е разказ на друг човек (случайно еднакъв номер или нарочно зает), а този е от платилия. */
    if (k.kupuvach && imeylOt(telo) === k.kupuvach && imeylOt(star) !== k.kupuvach && !svoy) return "prezapis";
    return edinSmisal(star, telo) ? "nishto" : "platena";
  }
  if (svoy || k.bezTablitsi) return "prezapis";
  return "drug_imeyl";
}

/* ============ Историята ============ */

/* Мрежата (отпечатък, не адрес), от която е дошъл първият бриф. bezTablitsi = преди миграцията. */
export async function parvaMrezha(db, orderNo) {
  try {
    const r = await db.prepare("SELECT mrezha FROM brif_mrezha WHERE order_no = ?").bind(orderNo).first();
    return { parvaMrezha: (r && r.mrezha) || "", bezTablitsi: false };
  } catch (e) { return { parvaMrezha: "", bezTablitsi: true }; }
}
export async function pomniMrezha(db, orderNo, mrezha, iso) {
  try {
    await db.prepare("INSERT OR IGNORE INTO brif_mrezha (order_no, mrezha, created_at) VALUES (?,?,?)").bind(orderNo, mrezha, iso).run();
  } catch (e) { /* преди миграцията */ }
}

/* red = { vid, povod, stilove, ezik, razkaz, poleta }, както в briefs. Не хвърля. */
export async function vIstoriya(db, orderNo, prichina, red, iso) {
  try {
    await db.prepare(
      `INSERT INTO brif_istoriya (order_no, created_at, prichina, vid, povod, stilove, ezik, razkaz, poleta)
       SELECT ?,?,?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM brif_istoriya WHERE order_no = ? AND prichina = ?) < ?`
    ).bind(orderNo, iso, prichina, red.vid || null, red.povod || null, red.stilove || null, red.ezik || null,
           red.razkaz || null, red.poleta || null, orderNo, prichina, ISTORIYA_MAX).run();
    return true;
  } catch (e) {
    console.log("brif-istoriya не е записана", orderNo, String(e && e.message || e));
    return false;
  }
}

/* При плащане: чий разказ остава (22.12.2026). Номерът е случаен между 9000 на ден — двама
   клиенти могат да уцелят един и същ, а чужд може да го заеме нарочно. Тогава в briefs стои
   първият, а разказът на платилия е в историята. Тук се познава по имейла от плащането и се
   връща на мястото си. Вика се ПРЕДИ записа на продажбата и само за още неплатен номер.
   Връща "" — няма втори; „smenen“ — сменен е; „neyasno“ — има втори, но имейлът не помага. */
export async function izberiBrif(db, orderNo, kupuvach, iso) {
  try {
    const e = chist(kupuvach).toLowerCase();
    const l = (await db.prepare("SELECT * FROM brif_istoriya WHERE order_no = ? AND prichina = 'drug_imeyl' ORDER BY id DESC").bind(orderNo).all()).results || [];
    if (!l.length) return "";
    const b = await db.prepare("SELECT vid, povod, stilove, ezik, razkaz, poleta FROM briefs WHERE order_no = ?").bind(orderNo).first();
    if (b && e && imeylOt(poletaOt(b.poleta)) === e) return "";
    const n = e && l.find((r) => imeylOt(poletaOt(r.poleta)) === e);
    if (!b || !n || (await platenaLi(db, orderNo)).platena) return "neyasno";
    if (!(await vIstoriya(db, orderNo, "na_drug", b, iso))) return "neyasno";
    await db.prepare("UPDATE briefs SET vid = ?, povod = ?, stilove = ?, ezik = ?, razkaz = ?, poleta = ? WHERE order_no = ?")
      .bind(n.vid, n.povod, n.stilove, n.ezik, n.razkaz, n.poleta, orderNo).run();
    return "smenen";
  } catch (err) { return ""; }   /* преди миграцията или паднала база — продажбата не чака това */
}

/* Да известим ли за втори разказ — без да може някой да ни засипе. */
export async function izvestiZaVtori(db, orderNo, iso) {
  return (await broyach(db, "brif:vtori:" + orderNo, den(iso))) <= VTORI_NA_PORUCHKA &&
         (await broyach(db, "brif:vtori", den(iso))) <= VTORI_NA_DEN;
}
/* Чужди номера, пипани от една мрежа за час — над тавана вече не се и пазят. */
export async function mnogoChuzhdi(db, mrezha, iso) {
  return (await broyach(db, "brif:chuzhdi:" + mrezha, iso.slice(0, 13))) > BRIF_NA_MREZHA;
}

/* ============ Напомнянията ============ */

/* Писано ли е на този адрес за ДРУГА поръчка в последните NAP_DNI дни. */
export async function seriyaImaVeche(db, vtoro, email, orderNo, sega) {
  try {
    return !!(await db.prepare("SELECT 1 FROM " + (vtoro ? "napomnyania2" : "napomnyania") +
      " WHERE ok = 1 AND email = ? AND order_no <> ? AND created_at >= ? LIMIT 1")
      .bind(email, orderNo, new Date(sega.getTime() - NAP_DNI * 86400e3).toISOString()).first());
  } catch (e) { return false; }
}
export async function napomnyaniaDnes(db, sega) {
  let n = 0;
  for (const t of ["napomnyania", "napomnyania2", "napomnyania3"]) {
    try {
      const r = await db.prepare("SELECT COUNT(*) AS n FROM " + t + " WHERE ok = 1 AND created_at >= ?").bind(den(sega.toISOString())).first();
      n += Number(r && r.n) || 0;
    } catch (e) { /* база без таблицата */ }
  }
  return n;
}
