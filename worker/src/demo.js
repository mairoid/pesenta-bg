/* Демото на песента (02.12.2026): страница с плейър за припева, ~20 s, и бутон за плащане.
   GET /demo/<токен>      — страницата
   GET /demo/<токен>.mp3  — самият припев (с Range, за да върви на iPhone)
   В R2 (PESNI): demo/<токен>.mp3 и demo/<токен>.json = { ime, zaglavie, porachka, plashtane, staraCena, novaCena }.
   Токенът е случаен (16 hex) — без него страницата не се намира. Без имейли и телефони в JSON-а.
   GET /demo/<токен>/pismo — прегледът на писмото с демото, преди Мирослав да натисне „Прати“
   (07.12.2026). Писмото е в demo/<токен>.pismo.json; адресът на клиента не се показва. */

const TOKEN_RE = /^\/demo\/([0-9a-f]{16})(\.mp3|\/pismo)?$/;

export function demoMatch(pathname) {
  const m = pathname.match(TOKEN_RE);
  return m ? { token: m[1], mp3: m[2] === ".mp3", pismo: m[2] === "/pismo" } : null;
}

const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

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
    const po = await env.PESNI.get("demo/" + m.token + ".pismo.json");
    if (!po) return nyama();
    let p;
    try { p = JSON.parse(await po.text()); } catch (e) { p = null; }
    if (!p || !p.html) return nyama();
    const lenta = '<div style="font:14px/1.5 system-ui,sans-serif;background:#fff3cd;color:#222;padding:12px 16px;border-bottom:2px solid #d2577f">' +
      "<b>ПРЕГЛЕД · НЕПЛАТЕНА поръчка " + esc(p.order_no) + " — още не е пратено.</b><br>Тема: " + esc(p.subject) +
      "<br>Прикачено: " + esc(p.fail) + "</div>";
    return new Response(lenta + p.html, {
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" }
    });
  }

  const metaObj = await env.PESNI.get("demo/" + m.token + ".json");
  if (!metaObj) return new Response("Тази страница вече я няма.", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const d = JSON.parse(await metaObj.text());
  const plashtane = /^https:\/\/buy\.stripe\.com\//.test(d.plashtane || "") ? d.plashtane : "https://pesenta.bg";
  const cena = d.staraCena && d.novaCena && d.staraCena !== d.novaCena
    ? '<s style="opacity:.6">' + esc(d.staraCena) + "</s> " + esc(d.novaCena)
    : esc(d.novaCena || d.staraCena || "19,90 €");
  const html = `<!doctype html><html lang="bg"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>${esc(d.zaglavie)} · припевът</title>
<style>
:root{color-scheme:dark}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:#0B0A1A;color:#F4F2FF;font-family:'Segoe UI','Helvetica Neue',Arial,sans-serif;display:flex;align-items:center;justify-content:center;padding:24px 16px}
.k{width:100%;max-width:440px;background:#12101F;border-radius:22px;padding:28px 24px 26px;box-shadow:0 20px 60px rgba(0,0,0,.5);text-align:center}
.logo{display:block;margin:0 auto 18px;width:170px;height:auto}
.mal{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#8F8AB0;margin:0 0 6px}
h1{font-size:24px;line-height:1.25;margin:0 0 4px}
.za{color:#A9A4C9;font-size:15px;margin:0 0 22px}
.pl{display:flex;align-items:center;gap:14px;background:#1C1930;border-radius:16px;padding:14px 16px;margin:0 0 10px}
.bt{flex:none;width:58px;height:58px;border-radius:50%;border:0;background:linear-gradient(135deg,#D2577F,#B4498F);color:#fff;font-size:22px;cursor:pointer}
.ln{flex:1;height:6px;background:#2A2640;border-radius:3px;overflow:hidden}
.ln i{display:block;height:100%;width:0;background:#FF4D8D}
.vr{flex:none;font-size:13px;color:#A9A4C9;min-width:38px;text-align:right}
.bel{font-size:13px;color:#8F8AB0;margin:0 0 22px}
.cta{display:inline-block;background:linear-gradient(90deg,#D2577F,#B4498F);color:#fff;text-decoration:none;font-weight:bold;font-size:17px;padding:15px 28px;border-radius:999px}
.cn{margin:12px 0 0;font-size:15px;color:#D9D5EE}
.dl{margin:18px 0 0;font-size:13px;color:#8F8AB0}
</style></head><body><main class="k">
<img class="logo" src="https://pesenta.bg/assets/img/logo-mail-v1.png" alt="pesenta.bg">
<p class="mal">Припевът · около 20 секунди</p>
<h1>${esc(d.zaglavie)}</h1>
<p class="za">за ${esc(d.ime)}</p>
<div class="pl"><button class="bt" id="b" aria-label="Пусни">▶</button><div class="ln"><i id="l"></i></div><span class="vr" id="v">0:00</span></div>
<audio id="a" src="/demo/${m.token}.mp3" preload="metadata"></audio>
<p class="bel">Това е само припевът. Цялата песен е с куплетите.</p>
<a class="cta" href="${esc(plashtane)}">♫ Искам цялата песен</a>
<p class="cn">${cena} · до 24 часа след плащането</p>
<p class="dl">Поръчка ${esc(d.porachka)} · pesenta.bg</p>
</main><script>
const a=document.getElementById('a'),b=document.getElementById('b'),l=document.getElementById('l'),v=document.getElementById('v');
const f=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
b.onclick=()=>{a.paused?a.play():a.pause()};
a.onplay=()=>{b.textContent='❚❚'};a.onpause=a.onended=()=>{b.textContent='▶'};
a.ontimeupdate=()=>{if(a.duration){l.style.width=(a.currentTime/a.duration*100)+'%';v.textContent=f(a.currentTime)}};
a.onloadedmetadata=()=>{v.textContent=f(a.duration)};
</script></body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } });
}
