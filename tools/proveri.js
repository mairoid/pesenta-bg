/* Проверка на страниците-подарък. Коментарите се махат ПРЕДИ търсенето —
   в тях нарочно стоят забранените образци и биха дали лъжлив сигнал. */
var fs = require("fs"), kr = require("node:crypto"), path = require("path");
var R = "D:/My Documents 2026/Cyber Hora/pesenta.bg/";
var gr = 0;
function lo(u) { gr++; console.log("    ✗ " + u); }

["babo-asi", "cyal-edin-svyat", "nashiyat-otbor", "chestit-krasi", "nazdrave-salute-sherefe", "za-sekundi", "kade-sa-kapachkite", "kade-sa-kapachkite-2", "s-teb-vseki-den-e-yuli", "bez-kray", "lelya-svetla", "za-teb-e-tazi-pesen-stelche", "stelche-slanchitse", "tsartsorkov-ti-me-zapali", "day-gaz-lyubomire", "doktor-karov", "noshtna-smyana", "vseki-mig-do-teb", "sluchayno-shtastie", "pat-i-krila", "miro-tira", "moyat-shofyor", "za-odnim-stolom", "pak-teb-shte-izbera", "ruka-za-ruka", "vie-ste-nashiyat-dom", "marti-znaesh-si", "marti-znaesh-si-2", "dvechkite", "siyana-nashata-vila", "nay-krasiviyat-podarak", "s-tebe-vseki-den-e-koleda", "usmihni-se-lilyana", "moyat-dar", "madmoazel-katrin"].forEach(function (slug) {
  console.log("  == " + slug + " ==");
  var f = R + "pesni/" + slug + ".html";
  var syr = fs.readFileSync(f, "utf8");
  var h = syr.replace(/<!--[\s\S]*?-->/g, "");

  /* 1. всеки ?v= сочи вярно съдържание */
  var vidyani = 0;
  h.replace(/(?:src|href|content)="(?:https:\/\/pesenta\.bg\/|\.\.\/)([^"?]+)\?v=([0-9a-f]{8})"/g,
    function (_, rel, v) {
      vidyani++;
      var p = R + rel;
      if (!fs.existsSync(p)) return lo("липсва файл: " + rel);
      var d = kr.createHash("sha256").update(fs.readFileSync(p)).digest("hex").slice(0, 8);
      if (d !== v) lo("версия не съвпада: " + rel + " пише " + v + ", истината е " + d);
      return _;
    });
  console.log("    адреси с версия: " + vidyani);

  /* 2. картини и аудио БЕЗ версия — кешът ще ги задържи. Шрифтовете, CSS и JS
     са общи за целия сайт и не носят версия никъде — не са работа на тази страница. */
  h.replace(/(?:src|href)="(\.\.\/assets\/(?:img|audio|video)\/[^"]+)"/g, function (_, u) {
    if (u.indexOf("?v=") < 0) lo("без версия: " + u);
    return _;
  });

  /* 3. следи от генератора в тялото */
  /* Истински думи с две еднакви гласни („пее“, „живее“, „поети“) не са ударения за Suno —
     махат се само за това търсене (23.09.2026, „всеки пее с мен“; 07.10.2026 — „кутиите“, „кутии“, „смее“; 30.10.2026 — „истории“; 14.11.2026 — „смееш“; 25.12.2026 — „грее“; 13.12.2026 — руското „роднее“); telo остава цял за сверката с MP3-то. */
  var telo = h.slice(h.indexOf("<body"));
  [[/\[(Verse|Chorus|Bridge|Intro|Outro|Stop|Instrumental)[^\]]*\]/i, "производствен маркер"],
   [/([аеиоуъюя])\1/i, "удвоена гласна"],
   [/suno/i, "суно"]].forEach(function (p) {
    var m = telo.replace(/(пее|живее|живеем|живеете|поеми|поема|поети|смее|смееш|грее|кутиите|кутии|истории|роднее)(?![а-я])/gi, "").match(p[0]);
    if (m) lo(p[1] + ": „" + m[0] + "“");
  });

  /* 4. частност */
  if (!/noindex, nofollow/.test(h)) lo("липсва noindex");
  var sm = fs.readFileSync(R + "sitemap.xml", "utf8");
  /* Цяло име, не част от име: публичната primer-lelya-svetla не е частната lelya-svetla. */
  var adresRe = new RegExp("(^|[^a-z0-9-])" + slug + "\\.html");
  if (adresRe.test(sm)) lo("стои в sitemap.xml");

  /* 5. никой да не сочи насам */
  var sochat = [];
  (function obhod(d) {
    fs.readdirSync(d).forEach(function (n) {
      if (n === ".git" || n === "node_modules" || n === "marketing") return;
      var p = path.join(d, n);
      if (fs.statSync(p).isDirectory()) return obhod(p);
      if (!/\.(html|js|xml|json)$/.test(n)) return;
      if (path.resolve(p) === path.resolve(f)) return;
      if (adresRe.test(fs.readFileSync(p, "utf8"))) sochat.push(n);
    });
  })(R);
  if (sochat.length) lo("сочат насам: " + sochat.join(", "));

  /* 6. текстът на страницата = вграденият в MP3-то */
  var stranica = (telo.match(/<div class="podarak-tekst"[^>]*>[\s\S]*?\n  <\/div>/) || [""])[0]
    /* дуетите: „тя/той/двамата“ са само на страницата, в MP3-то ги няма (18.10.2026) */
    /* заглавието над текста („Текстът на …“, страниците с клип от 13.12.2026) не е част от песента */
    .replace(/<h2 class="podarak-tekst-ime">[^<]*<\/h2>/g, "")
    .replace(/<span class="glas">[^<]*<\/span>/g, "")
    /* преводът на руските строфи е само на страницата (21.10.2026, „Леля Светла“) */
    .replace(/<p class="prevod"[^>]*>[^<]*<\/p>/g, "")
    .replace(/<[^>]+>/g, "\n").split("\n").map(function (x) { return x.trim(); })
    .filter(Boolean).join("\n");
  var b = fs.readFileSync(R + "assets/audio/" + slug + ".mp3");
  var a = 10 + (((b[6] & 127) << 21) | ((b[7] & 127) << 14) | ((b[8] & 127) << 7) | (b[9] & 127));
  var q = 10, vgraden = null;
  while (q + 10 <= a) {
    var id = b.slice(q, q + 4).toString("latin1");
    if (!/^[A-Z0-9]{4}$/.test(id)) break;
    var sz = ((b[q + 4] & 127) << 21) | ((b[q + 5] & 127) << 14) | ((b[q + 6] & 127) << 7) | (b[q + 7] & 127);
    if (id === "USLT") vgraden = b.slice(q + 15, q + 10 + sz).toString("utf8");
    q += 10 + sz;
  }
  var edno = function (s) { return s.replace(/&amp;/g, "&").replace(/\s+/g, " ").trim(); };
  console.log("    текст: страница " + stranica.length + " зн., MP3 " +
    (vgraden || "").length + " зн. — " +
    (edno(stranica) === edno(vgraden || "") ? "съвпадат" : "РАЗЛИЧНИ"));
  if (edno(stranica) !== edno(vgraden || "")) lo("текстът на страницата и в MP3-то се различават");
  console.log("");
});
console.log(gr ? "  " + gr + " ГРЕШКИ" : "  чисто");
