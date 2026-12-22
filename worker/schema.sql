-- Песента — база за е-бележките по чл. 52о и одиторския файл по Приложение №38
-- ---------------------------------------------------------------------------
-- Всички суми са в СТОТИНКИ (цели числа). Никъде float: 19,90 € по курс
-- 1,95583 дава 38,9210…, а закръгляването на дробни числа в JavaScript е
-- точно мястото, където одиторският файл би спрял да се връзва аритметично.

CREATE TABLE IF NOT EXISTS sales (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  -- Номер на документа по чл. 52о, ал. 1, т. 1. Същият номер стои и на
  -- фактурата — една последователност, за да няма два номера за една продажба.
  doc_n             INTEGER NOT NULL UNIQUE,
  doc_date          TEXT    NOT NULL,          -- YYYY-MM-DD, софийско време
  -- Часът влиза в QR кода по Приложение №18а. Пази се отделно, защото
  -- одиторският файл иска само датата, а баркодът иска дата И час.
  doc_time          TEXT    NOT NULL DEFAULT '00:00:00',   -- HH:MM:SS
  -- Уникален номер на клиентската поръчка (PSN-ГГММДД-XXXX)
  order_no          TEXT    NOT NULL,
  order_date        TEXT    NOT NULL,          -- YYYY-MM-DD
  customer_email    TEXT,
  customer_name     TEXT,
  -- Стока/услуга
  art_name          TEXT    NOT NULL,
  art_quant         INTEGER NOT NULL DEFAULT 1,
  art_price_st      INTEGER NOT NULL,          -- единична цена, стотинки
  vat_rate          INTEGER NOT NULL DEFAULT 0,
  vat_st            INTEGER NOT NULL DEFAULT 0,
  discount_st       INTEGER NOT NULL DEFAULT 0,
  total_st          INTEGER NOT NULL,          -- крайна сума след отстъпка
  -- Сумите в ЕВРОЦЕНТОВЕ, точно както ги дава Stripe. От 01.01.2026 еврото
  -- е основната валута в България, а и транзакцията реално се извършва в
  -- евро — затова тези колони са първоизточникът, а левовите се получават
  -- от тях по фиксирания курс, не обратното.
  subtotal_eur_c    INTEGER,
  discount_eur_c    INTEGER,
  total_eur_c       INTEGER,
  -- Начин на плащане по номенклатурата на схемата:
  --   4 = доставчик на платежни услуги (Stripe), 1 = без ППП (банков превод)
  paym              INTEGER NOT NULL,
  trans_n           TEXT,                      -- референтен номер на трансакцията (Stripe)
  proc_id           TEXT,                      -- Merchant ID (acct_…)
  -- Идемпотентност: Stripe праща един и същи webhook повторно при неуспех.
  -- UNIQUE тук е това, което пази от двойно издаден документ.
  stripe_event_key  TEXT    NOT NULL UNIQUE,
  -- Валутата, в която Stripe реално е таксувал. Пази се, защото Adaptive
  -- Pricing може да покаже касата в местната валута на купувача — тогава
  -- сумите НЕ са в евро и одиторският файл би излязъл грешен, ако това
  -- мине незабелязано. Очаквана стойност: eur.
  currency          TEXT,
  currency_warning  TEXT,
  -- Кога бележката е изпратена по имейл. NULL = още не е. Пази от повторно
  -- изпращане, ако Stripe ретрайва webhook-а, и показва при проверка кои
  -- продажби са останали без връчен документ.
  email_sent_at     TEXT,
  email_error       TEXT,
  created_at        TEXT    NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_sales_doc_date ON sales(doc_date);
CREATE INDEX IF NOT EXISTS idx_sales_event_key ON sales(stripe_event_key);
CREATE INDEX IF NOT EXISTS idx_sales_order_no ON sales(order_no);

CREATE TABLE IF NOT EXISTS refunds (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  order_no          TEXT    NOT NULL,
  amount_st         INTEGER NOT NULL,          -- левове, изведени по курса
  amount_eur_c      INTEGER,                   -- евроцентове от Stripe (първоизточник)
  refund_date       TEXT    NOT NULL,          -- YYYY-MM-DD, софийско време
  -- 2 = възстановяване по картата (както в пробния файл)
  r_paym            INTEGER NOT NULL DEFAULT 2,
  stripe_event_key  TEXT    NOT NULL UNIQUE,
  -- Кога клиентът е уведомен за връщането. Същата логика като при
  -- продажбите: провалът на писмото не проваля записа, но остава видим.
  email_sent_at     TEXT,
  email_error       TEXT,
  created_at        TEXT    NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_refunds_date ON refunds(refund_date);

-- Брояч за номерата на документите. Отделна таблица, а не MAX(doc_n)+1:
-- при едновременни плащания MAX() може да върне един и същи номер два пъти.
CREATE TABLE IF NOT EXISTS counters (
  name  TEXT    PRIMARY KEY,
  value INTEGER NOT NULL
);

-- 1011, за да е ПЪРВИЯТ издаден номер 1012 (показва се като 0000001012).
INSERT OR IGNORE INTO counters (name, value) VALUES ('doc_n', 1011);

-- Разказът на клиента, пристигнал ПРЕДИ плащането.
-- ---------------------------------------------------------------------------
-- Дотук брифът живееше само в имейл през FormSubmit. При бързата текстова
-- поръчка кодът праща клиента към касата дори когато изпращането се провали
-- (вж. коментара в text-order.js) — резултатът е платена поръчка без история,
-- за която никой не научава. Случи се на 31.08.2026 с PSN-260831-2447.
--
-- Ключът е order_no, а не автоматичен номер: същият номер пътува със Stripe
-- като client_reference_id, тоест продажбата и разказът се събират сами.
-- PRIMARY KEY дава и идемпотентност — повторно изпращане презаписва, не трупа.
CREATE TABLE IF NOT EXISTS briefs (
  order_no    TEXT PRIMARY KEY,
  created_at  TEXT NOT NULL,          -- ISO, момент на получаване
  vid         TEXT,                   -- бърза текстова / гласова / пълна форма
  povod       TEXT,
  stilove     TEXT,
  ezik        TEXT,
  razkaz      TEXT,                   -- същината: историята с думите на клиента
  -- Целият пратен обект като JSON. Полетата горе са за четене на око; това е
  -- за всичко, което формата добави по-късно и схемата още не знае.
  poleta      TEXT
);

CREATE INDEX IF NOT EXISTS idx_briefs_created ON briefs(created_at);

-- Състояние на поръчката, отмятано от админ панела.
-- ---------------------------------------------------------------------------
-- Базата знаеше платена ли е поръчката, има ли разказ и тръгнала ли е
-- бележката — но не и дали ПЕСЕНТА е доставена. Това е единственото, което
-- не може да се изведе автоматично: изпращането става на ръка.
--   ALTER TABLE sales ADD COLUMN delivered_at TEXT;   -- ISO, NULL = още не
--   ALTER TABLE sales ADD COLUMN note         TEXT;   -- свободна бележка
--   ALTER TABLE sales ADD COLUMN page_url     TEXT;   -- страницата на песента; накъде води QR-ът на картичката (11.09.2026)

-- Напомняне до неплатила поръчка (13.10.2026). По един ред на поръчка — и при
-- пратено писмо, и когато е пропуснато (error казва защо), за да не се гледа пак.
CREATE TABLE IF NOT EXISTS napomnyania (
  order_no    TEXT PRIMARY KEY,
  created_at  TEXT NOT NULL,
  email       TEXT,
  ok          INTEGER NOT NULL DEFAULT 0,
  error       TEXT
);

-- Второто напомняне (около 24 часа след брифа), от 18.11.2026. Същите колони.
CREATE TABLE IF NOT EXISTS napomnyania2 (
  order_no    TEXT PRIMARY KEY,
  created_at  TEXT NOT NULL,
  email       TEXT,
  ok          INTEGER NOT NULL DEFAULT 0,
  error       TEXT
);
-- 22.12.2026: „писано ли е на този имейл за друга поръчка“ (brif.js, една серия за 30 дни).
CREATE INDEX IF NOT EXISTS idx_napomnyania_email ON napomnyania(email, created_at);
CREATE INDEX IF NOT EXISTS idx_napomnyania2_email ON napomnyania2(email, created_at);

-- Анонимни събития от сайта (14.10.2026): натискания, пускания, отворена форма.
-- Без IP, без браузър, без номер на посетител — само име, страница и кратко пояснение.
CREATE TABLE IF NOT EXISTS sabitiya (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT NOT NULL,
  ime TEXT NOT NULL,
  stranica TEXT,
  detail TEXT
);
CREATE INDEX IF NOT EXISTS sabitiya_ts ON sabitiya (ts);

-- Ваучер за песен (15.10.2026). Купувачът попълва формата → ред „chaka“ (POST /vaucher/nov);
-- платеният webhook го прави „aktiven“ с кода, В СЪЩИЯ batch с реда в sales; осребряването
-- го прави „izpolzvan“ атомарно. Осребрената поръчка НЕ влиза в sales (не е нова продажба,
-- не отива в одиторския файл) — доставката ѝ се отбелязва тук (delivered_at, page_url).
CREATE TABLE IF NOT EXISTS vaucheri (
  ref              TEXT PRIMARY KEY,          -- VCH-ГГММДД-NNNN (client_reference_id в Stripe)
  kod              TEXT,                      -- KRASI-SERENADA-7KQ9X, показваният вид
  kod_norm         TEXT UNIQUE,               -- главни, само A-Z0-9; по него се търси
  status           TEXT NOT NULL DEFAULT 'chaka',   -- chaka | aktiven | izpolzvan | otmenen
  ot_kogo          TEXT,
  za_kogo          TEXT,
  poslanie         TEXT,
  email            TEXT,                      -- от формата; писмото отива на имейла от Stripe
  faktura          TEXT,                      -- JSON {ime, adres, eik?} или NULL
  bez_danni        INTEGER NOT NULL DEFAULT 0, -- 1 = платен без ред от формата (кодът е PODARAK-…)
  created_at       TEXT NOT NULL,
  platen_at        TEXT,
  stripe_session   TEXT,                      -- cs_… — връзката с sales.stripe_event_key ('cs:' + това)
  pismo_at         TEXT,                      -- кога писмото (бележка + ваучер) е тръгнало
  pismo_opiti      INTEGER NOT NULL DEFAULT 0,
  pismo_greshka    TEXT,
  izpolzvan_at     TEXT,
  izpolzvan_order  TEXT,                      -- PSN-… на осребрената поръчка
  otmenen_at       TEXT,
  delivered_at     TEXT,                      -- доставена ли е песента по осребрения ваучер
  page_url         TEXT
);
CREATE INDEX IF NOT EXISTS idx_vaucheri_status ON vaucheri(status, created_at);
CREATE INDEX IF NOT EXISTS idx_vaucheri_session ON vaucheri(stripe_session);
CREATE INDEX IF NOT EXISTS idx_vaucheri_order ON vaucheri(izpolzvan_order);

-- Ограничение на проверките/осребряванията: по IP-хеш (SHA-256 на IP + сол), по часове.
-- IP-то не се пази. Cron-ът трие редовете след ден.
CREATE TABLE IF NOT EXISTS vaucher_opiti (
  ip_hash  TEXT NOT NULL,
  chas     TEXT NOT NULL,                     -- ГГГГ-ММ-ДДTЧЧ (UTC)
  broi     INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (ip_hash, chas)
);

-- Миграция на живата база (НЕ е пускана; пуска се с „да“ от Мирослав, ПРЕДИ deploy).
-- --command, не --file (с --file D1 дава Auth 10000). Всичко е IF NOT EXISTS — безопасно е
-- и при повторно пускане. Командите са по една на ред:
--   npx wrangler d1 execute pesenta-nap --remote --command "CREATE TABLE IF NOT EXISTS vaucheri (ref TEXT PRIMARY KEY, kod TEXT, kod_norm TEXT UNIQUE, status TEXT NOT NULL DEFAULT 'chaka', ot_kogo TEXT, za_kogo TEXT, poslanie TEXT, email TEXT, faktura TEXT, bez_danni INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL, platen_at TEXT, stripe_session TEXT, pismo_at TEXT, pismo_opiti INTEGER NOT NULL DEFAULT 0, pismo_greshka TEXT, izpolzvan_at TEXT, izpolzvan_order TEXT, otmenen_at TEXT, delivered_at TEXT, page_url TEXT)"
--   npx wrangler d1 execute pesenta-nap --remote --command "CREATE INDEX IF NOT EXISTS idx_vaucheri_status ON vaucheri(status, created_at); CREATE INDEX IF NOT EXISTS idx_vaucheri_session ON vaucheri(stripe_session); CREATE INDEX IF NOT EXISTS idx_vaucheri_order ON vaucheri(izpolzvan_order)"
--   npx wrangler d1 execute pesenta-nap --remote --command "CREATE TABLE IF NOT EXISTS vaucher_opiti (ip_hash TEXT NOT NULL, chas TEXT NOT NULL, broi INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (ip_hash, chas))"
-- Връщане: DROP TABLE vaucher_opiti; DROP TABLE vaucheri; (само ако няма платени ваучери!)

-- Отказ от договора по чл. 52а ЗЗП (03.11.2026, otkaz.js). Пази се и заявлението, и
-- какво е направила системата — доказателството, че е подадено и потвърдено навреме.
-- Записът се прави ПРЕДИ всичко друго (deystvie = priet), после се допълва.
CREATE TABLE IF NOT EXISTS otkazi (
  id               TEXT PRIMARY KEY,          -- OTK-ГГММДД-NNNN
  created_at       TEXT NOT NULL,             -- сървърното време на подаване (ISO, UTC)
  ime              TEXT NOT NULL,
  nomer            TEXT NOT NULL,             -- както е въведен: код, VCH-… или PSN-…
  email            TEXT NOT NULL,             -- каналът за потвърждението
  vaucher_ref      TEXT,
  v_status         TEXT,                      -- статус на ваучера в момента на подаването
  deystvie         TEXT NOT NULL DEFAULT 'priet', -- priet | otmenen | izpolzvan | veche_otmenen | sled_sroka | drug_imeyl | pesen | nenameren | greshka
  pismo_at         TEXT,                      -- кога тръгна потвърждението до клиента
  pismo_opiti      INTEGER NOT NULL DEFAULT 0,
  pismo_greshka    TEXT,
  izvestie_at      TEXT                       -- кога тръгна известието до нас
);
CREATE INDEX IF NOT EXISTS idx_otkazi_created ON otkazi(created_at);
CREATE INDEX IF NOT EXISTS idx_otkazi_email ON otkazi(email, created_at);   -- 22.12.2026, таваните в otkaz.js
-- В D1 (еднократно, ПРЕДИ deploy на Worker-а — без таблицата отказът връща грешка):
--   npx wrangler d1 execute pesenta-nap --remote --command "CREATE TABLE IF NOT EXISTS otkazi (id TEXT PRIMARY KEY, created_at TEXT NOT NULL, ime TEXT NOT NULL, nomer TEXT NOT NULL, email TEXT NOT NULL, vaucher_ref TEXT, v_status TEXT, deystvie TEXT NOT NULL DEFAULT 'priet', pismo_at TEXT, pismo_opiti INTEGER NOT NULL DEFAULT 0, pismo_greshka TEXT, izvestie_at TEXT); CREATE INDEX IF NOT EXISTS idx_otkazi_created ON otkazi(created_at)"
-- Връщане: DROP TABLE otkazi; (заявленията са доказателство — първо ги изнеси)

-- Магнитите — безплатен гайд срещу имейл (11.11.2026, magnit.js). Записът се прави ПРЕДИ
-- писмото, за да не се губи имейл, ако Brevo откаже. marketing = 1 само при отметнато
-- съгласие за още писма (отделно от гайда). IP-то не се пази — отпечатък с сол.
CREATE TABLE IF NOT EXISTS magnit_zapisi (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  magnit        TEXT NOT NULL,             -- ключът от MAGNITI, напр. koleda-9
  email         TEXT NOT NULL,
  marketing     INTEGER NOT NULL DEFAULT 0, -- 1 = съгласен за още писма
  ip_hash       TEXT NOT NULL,
  ot            TEXT,                      -- страница и utm, без лични данни
  created_at    TEXT NOT NULL,
  pismo_at      TEXT,                      -- кога тръгна писмото с гайда
  pismo_greshka TEXT,
  otpisan_at    TEXT                       -- поискал е да не му пишем повече
);
CREATE INDEX IF NOT EXISTS idx_magnit_ip ON magnit_zapisi(ip_hash, created_at);
CREATE INDEX IF NOT EXISTS idx_magnit_email ON magnit_zapisi(email, magnit, created_at);
-- В D1 (еднократно, ПРЕДИ deploy — без таблицата /magnit връща грешка):
--   npx wrangler d1 execute pesenta-nap --remote --command "CREATE TABLE IF NOT EXISTS magnit_zapisi (id INTEGER PRIMARY KEY AUTOINCREMENT, magnit TEXT NOT NULL, email TEXT NOT NULL, marketing INTEGER NOT NULL DEFAULT 0, ip_hash TEXT NOT NULL, ot TEXT, created_at TEXT NOT NULL, pismo_at TEXT, pismo_greshka TEXT, otpisan_at TEXT); CREATE INDEX IF NOT EXISTS idx_magnit_ip ON magnit_zapisi(ip_hash, created_at); CREATE INDEX IF NOT EXISTS idx_magnit_email ON magnit_zapisi(email, magnit, created_at)"
-- Връщане: DROP TABLE magnit_zapisi; (имейлите са със съгласие — първо ги изнеси)

-- Одобрение на песента през Telegram (28.11.2026). По един ред на поръчка.
-- Задачата на компютъра пише текста, генерира в Suno и прави илюстрацията;
-- ботът @pesenta_odobrenie_bot праща двете версии; Мирослав избира с бутон;
-- след второто натискане („Изпрати“) Worker-ът праща писмото през Brevo.
-- status: chaka_izbor → izbrana → chaka_izprashtane → izpratena
--         (+ nanovo, otkaz, rachna, greshka)
CREATE TABLE IF NOT EXISTS odobrenia (
  order_no        TEXT PRIMARY KEY,
  status          TEXT NOT NULL,
  suno_v1         TEXT,                      -- id на клипа в Suno, версия 1
  suno_v2         TEXT,                      -- версия 2
  izbrana         INTEGER,                   -- 1 или 2, след натискането
  tekst           TEXT,                      -- текстът за клиента (не този за Suno)
  kie_task        TEXT,                      -- taskId на илюстрацията в KIE
  kie_prompt      TEXT,                      -- промптът, показан в Telegram
  ilyustracia_r2  TEXT,                      -- ключ в R2
  mp3_r2          TEXT,                      -- ключ в R2 на изчистеното MP3 (след сваляне)
  page_url        TEXT,                      -- страницата на песента, когато е готова
  tg_msg1         INTEGER,                   -- message_id на съобщението с версиите
  tg_msg2         INTEGER,                   -- message_id на съобщението „Изпрати“
  opiti           INTEGER NOT NULL DEFAULT 1, -- колко пъти е генерирано в Suno
  krediti_suno    INTEGER,
  krediti_kie     REAL,
  brevo_id        TEXT,                      -- messageId от Brevo след пращане
  greshka         TEXT,
  created_at      TEXT NOT NULL,
  updated_at      TEXT NOT NULL,
  izbrano_at      TEXT,
  izprateno_at    TEXT,
  -- Бележки от Мирослав за следващото генериране (отговор в Telegram, текст или глас).
  -- По един ред на опит: „[опит N] …“. На живо: ALTER TABLE odobrenia ADD COLUMN … (28.11.2026).
  belezhka        TEXT,
  belezhka_at     TEXT,
  -- 07.12.2026: бележките се трупат („[време|опит N|състояние] текст“) и се приемат на всеки
  -- етап. Нови са тези след belezhka_vidyana_at. zapazeni: JSON списък с версии, които остават,
  -- когато към поръчката се прави още песен. predi_status: състоянието преди заключването.
  -- На живо: три пъти ALTER TABLE odobrenia ADD COLUMN …; връщане: DROP COLUMN.
  belezhka_vidyana_at TEXT,
  zapazeni        TEXT,
  predi_status    TEXT,
  -- 10.12.2026: видеото към песента. Състояния: video_render (чака стража), chaka_video,
  -- video_ok. video_versia: колко видеа са пратени за преглед; video_listove: платени листове в KIE.
  -- На жива база (преди wrangler deploy):
  --   ALTER TABLE odobrenia ADD COLUMN video_versia INTEGER;
  --   ALTER TABLE odobrenia ADD COLUMN video_listove INTEGER;
  video_versia    INTEGER,
  video_listove   INTEGER
);
CREATE INDEX IF NOT EXISTS idx_odobrenia_status ON odobrenia(status);
-- В D1 (еднократно): командата е в log.md на THIRD BRAIN от 28.11.2026.
-- Връщане: DROP TABLE odobrenia; (празна е, докато веригата не тръгне)

-- Демо за НЕПЛАТЕНА поръчка (07.12.2026): припевът (до 30 s) + писмо с код за 10 %,
-- след одобрение в Telegram. Отделно от odobrenia, за да не пречи на веригата на платените.
-- status: generira | chaka_odobrenie | prashta | izprateno | spryano | platena | propusnato | greshka
-- Пише се от tools/odobrenie.mjs (demo-*) и от worker/src/telegram.js (бутоните dprati / dspri).
-- Платена по-късно поръчка взима оттук двете версии в Suno, за да не се генерира втори път.
CREATE TABLE IF NOT EXISTS demota (
  order_no      TEXT PRIMARY KEY,
  status        TEXT NOT NULL,
  email         TEXT,                      -- имейлът от брифа (за „едно демо на адрес“)
  token         TEXT,                      -- 16 hex: demo/<токен>.mp3 / .json / .pismo.json в R2
  zaglavie      TEXT,
  tekst         TEXT,                      -- текстът за клиента
  suno_v1       TEXT,
  suno_v2       TEXT,
  izbrana       INTEGER,                   -- от коя версия е изрязан припевът (1 или 2)
  kod           TEXT,                      -- PESEN10 / PESENVIDEO10
  krediti_suno  INTEGER,
  tg_msg        INTEGER,
  brevo_id      TEXT,
  greshka       TEXT,
  created_at    TEXT NOT NULL,
  updated_at    TEXT NOT NULL,
  izprateno_at  TEXT,
  -- 09.12.2026: бележки от Telegram и към неплатените (като в odobrenia), „Пробвай пак“.
  -- Нови състояния: iskano (Мирослав иска демо), padna (готово, не е стигнало до Telegram),
  -- povtori (натиснат е „Пробвай пак“).
  belezhka             TEXT,               -- редове „[<време ISO>|опит 1|<състояние>] текст“
  belezhka_at          TEXT,
  belezhka_vidyana_at  TEXT,               -- докъде автоматът е чел
  predi_status         TEXT                -- състоянието преди ключалката generira
);
CREATE INDEX IF NOT EXISTS idx_demota_status ON demota(status);
-- Връщане: DROP TABLE demota;
-- На жива база от преди 09.12.2026:
--   ALTER TABLE demota ADD COLUMN belezhka TEXT;
--   ALTER TABLE demota ADD COLUMN belezhka_at TEXT;
--   ALTER TABLE demota ADD COLUMN belezhka_vidyana_at TEXT;
--   ALTER TABLE demota ADD COLUMN predi_status TEXT;
-- Назад: ALTER TABLE demota DROP COLUMN <име>;

-- 22.12.2026: адреси, на които сайтът не праща напомняния за неплатена поръчка (виж bezPisma в index.js).
-- Адресите стоят само в D1, не в репото.
CREATE TABLE IF NOT EXISTS bez_pisma (email TEXT PRIMARY KEY, created_at TEXT NOT NULL, prichina TEXT);
-- Връщане: DROP TABLE bez_pisma;

-- 22.12.2026, сигурност (src/brif.js; отделно и в migracii/2026-12-22-sigurnost.sql).
-- Втори разкази към поръчка, която вече има такъв. prichina:
--   prezapisan — старият текст, когато същият клиент го е сменил преди плащане
--   platena    — нов текст за вече ПЛАТЕНА поръчка; в briefs остава първият
--   drug_imeyl — нов текст с друг имейл за неплатена; в briefs остава първият
--   vaucher    — старият текст, когато номерът е осребрен с ваучер
--   na_drug    — текстът на друг човек със същия номер, сменен при плащането с този на платилия
-- Преглед: SELECT created_at, prichina, razkaz, poleta FROM brif_istoriya WHERE order_no = 'PSN-…';
CREATE TABLE IF NOT EXISTS brif_istoriya (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  order_no    TEXT NOT NULL,
  created_at  TEXT NOT NULL,
  prichina    TEXT NOT NULL,
  vid         TEXT,
  povod       TEXT,
  stilove     TEXT,
  ezik        TEXT,
  razkaz      TEXT,
  poleta      TEXT
);
CREATE INDEX IF NOT EXISTS idx_brif_istoriya_order ON brif_istoriya(order_no, prichina);
-- Мрежата, от която е дошъл първият бриф: SHA-256 на адреса + сол, не самият адрес. По нея се
-- познава клиент, който поправя имейла си. Cron-ът трие редовете след 7 дни.
CREATE TABLE IF NOT EXISTS brif_mrezha (
  order_no    TEXT PRIMARY KEY,
  mrezha      TEXT NOT NULL,
  created_at  TEXT NOT NULL
);
-- Връщане: DROP TABLE brif_mrezha; DROP TABLE brif_istoriya;

-- Писмото на другия ден след откъса (src/sled-demo.js). Таблицата е и ключът: без нея не тръгва нищо.
CREATE TABLE IF NOT EXISTS napomnyania3 (order_no TEXT PRIMARY KEY, created_at TEXT NOT NULL, email TEXT, ok INTEGER NOT NULL DEFAULT 0, error TEXT);
CREATE INDEX IF NOT EXISTS idx_napomnyania3_email ON napomnyania3(email, created_at);
-- Спиране: DROP TABLE napomnyania3;
