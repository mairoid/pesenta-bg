/* Код на езика в HTML и писане отдясно наляво (22.12.2026). Чисти функции, без мрежа.
   Адресът и бриефът ползват нашия код (pt-br, zh); в lang и hreflang отива стандартният. */
export const langKod = (k) => ({ "pt-br": "pt-BR", zh: "zh-Hant" }[k] || k);
/* Какво се дава на Stripe. „ar“ го има чак от версия 2026-12-16; украински няма → auto. „zh“ там е опростено писмо. */
export const stripeEzik = (k) => ({ "pt-br": "pt-BR", zh: "zh-TW", uk: "auto", ar: "auto" }[k] || k);
/* Наставката на KASA_USPEH_PESEN_…: в имената на променливи няма тире. */
export const klyuchEzik = (k) => String(k).toUpperCase().replace("-", "_");

/* Върху готовия HTML: арабският се обръща надясно (и по клетките — Gmail маха атрибутите от <html>),
   а цени, телефон и имейл остават отляво надясно. Турският иска lang по редовете, иначе главната
   буква на „i“ излиза „I“ вместо „İ“. За другите езици връща същото. */
export function naglasiEzik(html, ezik) {
  if (ezik === "tr") return html.replace(/<(p|td|h1)(?=[ >])/g, '<$1 lang="tr"');
  if (ezik !== "ar") return html;
  const chisla = /(?:€\s?)?[−-]?\d+[.,]\d\d(?:\s|&nbsp;)?€|[−-]\d+(?:\s|&nbsp;)?%(?:(?:\s|&nbsp;)·(?:\s|&nbsp;)[A-Z0-9-]+)?|\+359(?:[\s\d]|&nbsp;)+\d|[\w.]+@[\w.]+\w|ЕИК \d+/g;
  return html.split(/(<(?:script|style|title|textarea|option|bdi)\b[\s\S]*?<\/(?:script|style|title|textarea|option|bdi)>)/).map((ch, i) => i % 2 ? ch : ch
    .replace(/>([^<]+)/g, (_, t) => ">" + t.replace(chisla, (m) => '<bdi dir="ltr">' + m + "</bdi>"))
    .replace(/<html lang="ar"(?! dir)/, '<html lang="ar" dir="rtl"')
    .replace(/<(table|td|p|h1)(?=[ >])(?![^>]*\bdir=)/g, '<$1 dir="rtl"')
    .replace(/<div class="(player|pl)"/g, '<div dir="ltr" class="$1"').replace(/<div class="(ez-ime|in)"/g, '<div dir="rtl" class="$1"')
    .replace(/(<(?:input type="(?:email|date)"))/g, '$1 dir="ltr"').replace(/<input type="text"/g, '<input type="text" dir="auto"').replace(/<textarea/g, '<textarea dir="auto"')
    .replace(/letter-spacing:[^;"]+;/g, "").replace(/text-transform:uppercase;/g, "")
  ).join("");
}
