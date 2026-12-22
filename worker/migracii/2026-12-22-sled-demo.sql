-- Писмото на другия ден след откъса (src/sled-demo.js). Таблицата е и ключът: без нея не тръгва нищо.
CREATE TABLE IF NOT EXISTS napomnyania3 (order_no TEXT PRIMARY KEY, created_at TEXT NOT NULL, email TEXT, ok INTEGER NOT NULL DEFAULT 0, error TEXT);
CREATE INDEX IF NOT EXISTS idx_napomnyania3_email ON napomnyania3(email, created_at);
-- Спиране: DROP TABLE napomnyania3;
