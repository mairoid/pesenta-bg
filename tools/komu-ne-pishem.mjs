#!/usr/bin/env node
// Преди ръчна кампания (22.12.2026): кои от списъка НЕ бива да получат писмо.
//   node tools/komu-ne-pishem.mjs <списък с номера PSN-…>       печата само номера и причина, без имейли
// Защо: второто напомняне и писмото след откъса обещават „повече няма да ти пишем за тази поръчка“,
// а на 22.12 поне 18 души с това обещание получиха и писмото с 20 %. Код 1 = има такива в списъка.
import fs from "node:fs";
import { execSync } from "node:child_process";
const f = process.argv[2];
if (!f) { console.error("node tools/komu-ne-pishem.mjs <файл с номера>"); process.exit(2); }
const spisak = new Set(fs.readFileSync(f, "utf8").match(/PSN-\d{6}-\d{4}/g) || []);
if (!spisak.size) { console.error("няма номера във файла"); process.exit(2); }
const em = "lower(trim(json_extract(b.poleta,'$.email')))";
const sql = "SELECT order_no, 'обещано: повече няма да пишем (второто напомняне)' p FROM napomnyania2 WHERE ok=1 " +
  "UNION SELECT order_no, 'обещано: последно писмо (след откъса)' FROM napomnyania3 WHERE ok=1 " +
  "UNION SELECT b.order_no, 'клиентът не иска писма' FROM briefs b JOIN bez_pisma z ON z.email=" + em + " " +
  "UNION SELECT order_no, 'платена' FROM sales";
const iz = execSync('npx wrangler d1 execute pesenta-nap --remote --json --command "' + sql.replace(/\$/g, process.platform === "win32" ? "$" : "\\$") + '"',
  { cwd: new URL("../worker", import.meta.url), encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
const losho = JSON.parse(iz.slice(iz.indexOf("[")))[0].results.filter((r) => spisak.has(r.order_no));
for (const r of losho) console.log(r.order_no + "  " + r.p);
console.log(spisak.size + " в списъка, " + new Set(losho.map((r) => r.order_no)).size + " да се извадят");
process.exit(losho.length ? 1 : 0);
