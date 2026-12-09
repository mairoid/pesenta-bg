// Подредбата на кадрите по песента (10.12.2026). Чиста логика, без файлове и мрежа:
// от текста на песента, времената на думите (Whisper), тактовете и списъка с картини
// прави timeline.json, който двигателят в D:\Tools\OpenMontage\projects\pesenta-video рисува.
// Образецът е ръчната подредба на първото видео по поръчка (09.12.2026).
// Проба: node tools/video-proba.mjs

const IVORY = [244, 236, 222], GOLD = [238, 216, 172];
const SERIF_I = "palai.ttf", LIGHT = "segoeuil.ttf";
export const MIN_KADAR = 3.2;      // по-къс кадър не се прави
const MAX_KADAR = 14;              // по-дълъг се разделя

const norm = (s) => String(s || "").toLowerCase().replace(/ѝ/g, "и").replace(/[^a-zа-я0-9]+/g, "");
const dumiOt = (s) => String(s || "").split(/\s+/).map(norm).filter(Boolean);

/* Строфите са разделени с празен ред. Самотен първи ред без препинателен знак е заглавието. */
export function strofi(tekst, zaglavie) {
  const blokove = String(tekst || "").replace(/\r/g, "").split(/\n\s*\n/)
    .map((b) => b.split("\n").map((l) => l.trim()).filter((l) => l && !/^\[.*\]$/.test(l)))
    .filter((b) => b.length);
  if (blokove.length > 1 && blokove[0].length === 1 && norm(blokove[0][0]) === norm(zaglavie)) blokove.shift();
  return blokove.map((redove) => ({ redove, dumi: redove.flatMap(dumiOt) }));
}

function slichni(a, b) {
  const A = new Set(a), B = new Set(b);
  if (!A.size || !B.size) return 0;
  let obshti = 0;
  for (const x of A) if (B.has(x)) obshti++;
  return obshti / Math.min(A.size, B.size);
}

/* pripev: строфа, която се повтаря; uvod/final: къса строфа в началото/края;
   most: неповторена строфа след втория припев; другото е куплет. */
export function vidove(s) {
  const pripev = s.map((x, i) => x.redove.length > 1 &&
    s.some((y, j) => j !== i && y.redove.length > 1 && slichni(x.dumi, y.dumi) > 0.75));
  let broyPripevi = 0;
  return s.map((x, i) => {
    if (pripev[i]) { broyPripevi++; return "pripev"; }
    if (i === 0 && x.dumi.length <= 5) return "uvod";
    if (i === s.length - 1 && i > 1 && (broyPripevi > 0 || x.redove.length <= 2)) return "final";
    return broyPripevi >= 2 ? "most" : "kuplet";
  });
}

/* Най-дългата обща поредица между думите на текста и на Whisper → време за всяка
   разпозната дума от текста. Whisper пропуска и бърка; стигат му котвите. */
export function podravni(tekstDumi, chuti) {
  const a = tekstDumi, b = chuti.map((c) => norm(c.t));
  const n = a.length, m = b.length;
  const L = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  const rav = (x, y) => x === y || (x.length > 4 && y.length > 4 && x.slice(0, 4) === y.slice(0, 4));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      L[i][j] = b[j] && rav(a[i], b[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const vreme = new Array(n).fill(null);
  for (let i = 0, j = 0; i < n && j < m;) {
    if (b[j] && rav(a[i], b[j]) && L[i][j] === L[i + 1][j + 1] + 1) {
      const c = chuti[j];
      // В началото на ред Whisper дава грешен старт (много преди думата) — тогава вярваме на края.
      vreme[i] = c.do - c.ot > 2 ? c.do - 0.8 : c.ot;
      i++; j++;
    } else if (L[i + 1][j] >= L[i][j + 1]) i++;
    else j++;
  }
  return vreme;
}

/* Попълва липсващите времена равномерно между котвите. */
function zapalni(vreme, dur) {
  const n = vreme.length;
  const kotvi = [[-1, Math.min(dur * 0.07, 12)]];
  let posl = 0;
  vreme.forEach((t, i) => { if (t !== null && t >= posl && t <= dur) { kotvi.push([i, t]); posl = t; } });
  kotvi.push([n, Math.max(posl, dur * 0.93)]);
  const out = new Array(n);
  for (let k = 0; k + 1 < kotvi.length; k++) {
    const [i0, t0] = kotvi[k], [i1, t1] = kotvi[k + 1];
    for (let i = Math.max(i0, 0); i < Math.min(i1, n); i++)
      out[i] = i === i0 ? t0 : t0 + (t1 - t0) * (i - i0) / (i1 - i0);
  }
  return out;
}

/* Частите на песента: [{vid, t0, t1}], без дупки от 0 до края. */
export function chasti(tekst, zaglavie, chuti, dur) {
  const s = strofi(tekst, zaglavie);
  if (!s.length) throw new Error("текстът е празен");
  const vid = vidove(s);
  const vsichki = s.flatMap((x) => x.dumi);
  const surovi = podravni(vsichki, chuti || []);
  const poznati = surovi.filter((t) => t !== null).length;
  const vreme = zapalni(surovi, dur);
  const nachala = [];
  let k = 0;
  for (const x of s) { nachala.push(vreme[k] ?? dur * 0.9); k += x.dumi.length; }

  let c = [];
  s.forEach((x, i) => {
    if (vid[i] === "uvod") return;                       // влиза в увода
    c.push({ vid: vid[i], t0: nachala[i] });
  });
  // Увод от 0 до първата строфа: поне 7 s за заглавието, най-много 30.
  const uvodDo = Math.min(Math.max(c.length ? c[0].t0 - 0.3 : 12, 7), Math.min(30, dur * 0.2));
  // Финал: последните секунди, за пожеланието. Изговореният край, ако го има, е негово начало.
  const finalDalzhina = Math.min(Math.max(dur * 0.09, 12), 22);
  let finalOt = dur - finalDalzhina;
  const izgovoren = c.length && c[c.length - 1].vid === "final" ? c.pop() : null;
  if (izgovoren && izgovoren.t0 > dur * 0.65) finalOt = Math.min(izgovoren.t0 - 0.3, dur - 10);
  c = c.filter((x) => x.t0 < finalOt - MIN_KADAR);
  const out = [{ vid: "uvod", t0: 0 }];
  for (const x of c) {
    const t0 = Math.max(x.t0 - 0.3, out.length === 1 ? uvodDo : out[out.length - 1].t0 + MIN_KADAR);
    if (t0 < finalOt - MIN_KADAR) out.push({ vid: x.vid, t0 });
  }
  if (out.length === 1) out.push({ vid: "kuplet", t0: uvodDo });
  out.push({ vid: "final", t0: finalOt });
  out.forEach((x, i) => { x.t1 = i + 1 < out.length ? out[i + 1].t0 : dur; });
  return { chasti: out, strofi: s, vreme, poznati, obshto: vsichki.length };
}

/* Кога се пее даден ред: търсим думите му поред в текста; при повторение — първото
   след `sled`. Връща секунда или null. */
export function vremeNaRed(red, strofiList, vreme, sled = 0) {
  const t = dumiOt(red), vs = strofiList.flatMap((x) => x.dumi);
  if (!t.length) return null;
  let parvo = null;
  for (let i = 0; i + t.length <= vs.length; i++) {
    if (t.every((d, j) => vs[i + j] === d)) {
      if (parvo === null) parvo = vreme[i];
      if (vreme[i] >= sled) return vreme[i];
    }
  }
  return parvo;
}

/* ---------------- кадрите ---------------- */

/* snimki: [{n, w, h}] на клиента; sceni: [n] рисуваните по реда на песента, последната е
   за финала (празно небе за надписа); kolazh: n или null. */
export function podredi({ spec, chuti, ritam, snimki = [], sceni = [], kolazh = null }) {
  const dur = ritam.duration;
  const beats = ritam.beats && ritam.beats.length ? ritam.beats : null;
  const S = (t) => beats ? beats.reduce((a, b) => Math.abs(b - t) < Math.abs(a - t) ? b : a) : t;
  if (!snimki.length && !sceni.length) throw new Error("няма нито снимки, нито рисувани сцени");
  const c = chasti(spec.tekst, spec.zaglavie, chuti, dur);
  const ch = c.chasti.map((x) => ({ ...x }));
  for (let i = 1; i < ch.length; i++) {
    const t = S(ch[i].t0);
    if (t - ch[i - 1].t0 >= MIN_KADAR && Math.abs(t - ch[i].t0) < 2) ch[i].t0 = t;
    ch[i - 1].t1 = ch[i].t0;
  }

  const fokus = (n) => (spec.fokus && spec.fokus[n]) || null;
  const portret = (p) => p.h > p.w * 1.1;
  const finalScena = sceni.length > 1 ? sceni[sceni.length - 1] : null;
  const zaKuplet = finalScena === null ? sceni.slice() : sceni.slice(0, -1);
  const seg = [], txt = [];

  let zoomNavatre = true;
  const kadar = (t0, t1, n, extra = {}) => {
    const z = zoomNavatre ? [1.0, 1.08] : [1.09, 1.0];
    zoomNavatre = !zoomNavatre;
    const f = fokus(n);
    seg.push({ kind: "photo", t0, t1, n, xf: 1.6, tr: "dream", z, pan: [0, 0], focus: f || [0.5, 0.45], crop: null, ...extra });
  };
  const mnogo = (t0, t1, ns, extra = {}) => seg.push({ kind: "multi", t0, t1, ns, xf: 1.6, tr: "dream", ...extra });
  const rezove = (t0, t1, k) => {
    const r = [t0];
    for (let i = 1; i < k; i++) {
      const raven = t0 + (t1 - t0) * i / k, s = S(raven);
      r.push(s - r[i - 1] >= MIN_KADAR * 0.8 && t1 - s >= MIN_KADAR * 0.8 && Math.abs(s - raven) < 1.5 ? s : raven);
    }
    r.push(t1);
    return r;
  };

  /* Снимките на клиента се въртят: най-напред неизползваните. */
  let sledvashta = 0;
  const vzemi = () => snimki[sledvashta++ % snimki.length];
  let sledvashtaScena = 0;
  const scena = () => {
    const l = zaKuplet.length ? zaKuplet : sceni;
    return l[sledvashtaScena++ % l.length];
  };

  const pripevi = ch.filter((x) => x.vid === "pripev");
  const kupleti = ch.filter((x) => x.vid === "kuplet" || x.vid === "most");
  const vremeKupleti = kupleti.reduce((s, x) => s + x.t1 - x.t0, 0);
  const vremePripevi = pripevi.reduce((s, x) => s + x.t1 - x.t0, 0);

  /* Колко кадъра на част: рисуваните сцени се разпределят по куплетите според дължината. */
  const broyKadri = (x, obshtoVreme, obshtoBroy) => {
    const d = x.t1 - x.t0;
    const zhelani = Math.round(obshtoBroy * d / Math.max(obshtoVreme, 1));
    const min = Math.max(1, Math.ceil(d / MAX_KADAR)), max = Math.max(1, Math.floor(d / MIN_KADAR));
    return Math.min(Math.max(zhelani, min), max);
  };
  /* Снимки, които трябва да минат през припевите (всяка поне веднъж, ако има време). */
  const kletkiNaPripev = Math.max(1, Math.ceil(snimki.length / Math.max(pripevi.length, 1)));

  ch.forEach((x, i) => {
    const { t0, t1 } = x;
    if (x.vid === "uvod") {
      const p = snimki[0];
      if (p) kadar(t0, t1, p.n, { z: [1.14, 1.0], crop: portret(p) ? (fokus(p.n) || [0.5, 0.45])[1] : null, focus: [0.5, 0.5] });
      else kadar(t0, t1, sceni[0], { z: [1.12, 1.0] });
      return;
    }
    if (x.vid === "final") {
      const p = snimki.length ? snimki[snimki.length > 2 ? 2 : 0] : null;
      if (finalScena !== null && p && t1 - t0 >= 14) {
        const m = Math.max(t0 + (t1 - t0) * 0.52, t1 - 16);
        kadar(t0, m, finalScena, { xf: 2.4, z: [1.0, 1.07], focus: fokus(finalScena) || [0.5, 0.62] });
        kadar(m, t1, p.n, { xf: 2.4, z: [1.0, 1.08] });
      } else kadar(t0, t1, finalScena !== null ? finalScena : p ? p.n : sceni[0], { xf: 2.4, z: [1.0, 1.07] });
      return;
    }
    const perviKadar = (e) => (x.vid === "pripev" || x.vid === "most") && e === 0 ? { tr: "glow" } : {};

    if (x.vid === "pripev" && snimki.length) {
      // Само изправени → стават по две-три на кадър; има ли легнали, трябват повече кадри.
      const naKadar = snimki.every(portret) ? 2.5 : 1.2;
      const k = broyKadri(x, vremePripevi, pripevi.length * Math.max(2, Math.ceil(kletkiNaPripev / naKadar)));
      const r = rezove(t0, t1, k);
      let ostavat = kletkiNaPripev;
      for (let e = 0; e < k; e++) {
        const a = r[e], b = r[e + 1];
        const portreti = [];
        // Колко снимки да поеме този кадър, за да минат всичките.
        const nuzhni = Math.ceil(Math.max(ostavat, 0) / (k - e));
        if (nuzhni >= 2 || (e === 0 && snimki.filter(portret).length >= 3)) {
          const kolko = Math.min(3, Math.max(nuzhni, e === 0 ? 3 : 2));
          for (let j = 0; j < snimki.length && portreti.length < kolko; j++) {
            const p = snimki[(sledvashta + j) % snimki.length];
            if (!portret(p)) break;
            portreti.push(p);
          }
        }
        if (portreti.length >= 2) {
          sledvashta += portreti.length;
          ostavat -= portreti.length;
          mnogo(a, b, portreti.map((p) => p.n), perviKadar(e));
        } else if (snimki.length < 3 && e % 2 === 1) {
          // Малко снимки: редуваме с рисунка, или снимка до рисунката.
          const p = snimki[0];
          if (kolazh !== null && portret(p)) mnogo(a, b, [p.n, kolazh], perviKadar(e));
          else if (sceni.length) kadar(a, b, scena(), perviKadar(e));
          else kadar(a, b, vzemi().n, perviKadar(e));
        } else {
          ostavat -= 1;
          kadar(a, b, vzemi().n, perviKadar(e));
        }
      }
      return;
    }
    /* куплет, мост, или припев без снимки на клиента */
    if (!sceni.length) {
      const r = rezove(t0, t1, broyKadri(x, vremeKupleti, snimki.length));
      for (let e = 0; e + 1 < r.length; e++) kadar(r[e], r[e + 1], vzemi().n, perviKadar(e));
      return;
    }
    const k = broyKadri(x, vremeKupleti || t1 - t0, Math.max(zaKuplet.length, 1));
    const r = rezove(t0, t1, k);
    for (let e = 0; e < k; e++) kadar(r[e], r[e + 1], scena(), perviKadar(e));
  });

  /* ---- надписите ---- */
  const uvod = ch[0], final = ch[ch.length - 1];
  const ud = uvod.t1 - uvod.t0;
  const zaglavieOt = spec.uvod && ud >= 11 ? uvod.t0 + ud * 0.5 : uvod.t0 + 1.2;
  if (spec.uvod && ud >= 11) txt.push({ t0: 2.0, t1: zaglavieOt - 0.8, pos: 0.73, fade: 1.3, lines: [[spec.uvod, SERIF_I, 62, IVORY, 1.0, 5.0]] });
  txt.push({
    t0: zaglavieOt, t1: uvod.t1 - 0.4, pos: 0.72, fade: Math.min(1.6, (uvod.t1 - zaglavieOt) / 3),
    lines: [[spec.zaglavie, SERIF_I, 112, IVORY, 0.0, 8.0], ...(spec.podzaglavie ? [[spec.podzaglavie, LIGHT, 40, GOLD, 8.0, 16.0]] : [])]
  });
  const bez = [];
  let sled = uvod.t1;
  for (const red of spec.nadpisi || []) {
    const t = vremeNaRed(red, c.strofi, c.vreme, sled);
    const a = t === null ? null : Math.max(t + 0.2, uvod.t1 + 0.3);
    if (a === null || a > final.t0 - 4 || txt.some((o) => a < o.t1 && a + 5 > o.t0)) { bez.push(red); continue; }
    txt.push({ t0: a, t1: Math.min(a + 5.4, final.t0 - 0.4), pos: 0.9, fade: 0.9, lines: [[red, SERIF_I, 50, IVORY, 1.0, 4.0]] });
    sled = a + 5.4;
  }
  let pozhelanieOt = final.t0 + 1.4;
  const kraj = seg[seg.length - 1].t0;           // финалът е на два кадъра само понякога
  if (spec.finalenRed && kraj - final.t0 >= 5) {
    txt.push({ t0: final.t0 + 0.8, t1: kraj - 0.4, pos: 0.27, fade: 1.2, lines: [[spec.finalenRed, SERIF_I, 58, IVORY, 1.0, 4.0]] });
    pozhelanieOt = kraj + 1.4;
  }
  txt.push({
    t0: pozhelanieOt, t1: dur - 0.6, pos: 0.5, fade: 1.6,
    lines: [[spec.pozhelanie || spec.zaglavie, SERIF_I, 104, IVORY, 0.0, 6.0], ...(spec.podpis ? [[spec.podpis, LIGHT, 40, GOLD, 8.0, 14.0]] : [])]
  });

  const parviPripev = pripevi[0] ? ch.find((x) => x.vid === "pripev") : ch[1];
  const udari = [...ch.filter((x) => x.vid === "pripev" || x.vid === "most").map((x) => x.t0)];
  return {
    timeline: {
      seg, txt,
      colour_in: [uvod.t1 - 1.6, uvod.t1 + 2.2],
      bars: [0.3, 3.4, Math.max(parviPripev.t0 - 1.6, 4), Math.max(parviPripev.t0 + 1.6, 7)],
      leaks: ch.filter((x) => x.vid === "pripev").map((x) => [x.t0 + 0.4, 0.4]),
      bokeh: [[0, uvod.t1, 0.7], [final.t0, dur + 5, 0.5]],
      glows: udari,
      dims: [[1.4, uvod.t1, 0.38], [pozhelanieOt - 0.8, dur + 5, 0.6]]
    },
    chasti: ch.map((x) => ({ vid: x.vid, t0: +x.t0.toFixed(1), t1: +x.t1.toFixed(1) })),
    poznati: c.poznati, obshtoDumi: c.obshto,
    bezMyasto: bez,
    posterT: +(parviPripev.t0 + Math.min(6, (parviPripev.t1 - parviPripev.t0) / 2)).toFixed(1),
    neizpolzvani: snimki.filter((p) => !seg.some((s) => s.n === p.n || (s.ns || []).includes(p.n))).map((p) => p.n)
  };
}
