// Минава формата с плочки като клиент в истински Chrome (22.12.2026): node tools/forma-proba.mjs [de en bg …]
// НИЩО не излиза навън: всяка заявка извън 127.0.0.1 се прихваща и записва тук, вкл. касата.
import { spawn } from "node:child_process";
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const R = path.resolve(import.meta.dirname, "..");
const VID = { ".html": "text/html;charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const srv = http.createServer((q, o) => {
  let f = path.join(R, decodeURIComponent(q.url.split("?")[0])); if (f.endsWith(path.sep)) f += "index.html";
  if (!f.startsWith(R) || !fs.existsSync(f)) { o.writeHead(404); return o.end(); }
  o.writeHead(200, { "Content-Type": VID[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(o);
});
await new Promise((r) => srv.listen(0, "127.0.0.1", r));
const B = process.env.ZHIVO || "http://127.0.0.1:" + srv.address().port;   /* ZHIVO=https://pesenta.bg — живият сайт; поръчките пак се прихващат */
const prof = fs.mkdtempSync(path.join(os.tmpdir(), "forma-proba-"));
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + prof, "--no-first-run", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
process.on("exit", () => ch.kill());
const wsu = await new Promise((r) => { let t = ""; ch.stderr.on("data", (d) => { t += d; const m = t.match(/ws:\/\/\S+/); if (m) r(m[0]); }); });
const ws = new WebSocket(wsu); await new Promise((r) => ws.onopen = r);
let n = 0; const chaka = new Map(); let navan = [], greshki = [];
const prati = (method, params = {}, sessionId) => new Promise((r, x) => { chaka.set(++n, [r, x]); ws.send(JSON.stringify({ id: n, method, params, sessionId })); });
let S;
ws.onmessage = async (m) => {
  const d = JSON.parse(m.data);
  if (d.id) { const [r, x] = chaka.get(d.id); chaka.delete(d.id); return d.error ? x(new Error(d.error.message)) : r(d.result); }
  if (d.method === "Runtime.exceptionThrown") greshki.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
  if (d.method === "Fetch.requestPaused") {
    const { requestId, request } = d.params;
    if (request.url.startsWith(B + "/") && request.method === "GET") return prati("Fetch.continueRequest", { requestId }, d.sessionId).catch(() => {});
    const telo = request.postData || (request.postDataEntries || []).map((e) => Buffer.from(e.bytes || "", "base64").toString()).join("");
    navan.push({ url: request.url, method: request.method, telo });
    prati("Fetch.fulfillRequest", { requestId, responseCode: 200, responseHeaders: [{ name: "Access-Control-Allow-Origin", value: "*" }, { name: "Access-Control-Allow-Headers", value: "*" }, { name: "Content-Type", value: /\/kasa\/|stripe/.test(request.url) ? "text/html" : d.params.resourceType === "Script" ? "text/javascript" : "application/json" }], body: Buffer.from(/\/kasa\/|stripe/.test(request.url) ? "<title>KASA</title>" : d.params.resourceType === "Script" ? "" : '{"ok":true,"success":"true"}').toString("base64") }, d.sessionId).catch(() => {});
  }
};
const spi = (ms) => new Promise((r) => setTimeout(r, ms));
async function tab() {
  const { browserContextId } = await prati("Target.createBrowserContext");
  const { targetId } = await prati("Target.createTarget", { url: "about:blank", browserContextId });
  S = (await prati("Target.attachToTarget", { targetId, flatten: true })).sessionId;
  await prati("Fetch.enable", { patterns: [{ urlPattern: "*" }] }, S); await prati("Runtime.enable", {}, S); await prati("Page.enable", {}, S);
  await prati("Emulation.setDeviceMetricsOverride", { width: 375, height: 812, deviceScaleFactor: 2, mobile: true }, S);
  navan = []; greshki = [];
}
const js = async (e) => { const r = await prati("Runtime.evaluate", { expression: e, awaitPromise: true, returnByValue: true }, S); if (r.exceptionDetails) throw new Error(e + " → " + r.exceptionDetails.exception?.description); return r.result.value; };
const otvori = async (u) => { await prati("Page.navigate", { url: B + u }, S); await spi(1200); };
const stapka = () => js(`+[...document.querySelectorAll(".wizard-step")].find(e=>e.offsetParent)?.dataset.step`);
const klik = async (sel) => { await js(`document.querySelector(${JSON.stringify(sel)}).click()`); await spi(450); };
const pishi = (sel, v) => js(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});e.value=${JSON.stringify(v)};e.dispatchEvent(new Event("input",{bubbles:true}));e.dispatchEvent(new Event("change",{bubbles:true}))})()`);
const snimka = async (f) => { if (!process.env.SNIMKI) return; const r = await prati("Page.captureScreenshot", { format: "png" }, S); fs.writeFileSync(path.join(process.env.SNIMKI, f), Buffer.from(r.data, "base64")); };
let losho = 0; const ok = (u, t, dop = "") => { if (!u) losho++; console.log((u ? "  ✓ " : "  ✗ ") + t + (u ? "" : "  " + dop)); };
const brifove = () => navan.filter((x) => /\/brief/.test(x.url)).map((x) => JSON.parse(x.telo));

let povod;
const POVOD = (z) => ["ar", "pt-br"].includes(z) ? "Рожден ден" : "Свети Валентин";   /* там 14 февруари го няма във формата */
async function popalni(z, istoria, ime = "Jürgen") {
  await otvori(`/${z === "bg" ? "poruchay" : z + "/order"}.html?za=polovinka&povod=${encodeURIComponent(POVOD(z))}`);
  const vid = [];
  for (let i = 0; i < 14; i++) {
    const s = await stapka(); vid.push(s); if (s === 3) povod = await js(`document.querySelector("#occasion-chips .selected")?.dataset.value`); await snimka(`${z}-${s}.png`);
    const sir = await js("document.documentElement.scrollWidth"); if (sir > 375) ok(false, `екран ${s} прелива`, sir);
    const vun = await js(`[...document.querySelectorAll(".wizard-step.current .tile, .wizard-step.current .tile .lb")].filter(e=>e.offsetParent&&(e.getBoundingClientRect().right>365||e.getBoundingClientRect().left<10||e.scrollWidth>e.clientWidth+1&&e.clientWidth)).map(e=>e.textContent.trim())`);
    if (vun.length) ok(false, `екран ${s}: плочки извън екрана`, vun.join(", "));
    if (s === 9) break;
    if (s === 2) await pishi("#recipient", ime);
    if (s === 6) await js(`document.querySelector("#style-chips .chip").click()`);
    if (s === 7 && istoria) await pishi("#story", istoria);
    if (s === 4) { await klik("#mood-chips .chip"); if (await stapka() !== 4) continue; }
    await klik("#btn-next");
  }
  return vid;
}
for (const z of process.argv.slice(2).length ? process.argv.slice(2) : ["de", "en", "bg"]) {
  const drug = z !== "bg" && z !== "en", Z = z.toUpperCase();
  console.log("\n" + z + ": плащане"); await tab();
  const v = await popalni(z, "Wir haben uns 2009 beim Tanzen kennengelernt. Er singt immer falsch.");
  ok(v.at(-1) === 9, "стига до последния екран (" + v.join(",") + ")");
  ok(povod === POVOD(z), "поводът от страницата е избран", povod);
  if (drug) {
    const kir = await js(`[...document.querySelectorAll("body *")].filter(e=>!["SCRIPT","OPTION","STYLE"].includes(e.tagName)&&!e.closest("#review-box[hidden]")).flatMap(e=>[...e.childNodes].filter(c=>c.nodeType===3&&/[а-яА-Я]/.test(c.data)&&!/БАУФИЗИК/.test(c.data)).map(c=>c.data.trim()))`);
    ok(["ru", "uk"].includes(z) || !kir.length, "няма български текст", JSON.stringify(kir));
  }
  await pishi("#cust-email", "proba@example.com");
  if (drug) { await klik("#btn-next"); ok(await stapka() === 9 && !navan.some((x) => /kasa/.test(x.url)), "без отметка плащането спира"); await js(`document.querySelector("#consent").checked=true`); }
  else await js(`(()=>{const c=document.querySelector("#consent");if(c)c.checked=true;const i=document.querySelector("#cust-name");if(i)i.value="Проба"})()`);
  navan = navan.filter((x) => !/brief/.test(x.url)); await klik("#btn-next"); await spi(1500);
  const b = brifove().at(-1), k = navan.find((x) => /\/kasa\/|stripe\.com/.test(x.url));
  ok(b && b.vid.startsWith("пълна форма" + (z === "bg" ? "" : ` (${Z})`)), "вид в брифа: " + b?.vid);
  ok(b && JSON.stringify(b).includes(POVOD(z)), "поводът е в брифа"); console.log("    език " + b?.ezik + ", стил " + (b?.stil ?? b?.stilove));
  ok(k && (drug ? k.url.includes("/kasa/pesen?") && k.url.includes("locale=" + z) : true), "каса: " + k?.url.replace(/proba\S*?(&|$)/, "…$1"));
  ok(k && b && k.url.includes(b.order_no || b.orderNo || b.nomer), "номерът в касата е същият");
  ok(!greshki.length, "без грешки в конзолата", greshki.join("\n"));

  {   /* „назад“ от касата (22.12.2026): предложението за откъс, само bg и en */
    console.log(z + ": назад от касата"); const nomer = b?.order_no;
    await js("history.back()").catch(() => {}); await spi(2500);
    const vizh = () => js(`(()=>{const e=document.querySelector("#sled-kasa");return !!e&&!!e.offsetParent})()`), dolu = () => js(`!!document.querySelector("#btn-otkas").offsetParent`);
    ok(await stapka() === 9 && await js(`document.querySelector("#cust-email").value`) === "proba@example.com", "последният екран, с имейла");
    if (drug) { ok(!(await vizh()) && await dolu(), "другите езици: старият бутон"); }
    else {
      ok(await vizh() && !(await dolu()), "предложението се вижда, бутонът долу е скрит"); await snimka(z + "-sled-kasa.png");
      await js(`window.dispatchEvent(new PageTransitionEvent("pageshow",{persisted:true}))`); ok(await js(`document.querySelectorAll("#sled-kasa").length`) === 1, "от кеша на Safari: едно, не две");
      await klik("#btn-back"); ok(!(await dolu()), "на екран 8 го няма"); await klik("#btn-next"); ok(await vizh(), "пак на 9 — вижда се");
      if (z === "en") await js(`document.querySelector("#consent").checked=true`);
      navan = []; await klik("#sled-kasa-btn"); await spi(1200); const o2 = brifove().at(-1);
      ok(o2 && /иска откъс · след касата$/.test(o2.vid) && o2.order_no === nomer, "откъс със същия номер: " + o2?.vid);
      ok(await js(`!document.querySelector("#otkas-gotovo").hidden`), "екранът „получихме“");
      await tab(); await popalni(z, "Eine Geschichte, die bleibt."); ok(!(await vizh()) && await dolu(), "без каса: нищо ново, бутонът е долу");
    }
    ok(!greshki.length, "без грешки в конзолата", greshki.join("\n"));
  }
  if (await js("1").catch(() => 0) && z !== "bg") {
    console.log(z + ": безплатен откъс"); await tab();
    await popalni(z, ""); await pishi("#cust-email", "proba@example.com"); if (!drug) await js(`(()=>{document.querySelector("#consent").checked=true;document.querySelector("#cust-name").value="Проба"})()`);
    await klik("#btn-otkas"); await spi(500);
    if (drug) { ok(!brifove().some((x) => /иска откъс/.test(x.vid)), "без разказ първо напомня"); const nap = await js(`document.querySelector("#form-error").textContent`); ok(nap.length > 10 && !/Songs turn|at least/.test(nap), "напомнянето е на езика: " + nap); ok(await js(`!document.querySelector("#razkaz-kraj").hidden`), "полето за разказа излиза на последния екран"); await snimka(z + "-razkaz.png"); if (!process.env.PRAZEN) await pishi("#story-kraj", "Er singt immer falsch und grillt jeden Sonntag."); }
    if (drug) await klik("#btn-otkas"); await spi(1200);   /* в en/order.html разказът не се иска */
    const o = brifove().filter((x) => /иска откъс/.test(x.vid)).at(-1);
    ok(o && o.vid === `пълна форма (${Z}) · иска откъс`, "вид: " + o?.vid);
    ok(o && /·/.test(o.izbor || "") && (o.izbor && (/^(RU|UK|BG)$/.test(Z) || !/[а-я]/i.test(o.izbor))), "избраното за писмото, на езика: " + o?.izbor);
    if (drug && !process.env.PRAZEN) ok(o && /grillt/.test(JSON.stringify(o)), "разказът е в брифа");
    ok(await js(`!document.querySelector("#otkas-gotovo").hidden && document.querySelector("#otkas-email").textContent==="proba@example.com"`), "екранът „получихме“ с имейла"); await snimka(z + "-gotovo.png");
    ok(!greshki.length, "без грешки в конзолата", greshki.join("\n"));
  }
  if (drug) {
    console.log(z + ": плочките на страниците"); await tab();
    for (const f of fs.readdirSync(path.join(R, z)).filter((f) => f.endsWith(".html") && !["order.html", "thank-you.html"].includes(f))) {
      await otvori("/" + z + "/" + f);
      const m = JSON.parse(await js(`(()=>{const p=[...document.querySelectorAll(".nachalo-plochka")];return JSON.stringify({n:p.length,vun:p.filter(e=>{const r=e.getBoundingClientRect(),t=e.querySelector("span").getBoundingClientRect();return t.left<r.left+1||t.right>r.right-1||e.querySelector("span").scrollWidth>r.width}).map(e=>e.textContent.trim()),sir:document.documentElement.scrollWidth,stara:!!document.querySelector("#forma-ezik")})})()`));
      ok(m.n >= 5 && !m.vun.length && m.sir <= 375 && !m.stara, f + ": " + m.n + " плочки", JSON.stringify(m)); if (f === "index.html") { await js(`document.querySelector("#order").scrollIntoView({block:"start"})`); await spi(300); await snimka(z + "-nachalna.png"); }
    }
  }
  console.log(z + ": презареждане"); await tab(); await popalni(z, "Eine Geschichte, die bleibt."); await otvori(`/${z === "bg" ? "poruchay" : z + "/order"}.html`);
  ok(await js(`document.querySelector("#story").value`) === "Eine Geschichte, die bleibt.", "отговорите се пазят");
}
ws.close(); ch.kill(); srv.close(); await spi(500); try { fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 }); } catch { /* Windows още го държи */ }
console.log(losho ? "\n✗ " + losho : "\nВсичко минава."); process.exit(losho ? 1 : 0);
