/* Настройките на песента след откъса (22.12.2026, Мирослав: „да може клиента да се връща и да
   променя настройките за песента“; „не можех да видя какви настройки съм направил“)
   ─────────────────────────────────────────────────────────────────────
   GET  /demo/<токен>?k=<ключ>        — под плейъра се показват изборите и формата за промяна
   POST /demo/<токен>/nastroyki       — записва промяната (полето k е ключът)

   Ключът е отделен от токена и стои в demo/<токен>.json: страницата с откъса се препраща на
   близки, а разказът е личен. Без ключ няма нито показване, нито промяна. Имейл и телефон не
   се показват никога. Само на български — другите езици нямат текстове.

   Какво става с промяната: старият бриф отива в brif_istoriya (prichina 'nastroyki', вътре и
   номерата на старата песен в _demo), новият — в briefs, а suno_v1/suno_v2 в demota се чистят.
   Последното е важно: платена поръчка с тях взима ГОТОВАТА песен от откъса (tools/odobrenie.mjs
   novi), т.е. промяната нямаше да влезе. Ново демо не тръгва само — в Telegram идва бутон.
   Връщане на една поръчка: от реда в brif_istoriya. */
import { broyach, esc } from "./vaucher.js";
import { platenaLi, poletaOt, vIstoriya } from "./brif.js";
import { ezikOtVid } from "./ezici.js";
import { izvestiNastroyki } from "./telegram.js";
import { IKONI, PLOCHKI } from "./ikoni.js";

const KLYUCH_RE = /^[0-9a-f]{24}$/;
const NA_DEN = 10, TELO_MAX = 40000, RAZKAZ_MAX = 6000;

export const novKlyuch = () => [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, "0")).join("");

/* Същите стойности като във формата: по тях автоматът избира стила. */
export const IZBORI = Object.fromEntries(Object.entries(PLOCHKI).map(([k, l]) => [k, l.map((x) => x.v)]));
const POLETA = [["recipient", "За кого"], ["relation", "Кой е за теб"], ["povod", "Повод"], ["nastroenie", "Настроение"], ["glas", "Глас"], ["stilove", "Стил"], ["ezik", "Език"], ["razkaz", "Разказ"]];
/* Редът в готовия бриф (claude_brief), от който автоматът пише песента. */
const RED = { povod: "- Повод: ", nastroenie: "- Настроение: ", glas: "- Вокал: ", stilove: "- Стилове: ", ezik: "- Език: " };

/* Настроението и гласът ги има само в готовия бриф, не като отделни полета. */
function otBrifa(tekst, nachalo) {
  const r = String(tekst || "").split("\n").find((l) => l.startsWith(nachalo));
  const v = r ? r.slice(nachalo.length).trim() : "";
  return /^по преценка|^не е посочен/.test(v) ? "" : v;
}
export function nastroykiOt(poleta) {
  const p = poleta || {}, n = {};
  for (const [k] of POLETA) n[k] = String(p[k] == null ? (RED[k] ? otBrifa(p.claude_brief, RED[k]) : "") : p[k]).trim();
  return n;
}

/* Новите полета. Непозната стойност от списък се пренебрегва — остава старата. */
export function prilozhiNastroyki(poleta, vhod) {
  const staro = nastroykiOt(poleta), novo = { ...staro };
  const kratko = (v, n) => String(v || "").replace(/\s+/g, " ").trim().slice(0, n);
  if (vhod.has("recipient") && kratko(vhod.get("recipient"), 80)) novo.recipient = kratko(vhod.get("recipient"), 80);
  for (const k of ["relation", "povod", "nastroenie", "glas", "ezik"]) if (IZBORI[k].includes(vhod.get(k))) novo[k] = vhod.get(k);
  const st = vhod.getAll("stilove").filter((x) => IZBORI.stilove.includes(x));
  if (st.length) {
    /* „R&B / Соул“ и свой стил от клиента: нещо извън списъка не се губи. */
    const svoi = staro.stilove.split(", ").filter((x) => x && !IZBORI.stilove.includes(x));
    novo.stilove = [...new Set(st), ...svoi].join(", ");
  }
  if (vhod.has("razkaz")) novo.razkaz = String(vhod.get("razkaz")).replace(/\r\n?/g, "\n").trim().slice(0, RAZKAZ_MAX) || staro.razkaz;

  const razliki = POLETA.filter(([k]) => novo[k] !== staro[k]).map(([k, ime]) => ({ k, ime, ot: staro[k], na: novo[k] }));
  const p = { ...poleta };
  for (const r of razliki) p[r.k] = r.na;
  if (razliki.length && p.claude_brief) p.claude_brief = smeniBrifa(String(p.claude_brief), novo, new Set(razliki.map((r) => r.k)));
  return { poleta: p, razliki };
}
function smeniBrifa(tekst, n, koi) {
  const l = tekst.split("\n");
  const smeni = (nachalo, v) => { const i = l.findIndex((x) => x.startsWith(nachalo)); if (i >= 0) l[i] = nachalo + v; };
  for (const k of Object.keys(RED)) if (koi.has(k)) smeni(RED[k], n[k]);
  if (koi.has("recipient") || koi.has("relation")) smeni("- Получател: ", (n.recipient || "не е посочен") + (n.relation ? " (" + n.relation + " на клиента)" : ""));
  if (koi.has("razkaz")) {
    const a = l.indexOf("## Историята"), b = l.indexOf("## Качества и навици", a);
    if (a >= 0 && b > a) {
      const belezhki = l.slice(a + 1, b).filter((x) => x.startsWith("(!) "));   /* гласов запис, снимки */
      l.splice(a + 1, b - a - 1, n.razkaz, "", ...belezhki.flatMap((x) => [x, ""]));
    }
  }
  return l.join("\n");
}

/* Връзката за писмото. Старите откъси нямат ключ — тук им се слага. */
export async function vrazkaNastroyki(env, token, meta) {
  try {
    if (!KLYUCH_RE.test(meta.klyuch || "")) {
      meta = { ...meta, klyuch: novKlyuch() };
      await env.PESNI.put("demo/" + token + ".json", JSON.stringify(meta), { httpMetadata: { contentType: "application/json" } });
    }
    return env.PUBLIC_BASE + "/demo/" + token + "?k=" + meta.klyuch + "#nastroyki";
  } catch (e) { return ""; }
}

/* Сравнение без ранен изход: времето не издава колко знака съвпадат. */
function klyuchatE(meta, k) {
  const a = String((meta && meta.klyuch) || ""), b = String(k || "");
  if (!KLYUCH_RE.test(a) || !KLYUCH_RE.test(b)) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

async function sastoyanie(env, meta) {
  const b = await env.DB.prepare(`SELECT b.created_at, b.vid, b.povod, b.stilove, b.ezik, b.razkaz, b.poleta, d.izprateno_at, d.suno_v1, d.suno_v2, d.zaglavie
     FROM briefs b LEFT JOIN demota d ON d.order_no = b.order_no WHERE b.order_no = ?`).bind(String(meta.porachka || "")).first();
  if (!b || ezikOtVid(b.vid) !== "bg") return null;
  return { b, platena: (await platenaLi(env.DB, meta.porachka)).platena };
}

const ic = (i) => '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + IKONI[i] + "</svg>";
/* Парчето под плейъра. "" = без ключ, без бриф или паднала база: страницата остава както досега. */
export async function nastroykiBlok(env, token, meta, url) {
  if (!klyuchatE(meta, url.searchParams.get("k"))) return "";
  let s;
  try { s = await sastoyanie(env, meta); } catch (e) { return ""; }
  if (!s) return "";
  const n = nastroykiOt(poletaOt(s.b.poleta)), stari = n.stilove.split(", ").filter(Boolean);
  const z = url.searchParams.get("zapis");
  const saobsht = z === "ok" ? "Записахме промените." : z === "bez" ? "Нищо не е променено." : z === "ne" ? "Не успяхме да запишем. Опитай пак или ни пиши." : "";
  const smenen = s.b.izprateno_at && s.b.created_at > s.b.izprateno_at;
  const ikona = (x) => x.z || ic(x.i || "note");
  const plochka = (k, x, on) => '<label class="tl' + (k === "ezik" ? " zn" : "") + '"><input type="' + (k === "stilove" ? "checkbox" : "radio") + '" name="' + k + '" value="' + esc(x.v) + '"' + (on ? " checked" : "") + ">" +
    '<span class="pl2">' + (x.r ? "" : ikona(x)) + "<b>" + esc(x.n) + '</b><i class="ck">' + ic("check") + "</i></span></label>";
  /* Редът със сегашния избор. Стойност извън формата (стар или ръчен бриф) е само с надпис. */
  const redche = (k, ime) => {
    const v = n[k], l = PLOCHKI[k] || [], x = l.find((y) => y.v === (k === "stilove" ? stari[0] : v));
    const nadpis = k === "stilove" ? stari.map((y) => (l.find((q) => q.v === y) || { n: y }).n).join(", ") : x ? x.n : v;
    return '<span class="ik">' + (k === "recipient" ? ic("me") : k === "razkaz" ? ic("book") : x && !x.r ? ikona(x) : ic("note")) + "</span><small>" + ime + "</small><b>" + (nadpis ? esc(nadpis) : "не е избрано") + "</b>";
  };
  /* Всеки ред се отваря сам и затваря другия (общото name на details). */
  const otvori = (k, ime, vatre) => '<details class="rd" name="n"><summary>' + redche(k, ime) + "</summary>" + vatre + "</details>";
  const grupa = (k, ime) => {
    const on = (x) => (k === "stilove" ? stari.includes(x.v) : n[k] === x.v), red = (l) => '<div class="gr">' + l.map((x) => plochka(k, x, on(x))).join("") + "</div>";
    const redki = PLOCHKI[k].filter((x) => x.r);
    return otvori(k, ime, '<fieldset aria-label="' + ime + '">' + red(PLOCHKI[k].filter((x) => !x.r)) +
      (redki.length ? '<details class="osh"' + (redki.some(on) ? " open" : "") + "><summary>Още</summary>" + red(redki) + "</details>" : "") + "</fieldset>");
  };
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="ig" gradientUnits="userSpaceOnUse" x1="4" y1="3" x2="20" y2="21"><stop offset="0" stop-color="#ff4d8d"/><stop offset="1" stop-color="#ffa14d"/></linearGradient></defs></svg><section class="ns" id="nastroyki"><h2>Настройките на песента</h2>
${saobsht ? '<p class="sb" role="status">' + saobsht + "</p>" : ""}
${smenen && !s.platena ? '<p class="t">Песента ще направим наново по тези настройки. Откъсът горе е още по старите.</p>' : ""}
${s.platena ? '<p class="ms">Песента е платена. За промяна ни пиши на <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.</p>' + POLETA.map(([k, ime]) => '<div class="rd"><div class="sm">' + redche(k, ime) + "</div></div>").join("") : `<p class="ms">Натисни реда, който искаш да смениш. Харесва ли ти припевът, не променяй нищо: при промяна правим песента наново и мелодията ще е друга.</p>
<form method="post" action="/demo/${token}/nastroyki"><input type="hidden" name="k" value="${esc(meta.klyuch)}">
${otvori("recipient", "За кого", '<div class="pole"><input name="recipient" aria-label="За кого" maxlength="80" value="' + esc(n.recipient) + '"></div>')}
${grupa("relation", "Кой е за теб")}${grupa("povod", "Повод")}${grupa("nastroenie", "Настроение")}${grupa("glas", "Глас")}${grupa("stilove", "Стил")}${grupa("ezik", "Език")}
${otvori("razkaz", "Разказ", '<div class="pole"><textarea name="razkaz" aria-label="Разказ" rows="7" maxlength="' + RAZKAZ_MAX + '">' + esc(n.razkaz) + "</textarea></div>")}
<button class="zp">Запиши промените</button></form>
<script>document.querySelector('.ns form').addEventListener('input',e=>{const r=e.target.closest('.rd'),b=r&&r.querySelector('summary b'),i=r.querySelector('.ik'),c=[...r.querySelectorAll('input:checked')];if(e.target.type==='text'||e.target.type==='textarea'){b.textContent=e.target.value||'не е избрано';return}b.textContent=c.map(x=>x.nextElementSibling.querySelector('b').textContent).join(', ')||'не е избрано';const g=c[0]&&c[0].nextElementSibling.querySelector(':scope>svg');if(g)i.replaceChildren(g.cloneNode(true))})</script>`}</section>`;
}

/* Плочките и иконите са като в assets/css/forma.css. */
export const NASTROYKI_CSS = `.ns{border-top:1px solid #34315a;margin:24px 0 0;padding:24px 0 0}
.ns h2{margin:0 0 16px;font-family:Unbounded,sans-serif;font-size:19px;line-height:1.3;font-weight:700}
.gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0;padding:0;list-style:none}
.pl2{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;height:100%;min-height:78px;padding:10px 5px 9px;border:2px solid #34315a;border-radius:18px;background:linear-gradient(180deg,#211e40,#17152f);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 6px 16px rgba(0,0,0,.22);text-align:center}
.pl2 b{font-size:13px;line-height:1.2;font-weight:700;overflow-wrap:anywhere;text-wrap:balance}
.ns small{font-size:12px;line-height:1.2;color:#a9a4c9}
svg.i{width:28px;height:28px;flex:none;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 3px 8px rgba(255,77,141,.34))}
svg.i .a{fill:rgba(255,77,141,.22);stroke:url(#ig)}svg.i .f{fill:currentColor;stroke:none}svg.i .g{fill:url(#ig);stroke:none}
svg.i .gr{display:inline;fill:url(#ig);stroke:url(#ig);stroke-width:1.3}svg.i .gs{stroke:url(#ig);stroke-width:2.3}svg.i .o{stroke:#f4f2ff}svg.i .t{stroke-opacity:.92}
svg.i .h{stroke:#fff;stroke-opacity:.75;stroke-width:1.4}svg.i .w{fill:#f4f2ff;stroke:none}svg.i .d{stroke:#2a1030;stroke-width:1.5}svg.i .df{fill:#2a1030;stroke:none}
svg.zname{width:30px;height:21px;border-radius:4px;box-shadow:0 0 0 1px rgba(128,128,128,.35)}
.ns summary{cursor:pointer;list-style:none}.ns summary::-webkit-details-marker{display:none}
.rd{border-bottom:1px solid #34315a}
.rd>summary,.sm{display:grid;grid-template-columns:30px 92px minmax(0,1fr) 12px;align-items:center;gap:12px;min-height:54px;padding:8px 0}
.rd>summary::after{content:"";width:8px;height:8px;border:solid #a9a4c9;border-width:0 2px 2px 0;transform:rotate(45deg);margin:-4px 0 0}
.rd[open]>summary::after{transform:rotate(225deg);margin:4px 0 0}
.rd small{font-size:14px}.rd :is(summary,.sm)>b{font-size:15px;line-height:1.35;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rd :is(fieldset,.pole){margin:4px 0 18px}.ik{display:grid;place-items:center}
.ns form{margin:6px 0 0}
.ns fieldset{border:0;padding:0;min-width:0}
.pole :is(input,textarea){display:block;width:100%;margin:0;padding:13px 14px;font:inherit;font-size:16px;font-weight:500;line-height:1.5;color:#f4f2ff;background:#1a1833;border:2px solid #34315a;border-radius:14px}
.tl{position:relative;display:block;cursor:pointer}.tl input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.tl:hover .pl2{border-color:#ff4d8d}
.tl input:checked+.pl2{border-color:#ff4d8d;background:linear-gradient(180deg,#33203f,#261733)}.tl input:checked+.pl2 b{color:#ff7aa8}
.ck{display:none;position:absolute;top:6px;right:6px;width:20px;height:20px;border-radius:50%;background:linear-gradient(100deg,#ff4d8d,#ffa14d);color:#16091c;place-items:center}
.ck svg.i{width:12px;height:12px;stroke-width:3;filter:none}.tl input:checked+.pl2 .ck{display:grid}
.osh{margin:10px 0 0}.osh>summary{display:inline-block;padding:10px 0;font-size:15px;font-weight:700;color:#ff7aa8}.osh .pl2{min-height:52px}
.zp{margin:20px 0 0;width:100%;min-height:54px;border:0;border-radius:27px;background:linear-gradient(100deg,#ff4d8d,#ffa14d);color:#16091c;font:inherit;font-weight:800;font-size:17px;cursor:pointer}
.ns summary:focus-visible,.zp:focus-visible,.pole :is(input,textarea):focus-visible,.tl input:focus-visible+.pl2{outline:3px solid #ffa14d;outline-offset:2px}
.ns .ms a{color:#ff7aa8}.sb{margin:0 0 16px;padding:12px 14px;border:2px solid #ff4d8d;border-radius:14px;font-size:15px}
@media (max-width:520px){.pl2{padding:10px 2px 9px}.pl2 b{font-size:12px}.gr:has(>:nth-child(4):last-child){grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:521px){.gr{grid-template-columns:repeat(4,minmax(0,1fr))}}`;

export async function handleNastroyki(request, env, token, ctx) {
  const ne = (s, t) => new Response(t, { status: s, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
  const raw = await request.text();
  if (raw.length > TELO_MAX) return ne(413, "Текстът е твърде дълъг.");
  const vhod = new URLSearchParams(raw);
  let meta = null;
  try { const o = await env.PESNI.get("demo/" + token + ".json"); meta = o && JSON.parse(await o.text()); } catch (e) { meta = null; }
  if (!meta || !klyuchatE(meta, vhod.get("k"))) return ne(404, "Тази страница вече я няма.");
  const nazad = (z) => new Response(null, { status: 303, headers: { Location: "/demo/" + token + "?k=" + meta.klyuch + "&zapis=" + z + "#nastroyki", "Cache-Control": "no-store" } });
  const no = meta.porachka, sega = new Date().toISOString();
  try {
    if ((await broyach(env.DB, "nastroyki:" + no, sega.slice(0, 10))) > NA_DEN) return nazad("ne");
    const s = await sastoyanie(env, meta);
    if (!s) return nazad("ne");
    if (s.platena) return nazad("bez");   /* страницата сама казва, че е платена */
    const stara = poletaOt(s.b.poleta), { poleta, razliki } = prilozhiNastroyki(stara, vhod);
    if (!razliki.length) return nazad("bez");
    const json = JSON.stringify(poleta);
    if (json.length > 20000) return nazad("ne");   /* колоната реже там — счупен JSON е по-лош от отказ */

    /* Първо старото на сигурно. Не стане ли — нищо не се променя. */
    const pazi = JSON.stringify({ ...stara, _demo: { suno_v1: s.b.suno_v1, suno_v2: s.b.suno_v2, zaglavie: s.b.zaglavie } });
    if (!(await vIstoriya(env.DB, no, "nastroyki", { ...s.b, poleta: pazi }, sega))) return nazad("ne");
    const z = await env.DB.prepare(`UPDATE briefs SET created_at = ?, povod = ?, stilove = ?, ezik = ?, razkaz = ?, poleta = ?
       WHERE order_no = ? AND poleta = ? AND NOT EXISTS (SELECT 1 FROM sales WHERE sales.order_no = briefs.order_no)`)
      .bind(sega, poleta.povod || null, poleta.stilove || null, poleta.ezik || null, poleta.razkaz || null, json, no, s.b.poleta).run();
    if (!(z.meta && z.meta.changes > 0)) return nazad("ne");
    await env.DB.prepare("UPDATE demota SET suno_v1 = NULL, suno_v2 = NULL WHERE order_no = ?").bind(no).run();
    const izv = izvestiNastroyki(env, no, razliki).catch((e) => console.log("nastroyki: Telegram", no, String(e && e.message || e)));
    if (ctx && ctx.waitUntil) ctx.waitUntil(izv); else await izv;
    return nazad("ok");
  } catch (e) {
    console.log("nastroyki:", no, String(e && e.message || e));
    return nazad("ne");
  }
}
