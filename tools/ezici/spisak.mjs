// Езиците с по една страница /<код>/ (20.12.2026). Едно място за списъка: чете го
// tools/ezici-stranici.mjs (страниците, sitemap, llms.txt), tools/en/build.mjs и
// tools/en/hreflang-bg.mjs (hreflang на началните страници).
// Руски и гръцки са в tools/ezici-stranici.mjs; новите са по един файл тук: <код>.mjs.
// Нов език: файл тук + ред в NOVI + worker/src/ezici/<код>.js (виж worker/src/ezici.js).
export const NOVI = ["de", "lt", "et", "lv", "sk", "hr",
  /* втора вълна, 21.12.2026 */
  "ro", "hu", "pl", "cs", "sl", "fi", "pt", "it", "es", "fr", "nl", "sv", "da"];
export const VSICHKI = ["ru", "el", ...NOVI];
export const hreflangRedove = (otstap = "  ") =>
  VSICHKI.map((k) => `${otstap}<link rel="alternate" hreflang="${k}" href="https://pesenta.bg/${k}/">`);
