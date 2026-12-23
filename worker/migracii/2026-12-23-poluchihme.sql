-- Писмото „Получихме историята“ (worker/src/poluchihme.js). Таблицата е и ключът: има ли я, писмото тръгва.
CREATE TABLE IF NOT EXISTS poluchihme (order_no TEXT PRIMARY KEY, created_at TEXT NOT NULL, email TEXT NOT NULL, ok INTEGER NOT NULL DEFAULT 0, error TEXT, varnat_at TEXT);
-- Изключване: DROP TABLE poluchihme;
