// Сглобява igra.html: главата и подвалът от usloviya.html, съдържанието от tools/igra-main.html.
import { readFileSync, writeFileSync } from 'node:fs';

const src = readFileSync('usloviya.html', 'utf8').replace(/\r\n/g, '\n');
const main = readFileSync('tools/igra-main.html', 'utf8').replace(/\r\n/g, '\n');

const start = src.indexOf('<main id="main"');
const end = src.indexOf('</main>') + '</main>'.length;
if (start < 0 || end < start) throw new Error('няма <main> в usloviya.html');

let head = src.slice(0, start);
const tail = src.slice(end);

const title = 'Коледна игра „Спечели песен“ — правила | Pesenta.bg';
const desc = 'Правила на коледната игра на Pesenta.bg: харесай страницата, напиши за кого би била песента и спечели песен по поръчка. Теглене на 23.12.2026 г.';

const swaps = [
  [/<title>[^<]*<\/title>/, `<title>${title}</title>`],
  [/<meta name="description" content="[^"]*">/, `<meta name="description" content="${desc}">`],
  [/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${title}">`],
  [/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${desc}">`],
  [/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="https://pesenta.bg/igra.html">'],
  [/<meta property="og:image" content="[^"]*">/, '<meta property="og:image" content="https://pesenta.bg/assets/img/igra-koleda-og.jpg">'],
  [/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="https://pesenta.bg/igra.html">'],
  [/  <!-- hreflang -->[\s\S]*?<!-- \/hreflang -->\n/, ''],
];
for (const [re, val] of swaps) {
  if (!re.test(head)) throw new Error('не намерих: ' + re);
  head = head.replace(re, val);
}

writeFileSync('igra.html', head + main.trimEnd() + tail);
console.log('igra.html', (head + main + tail).length, 'знака');
