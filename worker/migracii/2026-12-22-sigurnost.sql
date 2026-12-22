-- Сигурност, 22.12.2026 (одит П2 и П3; виж src/brif.js). Само добавя, безопасно е и повторно.
-- Пуска се ПРЕДИ deploy. Кодът работи и без нея (вторият бриф се презаписва както досега), а
-- старият код работи и с нея (не познава таблиците). В D1 с --command, не с --file (дава Auth 10000).
CREATE TABLE IF NOT EXISTS brif_istoriya (id INTEGER PRIMARY KEY AUTOINCREMENT, order_no TEXT NOT NULL, created_at TEXT NOT NULL, prichina TEXT NOT NULL, vid TEXT, povod TEXT, stilove TEXT, ezik TEXT, razkaz TEXT, poleta TEXT);
CREATE INDEX IF NOT EXISTS idx_brif_istoriya_order ON brif_istoriya(order_no, prichina);
CREATE TABLE IF NOT EXISTS brif_mrezha (order_no TEXT PRIMARY KEY, mrezha TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_napomnyania_email ON napomnyania(email, created_at);
CREATE INDEX IF NOT EXISTS idx_napomnyania2_email ON napomnyania2(email, created_at);
CREATE INDEX IF NOT EXISTS idx_otkazi_email ON otkazi(email, created_at);
-- Връщане: DROP TABLE brif_mrezha; DROP TABLE brif_istoriya; (в историята има разкази на клиенти — първо ги прегледай)
