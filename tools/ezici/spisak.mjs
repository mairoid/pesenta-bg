// Езиците с по една страница /<код>/ (20.12.2026). Едно място за списъка: чете го
// tools/ezici-stranici.mjs (страниците, sitemap, llms.txt), tools/en/build.mjs и
// tools/en/hreflang-bg.mjs (hreflang на началните страници).
// Руски и гръцки са в tools/ezici-stranici.mjs; новите са по един файл тук: <код>.mjs.
// Нов език: файл тук + ред в NOVI + worker/src/ezici/<код>.js (виж worker/src/ezici.js).
import { langKod } from "../../worker/src/ezik-html.js";
export const NOVI = ["de", "lt", "et", "lv", "sk", "hr",
  /* втора вълна, 21.12.2026 */
  "ro", "hu", "pl", "cs", "sl", "fi", "pt", "it", "es", "fr", "nl", "sv", "da",
  /* извън ЕС, 22.12.2026 */
  "tr", "uk", "ar", "zh", "pt-br"];
export { langKod };
export const VSICHKI = ["ru", "el", ...NOVI];
export const hreflangRedove = (otstap = "  ") =>
  VSICHKI.map((k) => `${otstap}<link rel="alternate" hreflang="${langKod(k)}" href="https://pesenta.bg/${k}/">`);

/* Имената на езиците, както ги пишат самите хора, и редът с връзки в подвала (22.12.2026).
   Дотук към 19-те нови страници водеше само sitemap-ът. */
export const IMENA = { bg: "Български", en: "English", ru: "Русский", el: "Ελληνικά", de: "Deutsch", fr: "Français", it: "Italiano",
  es: "Español", pt: "Português (Portugal)", nl: "Nederlands", pl: "Polski", cs: "Čeština", sk: "Slovenčina", hu: "Magyar", ro: "Română",
  hr: "Hrvatski", sl: "Slovenščina", lt: "Lietuvių", lv: "Latviešu", et: "Eesti", fi: "Suomi", sv: "Svenska", da: "Dansk",
  tr: "Türkçe", uk: "Українська", ar: "العربية", zh: "繁體中文", "pt-br": "Português (Brasil)" };
export const ezikoviVrazki = (tekusht) => Object.entries(IMENA).filter(([k]) => k !== tekusht)
  .map(([k, ime]) => `<a href="${k === "bg" ? "/" : "/" + k + "/"}" hreflang="${langKod(k)}" lang="${langKod(k)}">${ime}</a>`).join(" ");

/* Страниците по повод на чужди езици: tools/ezici/povodi/<код>.mjs. Ключът ги свързва с
   английската страница, а оттам (karta.json) и с българската — за взаимния hreflang. */
export const POVODI_EN = { rozhden: "birthday-song.html", svatba: "wedding-song.html", godishnina: "anniversary-song.html", mama: "song-for-mom.html", tatko: "song-for-dad.html", valentin: "valentines-day-song.html" };
/* pl, it, es, de имат и петте повода; езиците в ЕС и руски — рожден ден, сватба и мама (24.12.2026);
   tr, uk, ar, zh, pt-br само рожден ден: там още не рекламираме. Проверка: povodi/proveri.mjs <код>. */
export const POVODI_EZICI = ["pl", "it", "es", "de", "fr", "nl", "pt", "ro", "cs", "sk", "hu", "hr", "sl", "el", "ru", "sv", "da", "fi", "lt", "lv", "et", "tr", "uk", "ar", "zh", "pt-br"];
export const POVODI = {};
/* Свети Валентин (22.12.2026): по един файл в tools/ezici/valentin/. Без ar (празникът там е спорен)
   и без pt-br (в Бразилия Dia dos Namorados е на 12 юни). */
export const VALENTIN_EZICI = POVODI_EZICI.filter((k) => k !== "ar" && k !== "pt-br");
for (const k of POVODI_EZICI) POVODI[k] = [...(await import("./povodi/" + k + ".mjs")).default,
  ...(VALENTIN_EZICI.includes(k) ? [(await import("./valentin/" + k + ".mjs")).default] : [])];
export const povodHreflang = (enFail) => {
  const key = Object.keys(POVODI_EN).find((k) => POVODI_EN[k] === enFail);
  return key ? POVODI_EZICI.filter((k) => POVODI[k].some((p) => p.key === key)).map((k) => `  <link rel="alternate" hreflang="${langKod(k)}" href="https://pesenta.bg/${k}/${POVODI[k].find((p) => p.key === key).fail}">`) : [];
};
