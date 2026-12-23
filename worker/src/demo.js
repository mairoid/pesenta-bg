/* Демото на песента (02.12.2026; видът като писмото с демото — 12.12.2026): страница с плейър за припева, ~20 s, и бутон за плащане.
   GET /demo/<токен>      — страницата
   GET /demo/<токен>.mp3  — самият припев (с Range, за да върви на iPhone)
   В R2 (PESNI): demo/<токен>.mp3 и demo/<токен>.json = { ime, zaglavie, porachka, plashtane, staraCena, novaCena }.
   Токенът е случаен (16 hex) — без него страницата не се намира. Без имейли и телефони в JSON-а.
   GET /demo/<токен>/pismo — прегледът на писмото с демото, преди Мирослав да натисне „Прати“
   (07.12.2026). Писмото е в demo/<токен>.pismo.json; адресът на клиента не се показва. */

import { kamKasata } from "./kasa.js";
import { imaDemo, tekstoveDemo } from "./ezici.js";
import { OTKAS } from "./ezici/otkas.js";
import { langKod, naglasiEzik } from "./ezik-html.js";
import { nastroykiBlok, NASTROYKI_CSS } from "./nastroyki.js";
import { saytVrazka } from "./pismo-toplo.js";
const TOKEN_RE = /^\/demo\/([0-9a-f]{16})(\.mp3|\/pismo|\/pismo20|\/pismo0)?$/;

export function demoMatch(pathname) {
  const m = pathname.match(TOKEN_RE);
  return m ? { token: m[1], mp3: m[2] === ".mp3", pismo: m[2] === "/pismo" || m[2] === "/pismo20" || m[2] === "/pismo0", s20: m[2] === "/pismo20", s0: m[2] === "/pismo0" } : null;
}

const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* Първият куплет от вече написания текст: първата строфа от поне три реда, която не се повтаря
   (повтаря се припевът). Етикетите [Verse 1] и бележките (тихо) не се показват. Няма ли сигурен
   куплет — празно и страницата минава без него. */
/* Етикет без скоби на отделен ред: „Куплет 1“, „Припев:“ (23.12.2026 излизаше като стих). */
const PRIPEV = "припев|приспів|chorus|hook|refrain|refrén|refren|refrein|refrän|refrään|estribillo|ritornello|refrão|omkvædet|omkvæd|kertosäe|priedainis|piedziedājums|pripjev|nakarat|ρεφρέν|اللازمة|لازمة|副歌";
const GOL_ETIKET = new RegExp("^\\s*(?:куплет|строфа|пред-?припев|бридж|мост|интро|аутро|финал|verse|pre-?chorus|bridge|intro|outro|strophe|couplet|estrofa|strofa|strofă|zwrotka|sloka|sloha|kitica|versszak|säkeistö|salm|pants|posmas|vers|kıta|κουπλέ|مقطع|主歌|" + PRIPEV + ")\\s*\\d*\\s*[:.：]?\\s*$", "iu");
const E_PRIPEV = new RegExp(PRIPEV, "iu");

export function parviKuplet(tekst) {
  const strofi = String(tekst || "").replace(/\r/g, "").split(/\n\s*\n/).map((b) => {
    const etiket = (b.match(/^\s*\[([^\]]+)\]/) || [])[1] || b.split("\n").find((l) => GOL_ETIKET.test(l)) || "";
    const redove = b.split("\n").map((l) => l.replace(/\[[^\]]*\]|\([^)]*\)/g, "").trim()).filter((l) => l && !GOL_ETIKET.test(l));
    return { pripev: E_PRIPEV.test(etiket), redove, klyuch: redove.join("|").toLowerCase() };
  }).filter((x) => x.redove.length >= 3);
  const broi = {};
  strofi.forEach((x) => { broi[x.klyuch] = (broi[x.klyuch] || 0) + 1; });
  if (strofi.length < 3) return [];
  const k = strofi.find((x) => !x.pripev && broi[x.klyuch] === 1);
  return k ? k.redove.slice(0, 4) : [];
}

export async function handleDemo(request, env, m) {
  if (!env.PESNI) return new Response("Няма хранилище", { status: 500 });
  if (m.mp3) {
    const range = request.headers.get("Range");
    let obj;
    let opts = {};
    if (range) {
      const r = range.match(/bytes=(\d*)-(\d*)/);
      if (r) {
        const head = await env.PESNI.head("demo/" + m.token + ".mp3");
        if (!head) return new Response("Няма го", { status: 404 });
        const size = head.size;
        let start = r[1] === "" ? Math.max(0, size - Number(r[2])) : Number(r[1]);
        let end = r[1] !== "" && r[2] !== "" ? Math.min(Number(r[2]), size - 1) : size - 1;
        if (start >= size || start > end) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + size } });
        obj = await env.PESNI.get("demo/" + m.token + ".mp3", { range: { offset: start, length: end - start + 1 } });
        if (!obj) return new Response("Няма го", { status: 404 });
        return new Response(obj.body, {
          status: 206,
          headers: {
            "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes", "Cache-Control": "private, max-age=3600",
            "Content-Range": "bytes " + start + "-" + end + "/" + size, "Content-Length": String(end - start + 1)
          }
        });
      }
    }
    obj = await env.PESNI.get("demo/" + m.token + ".mp3", opts);
    if (!obj) return new Response("Няма го", { status: 404 });
    return new Response(obj.body, {
      headers: { "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes", "Content-Length": String(obj.size), "Cache-Control": "private, max-age=3600" }
    });
  }

  if (m.pismo) {
    const nyama = () => new Response("Няма го", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    const po = await env.PESNI.get("demo/" + m.token + (m.s20 ? ".pismo20.json" : m.s0 ? ".pismo0.json" : ".pismo.json"));
    if (!po) return nyama();
    let p;
    try { p = JSON.parse(await po.text()); } catch (e) { p = null; }
    if (!p || !p.html) return nyama();
    const lenta = '<div style="font:14px/1.5 system-ui,sans-serif;background:#fff3cd;color:#222;padding:12px 16px;border-bottom:2px solid #d2577f">' +
      "<b>ПРЕГЛЕД · НЕПЛАТЕНА поръчка " + esc(p.order_no) + (m.s20 ? " · писмото с 20 %" : m.s0 ? " · писмото БЕЗ отстъпка" : " · писмото с 10 %") + " — още не е пратено.</b><br>Тема: " + esc(p.subject) +
      "<br>Прикачено: " + esc(p.fail) + "</div>";
    /* Адресът на прегледа се познава от токена, затова ключът за настройките не се показва тук. */
    return new Response(lenta + String(p.html).replace(/\?k=[0-9a-f]{24}(#nastroyki)?/g, ""), {
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" }
    });
  }

  const metaObj = await env.PESNI.get("demo/" + m.token + ".json");
  if (!metaObj) return new Response("Тази страница вече я няма.", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const d = JSON.parse(await metaObj.text());
  /* 16.12.2026: и касата в евро на този Worker (/kasa/…), не само старите buy.stripe.com. */
  const plashtane = /^https:\/\/(buy\.stripe\.com\/|pesenta-nap\.pesenta-nap\.workers\.dev\/kasa\/)/.test(d.plashtane || "") ? kamKasata(env, d.plashtane) : "https://pesenta.bg";
  /* Страницата е на езика на клиента (17.12.2026): ezik идва от demoPismo, липсва за български. */
  const ezik = imaDemo(d.ezik) ? d.ezik : "bg";
  const D = ezik === "bg" ? {
    pripev: "Припев", nadzaglavie: "Песен по поръчка · първо слушане", uvodStr: "Ето припева — пусни го:",
    samoPripev: "Това е само припевът.", cyala: "Цялата песен, с куплетите от твоята история, е при теб до 24 часа след плащането.",
    buton: "Хайде да я запеем!", kod: "Кодът е вече в линка, не е нужно да го пишеш.", lozung: "pesenta.bg · песни с история",
    pusni: "Пусни припева", spri: "Спри", porachka: "Поръчка", naslov: "припевът", podpis: "Миро",
    zaglavie: (za) => za ? "Песента за " + za + " вече звучи" : "Песента ти вече звучи"
  } : { ...tekstoveDemo(ezik).demo, naslov: tekstoveDemo(ezik).demo.pripev, podpis: tekstoveDemo(ezik).podpis };
  // 12.12.2026: страницата е в същия вид като писмото с демото (тъмно, злато, розово-оранжева преливка).
  let kod = "";
  try { kod = new URL(plashtane).searchParams.get("prefilled_promo_code") || ""; } catch (e) { kod = ""; }
  kod = /^[A-Z0-9-]{2,20}$/.test(kod) ? kod : "";
  const nova = d.novaCena || d.staraCena || "19,90 €";
  const stara = d.staraCena && d.novaCena && d.staraCena !== d.novaCena ? d.staraCena : "";
  const sek = Math.round(Number(d.sek));
  const dalzh = sek > 0 ? Math.floor(sek / 60) + ":" + String(sek % 60).padStart(2, "0") : "";
  const zaglavieGore = D.zaglavie(esc(d.ime));
  const nastroyki = ezik === "bg" ? await nastroykiBlok(env, m.token, d, new URL(request.url)) : "";
  const sVideo = /\/kasa\/pesenVideo|fZuaEYbT26Uj/.test(d.plashtane || "");   /* поръчката е с видео */
  /* Два варианта за избор (23.12.2026; на чуждите езици от 24.12.2026, текстовете са в ezici/otkas.js):
     "a" — ясна каса, "b" — и първият куплет. Без env.OTKAS_VARIANT страницата е досегашната.
     Видео на чужд език не се продава: такава поръчка също остава на досегашната. */
  const O = ezik === "bg" ? null : OTKAS[ezik], [oB, oStripe, oKod, oKak, oOst, oSashta, oCyala, oMp3, oStr, oKor] = O || [];
  const variant = (ezik === "bg" || (O && !sVideo)) && /^[ab]$/.test(env.OTKAS_VARIANT || "") ? env.OTKAS_VARIANT : "";
  let kuplet = [], sashtata = false;   /* пазим ли песента от откъса — смени ли човекът настройките, suno_v1 е празно */
  if (variant && env.DB) {
    const r = await env.DB.prepare("SELECT tekst, suno_v1 FROM demota WHERE order_no=?").bind(d.porachka || "").first().catch(() => null);
    sashtata = !!(r && r.suno_v1);
    if (variant === "b" && sashtata) kuplet = parviKuplet(r.tekst);
  }
  const redCena = '<div class="cn"><span class="nv">' + esc(nova) + "</span>" + (stara ? '<s class="st">' + esc(stara) + "</s>" : "") +
    (kod ? '<span class="kd2">−' + (Number(d.pct) || 10) + (O ? " % · " : " % с код ") + esc(kod) + "</span>" : "") + "</div>";
  const butonPlati = '<a class="cta" href="' + esc(plashtane) + '">' + (O ? oB : sVideo ? "Вземи песента и видеото" : "Вземи цялата песен") + ' · <span class="nb">' + esc(nova) + "</span></a>" +
    '<p class="ms sr">' + (O ? oStripe : "Плащаш с карта на защитената страница на Stripe.") + (kod ? " " + (O ? oKod : "Кодът е вече приложен.") : "") + "</p>";
  const poluchavash = O ? '<ul class="po">' + [sashtata ? oSashta : oCyala, oMp3, oStr, oKor].map((x) => "<li>" + x + "</li>").join("") + "</ul>" : '<ul class="po"><li>' + (sashtata ? "Същата песен, цялата, с всички куплети" : "Цялата песен, с куплетите от твоята история") + '</li>' + (sVideo ? "<li>Видео към песента, с твоите снимки или с подходящи за нея</li>" : "") + '<li>MP3 и текстът на имейла ти до 24 часа, или ти връщаме парите</li>' +
    "<li>Лична страница, която да препратиш</li><li>Една безплатна корекция, ако нещо не е точно</li></ul>";
  const sredata = !variant ? "" : (variant === "b" && kuplet.length
    ? '<section class="ku"><p class="pr">' + (O ? oKak : "А ето как започва") + '</p><p class="kt">' + kuplet.map(esc).join("<br>") + '</p><p class="kn">' + (O ? oOst : "Останалото ще го чуеш в цялата песен.") + "</p></section>"
    : '<p class="t">' + (O ? D.samoPripev : "Това е само припевът. Останалата част от песента те чака.") + "</p>") + redCena + butonPlati + poluchavash;
  const VIS = [6, 10, 16, 22, 14, 8, 12, 20, 26, 18, 10, 6, 12, 18, 24, 16, 9, 14, 22, 26, 20, 12, 8, 14, 20, 16, 10, 6, 11, 17, 23, 15, 9, 13, 19, 24];
  const lenti = VIS.map((h) => '<i style="height:' + h + 'px"></i>').join("");
  const html = `<!doctype html><html lang="${langKod(ezik)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>${esc(d.zaglavie)} · ${D.naslov}</title>
<link rel="stylesheet" href="https://pesenta.bg/assets/css/fonts.css">
<style>
:root{color-scheme:dark}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:#0B0A1A;color:#F4F2FF;font-family:Manrope,-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px 12px}
.k{width:100%;max-width:560px;background:#12101F;border:1px solid #34315a;border-radius:24px;padding:28px 36px 0}
.logo{display:block;width:157px;height:30px}
.vh{margin:26px 0 14px;font-size:11px;line-height:1.4;letter-spacing:.22em;text-transform:uppercase;color:#ff7aa8}
h1{margin:0 0 18px;font-family:Unbounded,sans-serif;font-size:26px;line-height:1.3;font-weight:700}
.t{margin:0 0 16px;font-size:16px;line-height:1.65;color:#d4d0ea}
.pl{display:flex;align-items:center;gap:16px;background:#1A1830;border:1px solid #34315a;border-radius:20px;padding:20px;margin:10px 0 30px;cursor:pointer}
.bt{flex:none;width:56px;height:56px;border-radius:50%;border:0;background:#FF6F6E linear-gradient(135deg,#FF4D8D,#FFA14D);color:#fff;font-size:20px;line-height:56px;padding:0;cursor:pointer}
.bt:focus-visible{outline:2px solid #ff7aa8;outline-offset:3px}
.in{flex:1;min-width:0}
.ime{margin:0;font-family:Unbounded,sans-serif;font-size:16px;line-height:1.3;font-weight:700}
.pr{margin:4px 0 0;font-size:11px;line-height:1.3;letter-spacing:.16em;text-transform:uppercase;color:#ff7aa8}
.vl{position:relative;display:flex;align-items:flex-end;gap:2px;height:50px;margin:0 0 -12px;padding:12px 0;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.vl::after{content:"";position:absolute;left:var(--p,0%);top:8px;bottom:8px;width:4px;margin-left:-2px;border-radius:2px;background:#fff}
.vl:focus-visible{outline:2px solid #ff7aa8;outline-offset:2px;border-radius:8px}
.vl i{flex:1 1 0;min-width:0;border-radius:2px;background:#3E3B5E;transition:background-color .15s}
.vl i.on{background:var(--c)}
.cn{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin:2px 0 16px}
.nv{font-family:Unbounded,sans-serif;font-size:26px;line-height:1;font-weight:700}
.st{font-size:15px;color:#a9a4c9}
.kd{border:2px dashed #ff4d8d;border-radius:10px;padding:9px 13px;font-size:16px;line-height:1;font-weight:800;letter-spacing:.06em;color:#fff;white-space:nowrap}
.cta{display:block;text-align:center;background:#FF6F6E linear-gradient(90deg,#FF4D8D,#FFA14D);color:#12101F;text-decoration:none;font-weight:700;font-size:17px;letter-spacing:.01em;padding:18px 24px;border-radius:14px;margin:0 0 16px}
.cta:focus-visible{outline:2px solid #ff7aa8;outline-offset:3px}
.ms{margin:0 0 6px;font-size:13px;line-height:1.65;color:#a9a4c9}
.ln{height:1px;background:#34315a;margin:24px 0 0}
.pd{padding:24px 0 34px;font-size:13px;line-height:1.7;color:#a9a4c9}
.pd b{display:block;margin:0 0 6px;font-family:Unbounded,sans-serif;font-size:17px;font-weight:700;color:#ff7aa8}
.pd a{color:#a9a4c9;text-decoration:none}
.dn{margin:18px 0 0;font-size:11px;line-height:1.5;letter-spacing:.18em;text-transform:uppercase;color:#a9a4c9}
${variant ? `.pl{margin-bottom:22px}.cn{margin-bottom:14px}
.kd2{font-size:14px;font-weight:700;color:#ffb27a}
.nb{white-space:nowrap}.cta{padding:18px 10px}
.sr{text-align:center;margin-bottom:20px}
.po{list-style:none;margin:0 0 8px;padding:0}
.po li{position:relative;padding:7px 0;padding-inline-start:28px;font-size:15px;line-height:1.5;color:#d4d0ea}
.po li::before{content:"";position:absolute;inset-inline-start:4px;top:11px;width:7px;height:12px;border:solid #ff7aa8;border-width:0 2px 2px 0;transform:rotate(42deg)}
.ku{margin:0 0 22px;padding:2px 0 0}
.kt{margin:10px 0 0;font-size:18px;line-height:1.6;color:#F4F2FF}
.kn{margin:8px 0 0;font-size:14px;line-height:1.5;color:#a9a4c9}
` : ""}${nastroyki ? NASTROYKI_CSS : ""}
@media (max-width:480px){.k{padding:24px 22px 0}h1{font-size:23px}.pl{padding:16px;gap:14px}}
</style></head><body><main class="k">
<a href="https://pesenta.bg"><img class="logo" src="https://pesenta.bg/assets/img/logo-mail-v1-podpis.png" width="157" height="30" alt="pesenta.bg"></a>
<p class="vh">${D.nadzaglavie}</p>
<h1>${zaglavieGore}</h1>
<p class="t">${D.uvodStr}</p>
<div class="pl" id="pl"><button class="bt" id="b" aria-label="${D.pusni}">&#9654;</button><div class="in">
<p class="ime">${esc(d.zaglavie)}</p>
<p class="pr">${D.pripev}<span id="v">${dalzh ? " · " + dalzh : ""}</span></p>
<div class="vl" id="w" role="slider" tabindex="0" aria-label="${D.pripev}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">${lenti}</div></div></div>
<audio id="a" src="/demo/${m.token}.mp3" preload="metadata"></audio>
${variant ? sredata : `<p class="t">${D.samoPripev} ${D.cyala}</p>
<div class="cn"><span class="nv">${esc(nova)}</span>${stara ? '<s class="st">' + esc(stara) + "</s>" : ""}${kod ? '<span class="kd">−' + (Number(d.pct) || 10) + ' % · ' + esc(kod) + "</span>" : ""}</div>
<a class="cta" href="${esc(plashtane)}">${D.buton}</a>
${kod ? '<p class="ms">' + (ezik !== "bg" ? D.kod : kod === "PESEN10" ? "Кодът е вече приложен за тази песен. Важи и за други песни." : "Кодът е вече приложен за тази песен.") + "</p>" : ""}`}
${nastroyki}
<div class="ln"></div>
<div class="pd"><b>${D.podpis}</b><a href="tel:+359899456326" style="color:#C9C5E2">+359 899 456 326</a> · <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a> · ${D.porachka} ${esc(d.porachka)}</div>
</main><p class="dn">${saytVrazka(D.lozung, "#a9a4c9")}</p>
<script>
const a=document.getElementById('a'),b=document.getElementById('b'),v=document.getElementById('v'),L=[...document.querySelectorAll('#w i')];
const f=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const mix=t=>{const x=[255,77,141],y=[255,161,77];return 'rgb('+x.map((c,k)=>Math.round(c+(y[k]-c)*t)).join(',')+')'};
L.forEach((e,i)=>e.style.setProperty('--c',mix(i/(L.length-1))));
const w=document.getElementById('w');let tegli=0,chaka=-1;
const pokaji=p=>{const n=Math.round(p*L.length);L.forEach((e,i)=>e.classList.toggle('on',i<n));w.style.setProperty('--p',p*100+'%');w.setAttribute('aria-valuenow',Math.round(p*100));
if(a.duration){v.textContent=' · '+f(p*a.duration)+' / '+f(a.duration);w.setAttribute('aria-valuetext',f(p*a.duration)+' / '+f(a.duration))}};
/* Превъртане (23.12.2026): дърпане или докосване по вълната, стрелките на клавиатурата.
   Докосване, преди песента да е тръгнала, я пуска оттам. Мястото се пази, докато дойдат данните. */
const kade=e=>{const r=w.getBoundingClientRect();return Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))};
const otidi=p=>{if(a.duration)a.currentTime=Math.min(p*a.duration,a.duration-.05);else chaka=p};
w.onpointerdown=e=>{if(e.button)return;tegli=1;try{w.setPointerCapture(e.pointerId)}catch(x){}pokaji(kade(e));e.preventDefault()};
w.onpointermove=e=>{if(tegli)pokaji(kade(e))};
w.onpointerup=e=>{if(!tegli)return;tegli=0;otidi(kade(e));if(a.paused&&!a.played.length)a.play()};
w.onpointercancel=()=>{tegli=0;pokaji(a.duration?a.currentTime/a.duration:0)};
w.onkeydown=e=>{const k={ArrowRight:3,ArrowUp:3,ArrowLeft:-3,ArrowDown:-3}[e.key];if(e.key==='Home')otidi(0);else if(k&&a.duration)otidi(Math.max(0,a.currentTime+k)/a.duration);else if(e.key===' '||e.key==='Enter')t();else return;e.preventDefault()};
const t=()=>{a.paused?a.play():a.pause()};
document.getElementById('pl').onclick=e=>{if(!b.contains(e.target)&&!w.contains(e.target))t()};b.onclick=t;
a.onplay=()=>{b.innerHTML='&#10074;&#10074;';b.setAttribute('aria-label','${D.spri}')};
a.onpause=()=>{b.innerHTML='&#9654;';b.setAttribute('aria-label','${D.pusni}')};
a.onended=()=>{a.onpause();pokaji(1)};
a.ontimeupdate=()=>{if(a.duration&&!tegli)pokaji(a.currentTime/a.duration)};
a.onloadedmetadata=()=>{if(chaka>=0){const p=chaka;chaka=-1;otidi(p)}else if(!a.played.length)v.textContent=' · '+f(a.duration)};
if(location.search.includes('zapis='))history.replaceState(null,'',location.pathname+location.search.replace(/&zapis=\w+/,'')+location.hash);
const br={},S=e=>{if(br[e])return;br[e]=1;try{navigator.sendBeacon('/sabitie',new Blob([JSON.stringify({e,p:'/demo',d:'${ezik}'})],{type:'text/plain;charset=UTF-8'}))}catch(x){}};
S('Sample Open');a.addEventListener('playing',()=>S('Sample Play'));document.querySelector('.cta').addEventListener('click',()=>S('Sample Pay Click'));
</script></body></html>`;
  return new Response(naglasiEzik(html, ezik), { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex", "Referrer-Policy": "no-referrer" } });
}
