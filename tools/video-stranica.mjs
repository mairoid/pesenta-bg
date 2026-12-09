#!/usr/bin/env node
// Слага клипа в готовата страница на песента (по образеца pesni/lelya-svetla.html, 10.12.2026):
// копира видеото, постера и картинката за писмото в assets/, сменя картинката с <video>,
// добавя „Свали клипа“ и малкия скрипт „едното спира другото“. Втори път отказва.
//
//   node tools/video-stranica.mjs <slug> <папка video/ на поръчката> ["описание на клипа за незрящи"]
//
// После: node tools/proveri.js, commit и push по ZADACHA.md В.6. Добавя файлове:
//   pesni/<slug>.html · assets/video/<slug>.mp4 · assets/img/pesen-<slug>-klip-poster.jpg · assets/img/mail-<slug>.jpg
// (последният замества картинката за писмото с тази с бутона за пускане).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { pathToFileURL } from "node:url";

const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/* Чиста замяна върху текста на страницата. v: {mp4, poster} — отпечатъците за ?v= */
export function sKlip(html, { slug, v, opisanie }) {
  let s = html;
  if (s.includes("podarak-klip")) throw new Error("клипът вече е в страницата");
  const nl = s.includes("\r\n") ? "\r\n" : "\n";
  s = s.replace(/\r\n/g, "\n");
  const mp4 = "../assets/video/" + slug + ".mp4?v=" + v.mp4;
  const poster = "../assets/img/pesen-" + slug + "-klip-poster.jpg?v=" + v.poster;
  const once = (a, b) => { if (s.split(a).length !== 2) throw new Error("не намирам точно веднъж: " + a); s = s.replace(a, () => b); };
  const zaglavie = (/<h2 class="track-h">([^<]+)<\/h2>/.exec(s) || [])[1];
  if (!zaglavie) throw new Error("не намирам заглавието (.track-h)");

  s = s.replace("Послушай я, прочети текста и я свали.", "Гледай клипа, послушай я, прочети текста и я свали.");
  once("</head>", `  <!-- Само за страниците с клип — затова тук, а не в style.css. Рамката повтаря .podarak-kadar. -->
  <style>
    .podarak-klip { margin: 0; border-radius: 14px; overflow: hidden; line-height: 0; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55); background: #000; }
    .podarak-klip video { width: 100%; height: auto; aspect-ratio: 16 / 9; display: block; }
    .podarak-svalyane { flex: none; display: flex; flex-direction: column; align-items: flex-end; gap: var(--sp-2); }
    .podarak-svalyane .podarak-svali { margin-left: 0; }
  </style>
</head>`);
  const kartina = /(?:[ \t]*<!-- БЕЗ клас \.reveal[\s\S]*?-->\n)?[ \t]*<figure class="podarak-kadar[^"]*">[\s\S]*?<\/figure>/;
  if (!kartina.test(s)) throw new Error("не намирам картинката (figure.podarak-kadar)");
  s = s.replace(kartina, () => `  <!-- preload="none": клипът не се тегли, преди някой да го пусне; постерът стои дотогава. -->
  <figure class="podarak-klip">
    <video controls playsinline preload="none" width="1280" height="720"
           poster="${poster}"
           aria-label="${attr(opisanie || "Клип към „" + zaglavie + "“: ваши снимки и рисувани сцени по текста на песента.")}">
      <source src="${mp4}" type="video/mp4">
    </video>
  </figure>`);
  const svali = /[ \t]*<a class="podarak-svali" href="([^"]+)"\s+download="([^"]+)">Свали<\/a>/;
  const m = svali.exec(s);
  if (!m) throw new Error("не намирам връзката „Свали“");
  s = s.replace(m[0], () => `    <div class="podarak-svalyane">
      <a class="podarak-svali" href="${m[1]}"
         download="${m[2]}">Свали песента</a>
      <a class="podarak-svali" href="${mp4}"
         download="${attr(zaglavie)} — клип.mp4">Свали клипа</a>
    </div>`);
  once(`<script src="../assets/js/main.js" defer></script>`, `<script src="../assets/js/main.js" defer></script>
<!-- Клипът и плейърът са с един и същ звук: пусне ли се едното, другото спира. -->
<script>
  (function () {
    var v = document.querySelector(".podarak-klip video");
    var p = document.querySelector(".podarak-player");
    if (!v || !p) return;
    /* sam: кликът е от нас, не от човек — иначе слушателят долу би спрял и самото видео. */
    var sam = false;
    v.addEventListener("play", function () {
      if (p.classList.contains("playing")) { sam = true; p.click(); sam = false; }
    });
    p.addEventListener("click", function () { if (!sam && !v.paused) v.pause(); }, true);
  })();
</script>`);
  return nl === "\n" ? s : s.replace(/\n/g, nl);
}

export function slozhiKlip(repo, slug, papka, opisanie) {
  if (!/^[a-z0-9-]{1,80}$/.test(slug || "")) throw new Error("лош слуг: " + slug);
  const stranica = path.join(repo, "pesni", slug + ".html");
  const izvori = {
    mp4: [path.join(papka, "video-720p.mp4"), path.join(repo, "assets/video", slug + ".mp4")],
    poster: [path.join(papka, "poster.jpg"), path.join(repo, "assets/img", "pesen-" + slug + "-klip-poster.jpg")],
    mail: [path.join(papka, "mail-video.jpg"), path.join(repo, "assets/img", "mail-" + slug + ".jpg")]
  };
  for (const [ot] of Object.values(izvori)) if (!fs.existsSync(ot)) throw new Error("няма файл " + ot);
  const hash = (f) => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex").slice(0, 8);
  const novo = sKlip(fs.readFileSync(stranica, "utf8"), { slug, opisanie, v: { mp4: hash(izvori.mp4[0]), poster: hash(izvori.poster[0]) } });
  for (const [ot, kam] of Object.values(izvori)) {
    fs.mkdirSync(path.dirname(kam), { recursive: true });
    fs.copyFileSync(ot, kam);
  }
  fs.writeFileSync(stranica, novo);
  return [stranica, ...Object.values(izvori).map((x) => x[1])];
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const [slug, papka, opisanie] = process.argv.slice(2);
  if (!slug || !papka) { console.error('node tools/video-stranica.mjs <slug> <папка video/> ["описание"]'); process.exit(2); }
  console.log(slozhiKlip(path.resolve(import.meta.dirname, ".."), slug, path.resolve(papka), opisanie).join("\n"));
}
