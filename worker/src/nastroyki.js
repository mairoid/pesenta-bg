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

const KLYUCH_RE = /^[0-9a-f]{24}$/;
const NA_DEN = 10, TELO_MAX = 40000, RAZKAZ_MAX = 6000;

export const novKlyuch = () => [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, "0")).join("");

/* Същите стойности като data-value в poruchay.html: по тях автоматът избира стила. */
export const IZBORI = {
  povod: ["Коледа", "Рожден ден", "Имен ден", "Годишнина", "Юбилей", "Сватба", "Признание в любов", "Шега / Изненада", "Нова година",
    "Свети Валентин", "Бебе", "Ергенско", "Моминско", "Кръщене", "Пенсиониране", "Годеж", "Абитуриентски бал", "Пълнолетие",
    "Фирмено събитие", "Дипломиране", "Нов дом", "Друго"],
  nastroenie: ["Весело и енергично", "Трогателно", "Романтично", "Шеговито", "Епично", "Носталгично"],
  glas: ["Без значение", "Мъжки", "Женски", "Дует"],
  stilove: ["Поп", "Балада", "Рок", "Поп-фолк / Чалга", "Народна музика", "Рап / Хип-хоп", "Диско / Ретро", "Кючек", "Детска песен",
    "Естрада / Шансон", "EDM / Денс", "R&B / Соул", "Джаз / Суинг", "Кънтри", "Латино / Регетон", "Ориенталски", "Акустична китара",
    "Метъл", "Кино / Епично"],
  ezik: ["Български", "Английски", "Руски", "Украински", "Немски", "Френски", "Италиански", "Испански", "Гръцки", "Турски", "Сръбски",
    "Македонски", "Румънски", "Нидерландски"]
};
const POLETA = [["recipient", "За кого"], ["povod", "Повод"], ["nastroenie", "Настроение"], ["glas", "Глас"], ["stilove", "Стил"], ["ezik", "Език"], ["razkaz", "Разказ"]];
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
  for (const k of ["povod", "nastroenie", "glas", "ezik"]) if (IZBORI[k].includes(vhod.get(k))) novo[k] = vhod.get(k);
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
  if (razliki.length && p.claude_brief) p.claude_brief = smeniBrifa(String(p.claude_brief), novo, new Set(razliki.map((r) => r.k)), poleta);
  return { poleta: p, razliki };
}
function smeniBrifa(tekst, n, koi, star) {
  const l = tekst.split("\n");
  const smeni = (nachalo, v) => { const i = l.findIndex((x) => x.startsWith(nachalo)); if (i >= 0) l[i] = nachalo + v; };
  for (const k of Object.keys(RED)) if (koi.has(k)) smeni(RED[k], n[k]);
  if (koi.has("recipient")) smeni("- Получател: ", n.recipient + (star.relation ? " (" + star.relation + " на клиента)" : ""));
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

/* Парчето под плейъра. "" = без ключ, без бриф или паднала база: страницата остава както досега. */
export async function nastroykiBlok(env, token, meta, url) {
  if (!klyuchatE(meta, url.searchParams.get("k"))) return "";
  let s;
  try { s = await sastoyanie(env, meta); } catch (e) { return ""; }
  if (!s) return "";
  const n = nastroykiOt(poletaOt(s.b.poleta)), stari = n.stilove.split(", ");
  const z = url.searchParams.get("zapis");
  const saobsht = z === "ok" ? "Записахме промените." : z === "bez" ? "Нищо не е променено." : z === "ne" ? "Не успяхме да запишем. Опитай пак или ни пиши." : "";
  const smenen = s.b.izprateno_at && s.b.created_at > s.b.izprateno_at;
  const opcii = (k) => (IZBORI[k].includes(n[k]) ? "" : '<option value="">' + (n[k] ? esc(n[k]) : "Избери") + "</option>") +
    IZBORI[k].map((v) => '<option' + (v === n[k] ? " selected" : "") + ">" + esc(v) + "</option>").join("");
  const izbor = (k, ime) => '<label>' + ime + '<select name="' + k + '">' + opcii(k) + "</select></label>";
  return `<section class="ns" id="nastroyki"><h2>Твоите избори за песента</h2>
${saobsht ? '<p class="sb" role="status">' + saobsht + "</p>" : ""}
${smenen && !s.platena ? '<p class="t">Песента ще направим наново по тези настройки. Откъсът горе е още по старите.</p>' : ""}
<dl>${POLETA.map(([k, ime]) => "<dt>" + ime + "</dt><dd>" + (n[k] ? esc(n[k]) : "не е избрано") + "</dd>").join("")}</dl>
${s.platena ? '<p class="ms">Песента е платена. За промяна ни пиши на <a href="mailto:sales@pesenta.bg">sales@pesenta.bg</a>.</p>' : `<details><summary>Промени настройките</summary>
<p class="ms">Харесва ли ти припевът, не променяй нищо. При промяна правим песента наново и мелодията ще е друга.</p>
<form method="post" action="/demo/${token}/nastroyki"><input type="hidden" name="k" value="${esc(meta.klyuch)}">
<label>За кого<input name="recipient" maxlength="80" value="${esc(n.recipient)}"></label>
${izbor("povod", "Повод")}${izbor("nastroenie", "Настроение")}${izbor("glas", "Глас")}
<fieldset><legend>Стил</legend>${IZBORI.stilove.map((v) => '<label class="ch"><input type="checkbox" name="stilove" value="' + esc(v) + '"' + (stari.includes(v) ? " checked" : "") + "><span>" + esc(v) + "</span></label>").join("")}</fieldset>
${izbor("ezik", "Език")}
<label>Разказ<textarea name="razkaz" rows="7" maxlength="${RAZKAZ_MAX}">${esc(n.razkaz)}</textarea></label>
<button class="zp">Запиши промените</button></form></details>`}</section>`;
}

export const NASTROYKI_CSS = `.ns{border-top:1px solid #4A3F2A;margin:24px 0 0;padding:24px 0 0}
.ns h2{margin:0 0 14px;font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:normal}
.ns dl{display:grid;grid-template-columns:auto 1fr;gap:8px 18px;margin:0 0 18px;font-size:15px;line-height:1.5}
.ns dt{color:#8F8AB0}.ns dd{margin:0;color:#F4F2FF;white-space:pre-wrap;overflow-wrap:anywhere}
.ns summary,.zp{display:block;width:100%;text-align:center;background:none;border:1px solid #E8C27A;border-radius:14px;color:#E8C27A;font-family:inherit;font-size:16px;font-weight:600;line-height:1.3;padding:15px 20px;cursor:pointer;list-style:none}
.ns summary::-webkit-details-marker{display:none}
.ns summary:focus-visible,.zp:focus-visible,.ns :is(input,select,textarea):focus-visible{outline:2px solid #E8C27A;outline-offset:3px}
.ns details[open] summary{margin:0 0 16px}
.ns form{display:grid;gap:16px;margin:16px 0 0}
.ns form label,.ns legend{font-size:14px;color:#C9C5E2}
.ns :is(input:not([type=checkbox]),select,textarea){display:block;width:100%;margin:6px 0 0;padding:12px;font-family:inherit;font-size:16px;line-height:1.5;color:#F4F2FF;background:#1A1830;border:1px solid #6E6A90;border-radius:10px}
.ns fieldset{border:0;margin:0;padding:0;min-width:0}.ns legend{padding:0;margin:0 0 8px}
.ns .ch{display:inline-block;margin:0 6px 8px 0;position:relative}
.ns .ch input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}
.ns .ch span{display:block;padding:11px 14px;border:1px solid #6E6A90;border-radius:999px;color:#C9C5E2}
.ns .ch input:checked+span{background:#E8C27A;border-color:#E8C27A;color:#12101F;font-weight:600}
.ns .ch input:focus-visible+span{outline:2px solid #E8C27A;outline-offset:3px}
.zp{background:#E8C27A;color:#12101F}
.ns .ms a{color:#C9C5E2}.sb{margin:0 0 14px;padding:12px 14px;border:1px solid #E8C27A;border-radius:10px;font-size:15px;color:#F4F2FF}`;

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
