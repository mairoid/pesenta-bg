// Формата с плочки на другите езици (22.12.2026): <код>/order.html от en/order.html.
// Една форма за всички: поправка в en/order.html, order.js или forma.js стига до всеки език при
// следващото node tools/ezici-stranici.mjs. Преводът е в tools/ezici/forma/<код>.mjs, по английския
// надпис; остане ли нещо непреведено, генераторът спира и казва какво.
//   node tools/ezici/forma.mjs            → всички надписи за превод (JSON)
//   node tools/ezici/forma.mjs <код>      → какво липсва и какво е излишно в превода
// Нарочни разлики от английската: езикът на песента е само този на страницата (решение на Мирослав);
// стиловете и поводите са местните от tools/ezici/<код>.mjs; името е по желание; за безплатния откъс
// не се иска отметката (отказът от 14-те дни е само при плащане).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { langKod } from "../../worker/src/ezik-html.js";
import { RED, OBSHTI, VIDIMI_STILOVE } from "./forma-red.mjs";

const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const cheti = (p) => fs.readFileSync(path.join(R, p), "utf8").replace(/\r\n/g, "\n");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const BUKVA = /\p{L}/u;

export const FORMI = {};
for (const f of fs.readdirSync(path.join(R, "tools/ezici/forma")).filter((f) => f.endsWith(".mjs")))
  FORMI[f.slice(0, -4)] = (await import(pathToFileURL(path.join(R, "tools/ezici/forma", f)).href)).default;

/* Надписите от скриптовете: вторият аргумент на t2 / T / sas. Числата стават „#“ (виж t2 в order.js).
   Промо код и видео на тези страници няма, затова надписите за тях не се превеждат. */
const BEZ_PREVOD = /promo code|Code applied|this code|applies to the song|we need it for the receipt|<s>/i;
const NE_SE_VIZHDA = ["Apply", "PSN-000000-0000"];
function otSkriptove() {
  const van = new Set(["Custom song"]);
  for (const f of ["assets/js/order.js", "assets/js/forma.js"]) {
    const s = cheti(f);
    for (const m of s.matchAll(/(?<!function )\b(?:t2|T|sas)\(/g)) {
      const ot = m.index + m[0].length;
      let i = ot, dalb = 1, niz = false;
      for (; dalb; i++) {
        const c = s[i];
        if (niz) { if (c === "\\") i++; else if (c === '"') niz = false; }
        else if (c === '"') niz = true; else if (c === "(") dalb++; else if (c === ")") dalb--;
      }
      const izraz = s.slice(ot, i - 1);
      for (const broi of [1, 2]) {
        let a;
        try {
          a = new Function("state", "kb", "SNIMKI_MAX", "mesta", "SNIMKI_MB", "ORDER_EMAIL", "snimki", "ime", "st", "predi", "sled", "kod",
            "return [" + izraz + "]")({ promoPct: 770, promoCode: "X" }, 771, 772, 773, 774, "sales@pesenta.bg", { length: broi === 1 ? 1 : 775 }, "", "", "", "", "");
        } catch { continue; }   /* местните стилове T(m[1], m[2]) — те идват от tools/ezici/<код>.mjs */
        if (a[1] && !BEZ_PREVOD.test(a[1])) van.add(a[1].replace(/77\d|^1(?= photo,)/g, "#"));
      }
    }
  }
  return van;
}

/* Икони за плочките със стил; останалите местни жанрове са с нотичка. */
const IKONI = [[/шлагер|ретро|естрада|вариете/i, "tape"], [/балада/i, "piano"], [/рок/i, "pick"], [/(^|\s)рап|хип/i, "phones"], [/денс|диско/i, "disco"], [/трапез/i, "glass"], [/^поп$|поп /i, "mic"],
  [/народн|фолк|полка|тарантела/i, "drum"], [/детска/i, "bear"], [/джаз|суинг/i, "retro"], [/соул|r&b/i, "gem"], [/кънтри/i, "hat"], [/шансон|канцона|фламенко/i, "rose"], [/китара/i, "note"], [/латино|регетон/i, "sun"], [/австрийски|скандинав/i, "peak"]];
const ikona = (v) => (IKONI.find(([r]) => r.test(v)) || [0, "note"])[1];
const IKONA_POVOD = { "Имен ден": "gift", "Кръщене": "pram", "Годеж": "ring", "Предложение за брак": "ring", "Къна (вечерта преди сватбата)": "flower",
  "Бебе": "pram", "Бебе на един месец (мануюе)": "pram", "15-и рожден ден на момиче (бал)": "gem", "Ден на влюбените": "cupid" };

const SHIRINA = JSON.parse(cheti("tools/ezici/logo-shirini.json"));
/* z, L — кодът и текстовете на езика; F — FORMI[z]; glava — допълнителен CSS в <head> за езика. */
export function forma(z, L, F, glava, lipsvat = new Set(), polzvani = new Set()) {
  const pazeni = [];
  const pazi = (h) => `\u0001${pazeni.push(h) - 1}\u0002`;
  const prev = (en, vid) => {
    const k = en.replace(/\s+/g, " ").trim();
    if (NE_SE_VIZHDA.includes(k) || !BUKVA.test(k.replace(/<[^>]+>|\u0001\d+\u0002|sales@pesenta\.bg/g, ""))) return en;
    polzvani.add(k);
    if (F.t[k] !== undefined) return F.t[k];
    lipsvat.add(k);
    return en;
  };
  let h = cheti("en/order.html").replace(/<!--[\s\S]*?-->\n?/g, "");
  const smeni = (a, b) => { if (!(a instanceof RegExp ? a.test(h) : h.includes(a))) throw new Error("en/order.html е променен, няма: " + a); h = h.replace(a, b); };

  smeni('<html lang="en">', `<html lang="${langKod(z)}">\n<!-- Прави се от tools/ezici/forma.mjs (en/order.html + tools/ezici/forma/${z}.mjs) — промените се правят там. -->`);
  smeni('href="https://pesenta.bg/en/"', `href="https://pesenta.bg/${z}/"`);
  smeni("./#demo", "./#primer");
  /* Името на сайта на този език (worker/src/marka.js); {MARKA} в превода се слага от ezici-stranici.mjs. */
  smeni('<img src="../assets/img/logo-en.svg" alt="Pesenta — custom songs" width="190" height="44">', `<img src="../assets/img/logo-${z}.svg" alt="{MARKA}" width="${SHIRINA[z]}" height="44">`);
  smeni('name="application-name" content="Pesenta"', 'name="application-name" content="{MARKA}"');
  smeni('web-app-title" content="Pesenta"', 'web-app-title" content="{MARKA}"');
  if (L.shrift) smeni(/(  <link rel="preload"[^\n]*\n)+/, L.shrift.map((s) => `  <link rel="preload" href="../assets/fonts/${s}.woff2" as="font" type="font/woff2" crossorigin>\n`).join(""));
  if (glava) smeni('  <link rel="stylesheet" href="../assets/css/forma.css">\n', () => '  <link rel="stylesheet" href="../assets/css/forma.css">\n' + glava);

  /* езикът: само този на страницата */
  smeni(/        <span class="etiket" id="language-etiket">[\s\S]*?<input type="hidden" id="language" name="language" value="[^"]*">/,
    `        <input type="hidden" id="language" name="language" value="${F.ezik}">`);

  /* поводите: тези от английската + местните от L.povodi, подредени по forma-red.mjs */
  const { stilove: red, povodi: otpred = OBSHTI, bez = [] } = RED[z];
  smeni(/(id="occasion-chips"[^\n]*\n)([\s\S]*?)( *<button type="button" class="tile oshte")/, (_, a, sredata, b) => {
    const vsi = new Map();
    for (const [, v] of sredata.matchAll(/data-value="([^"]+)"/g)) vsi.set(v, sredata.split("\n").find((l) => l.includes(`data-value="${v}"`)).trim());
    for (const [v, ime] of L.povodi) if (!["За мама", "За татко", "Друг повод"].includes(v) && !vsi.has(v))
      vsi.set(v, `<button type="button" class="chip tile" data-value="${esc(v)}" data-en="${pazi(esc(ime))}"><span class="lb">${pazi(esc((F.kusi || {})[v] || ime))}</span></button>`);
    for (const v of bez) if (!vsi.delete(v)) throw new Error(z + ": няма такъв повод: " + v);
    const posledno = "Друго", redat = [...otpred, ...[...vsi.keys()].filter((v) => !otpred.includes(v) && v !== posledno), posledno];
    return a + redat.map((v, i) => {
      if (!vsi.has(v)) throw new Error(z + ": няма такъв повод: " + v);
      const i0 = IKONA_POVOD[v] || (/data-i="(\w+)"/.exec(vsi.get(v)) || [0, "gift"])[1], chist = vsi.get(v).replace(/ data-i="\w+"/, "").replace(" ryadak", "");
      return "          " + (i < otpred.length ? chist.replace(' data-value=', ` data-i="${i0}" data-value=`) : chist.replace('class="chip tile"', 'class="chip tile ryadak"')) + "\n";
    }).join("") + b;
  });

  /* стиловете: местните */
  smeni(/( *<button type="button" class="tile" id="stil-nie"[^\n]*\n)[\s\S]*?( *<button type="button" class="tile oshte" data-i="dots" data-za="style-chips")/, (_, a, b) => a +
    [...red, ...L.stilove.keys()].filter((n, i, m) => m.indexOf(n) === i).map((n) => { if (!L.stilove[n]) throw new Error(z + ": няма стил номер " + n); return L.stilove[n]; }).map(([v, ime], i) => `          <button type="button" class="chip tile${i < VIDIMI_STILOVE ? "" : " ryadak"}"${i < VIDIMI_STILOVE ? ` data-i="${ikona(v)}"` : ""} data-value="${esc(v)}" data-en="${pazi(esc(ime))}"><span class="lb">${pazi(esc((F.kusi || {})[v] || ime))}</span></button>\n`).join("") + b);
  if (L.stilove.length <= VIDIMI_STILOVE) smeni(/ *<button type="button" class="tile oshte" data-i="dots" data-za="style-chips"[^\n]*\n/, "");

  /* последният екран: разказът, ако липсва; името по желание; съгласието от страницата на езика */
  smeni('        <label class="sr" for="cust-email">', `        <div id="razkaz-kraj" hidden>
          <label class="razkaz-kraj-etiket" for="story-kraj">One last thing: what should we sing about?</label>
          <textarea class="pole" id="story-kraj" rows="3" placeholder="One or two sentences are enough."></textarea>
        </div>
        <label class="sr" for="cust-email">`);
  smeni("Full name — for the receipt", "Your name (optional)");
  smeni("Full name (for the receipt)", "Your name (optional)");
  smeni(/(<input type="checkbox" id="consent" name="consent">\s*<span>)[\s\S]*?(<\/span>\s*<\/label>)/, (_, a, b) => a + pazi(L.saglasie.replace(/ style="[^"]*"/g, "")) + b);
  smeni(/(<div id="review-box" hidden><\/div>\n)/, (m) => m + `        <p class="dreben">${pazi(L.otkasLichni.replace(/ style="[^"]*"/g, ""))}</p>\n`);
  smeni(/(id="otkas-kasa"[^\n]*\n)/, (m) => m + `    <p class="hint">${pazi(L.gotovoPravo.replace(/ style="[^"]*"/g, ""))}</p>\n`);

  /* преводът: първо цели блокове (за да не се къса изречението), после останалото */
  h = h.replace(/<(script|style|svg|select)\b[\s\S]*?<\/\1>/g, (m) => pazi(m));
  h = h.replace(/<(p|h1|h2|li|label|title)(\s[^>]*)?>([\s\S]*?)<\/\1>/g, (m, t, a = "", v) => /<(input|textarea|button)/.test(v) ? m : `<${t}${a}>${pazi(prev(v))}</${t}>`);
  h = h.replace(/>([^<>\u0001\u0002]+)</g, (m, v) => BUKVA.test(v) ? ">" + (v.match(/^\s*/)[0]) + pazi(prev(v)) + (v.match(/\s*$/)[0]) + "<" : m);
  h = h.replace(/(<[^>]*?\s)((?:[^>"]*="[^"]*")*[^>]*>)/g, (m) => m.replace(/\b(aria-label|placeholder|content|data-en|data-kratko|data-zag|data-nadpis|data-nachalo)="([^"\u0001]*)"/g, (x, a, v) =>
    !BUKVA.test(v) || (a === "content" && !/A few short/.test(v)) ? x : `${a}="${pazi(a === "data-nachalo" ? prev(v.trim() + " …") + " " : prev(v))}"`));
  while (/\u0001\d+\u0002/.test(h)) h = h.replace(/\u0001(\d+)\u0002/g, (_, n) => pazeni[n]);

  const js = {};
  for (const k of otSkriptove()) { const t = k.trim(); polzvani.add(t); if (F.t[t] === undefined) lipsvat.add(t); else js[k] = /^\s/.test(k) ? " " + F.t[t] + " " : /\s$/.test(k) && !F.t[t].includes("{x}") ? F.t[t] + " " : F.t[t]; }
  const paket = { ezik: F.ezik, locale: F.locale, cena: F.cena, tochka: F.tochka || undefined, t: js };
  smeni('<script src="../assets/js/main.js" defer></script>', () => `<script type="application/json" id="forma-tekst">${JSON.stringify(paket).replace(/</g, "\\u003c")}</script>\n<script src="../assets/js/main.js" defer></script>`);
  return h;
}

/* „За кого е песента?“ на страниците на езика: същите плочки като в en/index.html. При страница за мама
   или татко човекът е ясен — там се пита за повода. */
const PLOCHKI = [...cheti("en/index.html").matchAll(/<a class="nachalo-plochka" href="order\.html(?:\?za=(\w+))?">(<svg[\s\S]*?<\/svg>)<span>([^<]*)<\/span><\/a>/g)].map((m) => ({ za: m[1] || "", svg: m[2], ime: m[3] }));
const DEFS = cheti("en/index.html").match(/<svg class="ikona-defs"[\s\S]*?<\/svg>/)[0];
const risunka = (i) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + cheti("assets/js/forma.js").match(new RegExp(`^    ${i}: '(.*)',?$`, "m"))[1] + "</svg>";
const ZA_RODITEL = [["Рожден ден", "Birthday", "cake"], ["Юбилей", "Milestone", "glass"], ["Коледа", "Christmas", "tree"], ["Годишнина", "Anniversary", "hearts"], ["Шега / Изненада", "Just for fun", "smile"], ["", "Something else", "dots"]];
export function nachalo(z, L, F, p = {}) {
  if (PLOCHKI.length < 9) throw new Error("en/index.html: плочките са " + PLOCHKI.length);
  const t = (en) => { if (F.t[en] === undefined) throw new Error("няма превод: " + en); return F.t[en]; };
  const adres = (za, povod) => { const q = [za && "za=" + za, povod && "povod=" + encodeURIComponent(povod)].filter(Boolean).join("&amp;"); return "order.html" + (q ? "?" + q : ""); };
  const roditel = p.povod === "За мама" || p.povod === "За татко";
  const plochki = roditel ? ZA_RODITEL.filter(([v]) => !(RED[z].bez || []).includes(v)).map(([v, ime, i]) => ({ href: adres("roditel", v), svg: risunka(i), ime }))
    : PLOCHKI.map((x) => ({ href: adres(x.za, p.povod), svg: x.svg, ime: x.ime }));
  return `      <div class="ez-forma nachalo" id="order">
        <h2 class="nachalo-zag" id="nachalo-zag">${t(roditel ? "What's the occasion?" : "Who is the song for?")}</h2>
        <p class="nachalo-pod">${t("Pick one and we'll go on.")}</p>
        ${DEFS}
        <div class="nachalo-plochki" role="group" aria-labelledby="nachalo-zag">
${plochki.map((x) => `          <a class="nachalo-plochka" href="${x.href}">${x.svg}<span>${t(x.ime)}</span></a>`).join("\n")}
        </div>
        <p class="nachalo-cena">${t("<b>€19.90</b> · ready within 24 hours or your money back")}</p>
        <p class="hint">${L.podButona}</p>
      </div>`;
}

/* Пуснат сам: какво има за превод */
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const z = process.argv[2], lip = new Set(), polz = new Set();
  const F = z ? FORMI[z] : { t: {}, ezik: "", cena: "# €" };
  const { default: L0 } = await import("./" + (z && fs.existsSync(path.join(R, "tools/ezici", z + ".mjs")) ? z : "de") + ".mjs");
  const L = L0({ MEIL: "", VR: (_, t) => t });
  if (["ru", "el"].includes(z)) L.povodi = [...L.povodi, ["Имен ден", "x"]];   /* текстовете им са в ezici-stranici.mjs; тук се гледат само липсите */
  forma(z || "de", L, F, "", lip, polz);
  for (const x of PLOCHKI) if (F.t[x.ime] === undefined) lip.add(x.ime);
  if (!z) console.log(JSON.stringify([...lip], null, 1));
  else { console.log("липсват", lip.size, [...lip]); console.log("излишни", Object.keys(F.t).filter((k) => !polz.has(k) && !PLOCHKI.some((x) => x.ime === k))); }
}
