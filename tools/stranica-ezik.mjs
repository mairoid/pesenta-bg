#!/usr/bin/env node
// Личната страница на песента за клиент от /ru/ или /el/ (17.12.2026). Без мрежа.
//   node tools/stranica-ezik.mjs <данни.json> [изход.html]     по подразбиране pesni/<slug>.html
// Рамката (шапка, шрифтове, стилове, знак) се взима от pesni/za-odnim-stolom.html, за да не се
// разминават страниците; сменят се само текстовете. Съществуващ файл не се презаписва без --nanovo.
// данни.json: { "ezik": "ru"|"el", "slug": "natasha-tancuem", "zaglavie": "…", "zaKogo": "Наташи" (в падеж),
//   "ot": "Игоря" (в падеж, по желание), "nomer": "PSN-…", "trae": "2:34", "janr": "…", "alt": "описание на картинката",
//   "kartinka": "../assets/img/….jpg", "kartinka600": "…", "shirina": 1200, "visochina": 670,
//   "og": "https://pesenta.bg/assets/img/og-….jpg", "mp3": "../assets/audio/….mp3", "kraj": "Поздравлението накрая",
//   "strofi": [{ "k": "" | "pripev" | "predpripev" | "most" | "tiho", "r": ["ред", …] }] }
import fs from "node:fs";
import path from "node:path";
import { tekstove } from "../worker/src/ezici.js";
import { langKod, naglasiEzik } from "../worker/src/ezik-html.js";

const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const KLASOVE = ["", "pripev", "predpripev", "most", "tiho"];

export function stranicaEzik(d, obrazec) {
  const S = tekstove(d.ezik).stranica;
  for (const k of ["slug", "zaglavie", "zaKogo", "nomer", "trae", "kartinka", "kartinka600", "og", "mp3", "alt"]) if (!d[k]) throw new Error("липсва " + k);
  if (!/^[a-z0-9-]{1,60}$/.test(d.slug)) throw new Error("лош slug");
  if (!/^PSN-\d{6}-\d{4}$/.test(d.nomer)) throw new Error("лош номер");
  const t = /^(\d+):([0-5]\d)$/.exec(d.trae);
  if (!t) throw new Error("trae е като 2:34");
  if (!Array.isArray(d.strofi) || !d.strofi.length) throw new Error("няма strofi");
  for (const s of d.strofi) if (!KLASOVE.includes(s.k || "") || !(s.r || []).length) throw new Error("лоша строфа: " + JSON.stringify(s).slice(0, 80));

  const url = "https://pesenta.bg/pesni/" + d.slug + ".html", zag = esc(d.zaglavie), za = esc(S.za(d.zaKogo));
  let h = obrazec.replace(/\r\n/g, "\n");
  // Всяка смяна трябва да намери мястото си точно веднъж — смени ли се образецът, спира с грешка.
  const smeni = (re, novo) => {
    const n = (h.match(new RegExp(re.source, re.flags.replace("g", "") + "g")) || []).length;
    if (n !== 1) throw new Error("образецът е сменен: " + re + " се среща " + n + " пъти");
    h = h.replace(re, () => novo);
  };
  const meta = (ime, v) => smeni(new RegExp('<meta (name|property)="' + ime.replace(/[:.]/g, "\\$&") + '" content="[^"]*">'), '<meta ' + (/^og:/.test(ime) ? "property" : "name") + '="' + ime + '" content="' + esc(v) + '">');
  smeni(/<html lang="bg">/, '<html lang="' + langKod(d.ezik) + '">');
  meta("application-name", S.marka); meta("apple-mobile-web-app-title", S.marka);
  smeni(/<title>[^<]*<\/title>/, "<title>" + za + " — " + zag + " | " + S.marka + "</title>");
  meta("description", S.opisanie);
  smeni(/<!-- ЧАСТНА страница\.[\s\S]*?-->/, "<!-- ЧАСТНА страница. " + d.nomer + ". Клиентът е от формата на " + S.lang + ", затова и обвивката е на този език.\n       Затова noindex, nofollow, няма я в sitemap.xml и НИЩО на сайта не сочи към нея. -->");
  smeni(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + url + '">');
  meta("og:locale", S.locale); meta("og:title", d.zaglavie + " — " + S.za(d.zaKogo)); meta("og:description", S.opisanie);
  meta("og:url", url); meta("og:image", d.og);
  smeni(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '<script type="application/ld+json">\n' + JSON.stringify({
    "@context": "https://schema.org", "@type": "MusicRecording", name: d.zaglavie, byArtist: { "@type": "Organization", name: "Pesenta.bg" },
    inLanguage: langKod(d.ezik), duration: "PT" + Number(t[1]) + "M" + Number(t[2]) + "S", ...(d.janr ? { genre: d.janr } : {}),
    image: d.og, audio: "https://pesenta.bg/" + d.mp3.replace(/^\.\.\//, ""), url
  }, null, 2).replace(/</g, "\\u003c") + "\n  </script>");
  smeni(/<div class="podarak-posveshtenie">[\s\S]*?<\/div>/, '<div class="podarak-posveshtenie">\n    <h1>' + za + '</h1>\n    <p class="podarak-poslanie">' + zag + "</p>" +
    (d.ot ? '\n    <p class="podarak-ot">' + esc(S.ot(d.ot)) + "</p>" : "") + "\n  </div>");
  smeni(/<figure class="podarak-kadar">[\s\S]*?<\/figure>/, '<figure class="podarak-kadar">\n    <img src="' + esc(d.kartinka) + '"\n         srcset="' + esc(d.kartinka600) + " 600w, " + esc(d.kartinka) + ' 1200w"\n' +
    '         sizes="(max-width: 768px) 100vw, 720px" fetchpriority="high"\n         alt="' + esc(d.alt) + '"\n         width="' + (Number(d.shirina) || 1200) + '" height="' + (Number(d.visochina) || 670) + '">\n  </figure>');
  smeni(/data-src="[^"]*"/, 'data-src="' + esc(d.mp3) + '"');
  smeni(/role="button" tabindex="0" aria-label="[^"]*"/, 'role="button" tabindex="0" aria-label="' + esc(S.pusni(d.zaglavie)) + '"');
  smeni(/<h2 class="track-h" lang="ru">[^<]*<\/h2>/, '<h2 class="track-h">' + zag + "</h2>");
  smeni(/<span class="time">[^<]*<\/span>/, '<span class="time">' + d.trae + "</span>");
  smeni(/<a class="podarak-svali"[\s\S]*?<\/a>/, '<a class="podarak-svali" href="' + esc(d.mp3) + '"\n       download="' + zag + " — " + S.marka + '.mp3">' + S.svali + "</a>");
  smeni(/<div class="podarak-tekst" lang="ru">[\s\S]*?<div class="podarak-kraj">[\s\S]*?<\/div>/, '<div class="podarak-tekst">\n\n' + d.strofi.map((s) =>
    '    <div class="strofa' + (s.k ? " strofa-" + s.k : "") + '">\n' + s.r.map((x) => "      <p>" + esc(x) + "</p>").join("\n") + "\n    </div>").join("\n\n") +
    '\n\n  </div>\n\n  <div class="podarak-kraj">' + (d.kraj ? '\n    <p class="podarak-red-kraj">' + esc(d.kraj) + "</p>" : "") +
    "\n  </div>");
  smeni(/aria-label="Песента — песен по поръчка"/, 'aria-label="' + S.znakAria + '"');
  smeni(/src="\.\.\/assets\/img\/logo\.svg(\?v=\w+)?"/, 'src="../assets/img/logo-' + d.ezik + '.svg"');
  smeni(/alt="Песента" width="120"/, 'alt="' + S.marka + '" width="120"');
  smeni(/>Песен по поръчка · pesenta\.bg</, ">" + S.znak + "<");
  for (const ostatak of ["za-odnim-stolom", "Настя", "Свитлана"]) if (!JSON.stringify(d).includes(ostatak) && h.includes(ostatak)) throw new Error("остана от образеца: " + ostatak);
  if (d.ezik === "ar") smeni(/<\/head>/, '  <link rel="stylesheet" href="../assets/css/rtl.css">\n</head>');
  return naglasiEzik(h, d.ezik);
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const arg = process.argv.slice(2).filter((x) => x !== "--nanovo"), koren = path.resolve(import.meta.dirname, "..");
  if (!arg[0]) { console.error("node tools/stranica-ezik.mjs <данни.json> [изход.html] [--nanovo]"); process.exit(2); }
  const d = JSON.parse(fs.readFileSync(arg[0], "utf8"));
  const izh = path.resolve(arg[1] || path.join(koren, "pesni", d.slug + ".html"));
  if (fs.existsSync(izh) && !process.argv.includes("--nanovo")) { console.error("ГРЕШКА: " + izh + " вече съществува (--nanovo го презаписва)"); process.exit(1); }
  fs.writeFileSync(izh, stranicaEzik(d, fs.readFileSync(path.join(koren, "pesni/za-odnim-stolom.html"), "utf8")));
  console.log(JSON.stringify({ ok: true, fail: izh }));
}
