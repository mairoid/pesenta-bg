/* povod-proba.js — поводът от връзката стига до формата (21.09.2026).
   node tools/povod-proba.js [база] [папка за снимки]   (по подразбиране http://localhost:4173)

   Какво пази:
   1) статично: всяко ?povod= и ?za= в сайта има ключ в order.js и чип/опция в poruchka.html;
   2) чернова с „Рожден ден“ + идване с ?povod=bebeski → избран е „Бебе“, той е първи,
      останалите са свити зад „Друг повод“ (преди черновата печелеше);
   3) „Друг повод“ показва всички; смяна на повода работи; махнат избор разгъва списъка;
   4) сезонните (?povod=koleda) и страниците за човек (?za=baba → „Баба / Дядо“);
   5) без параметър: черновата се връща, нищо не е свито;
   6) началната: „Поръчай с текст“ отваря формата с разказа ПЪРВИ, фокусът е в него,
      полето е точно под шапката, поводът/стилът/езикът са под него;
   7) конзолата чиста. Код 1 при FAIL. */
const { spawn } = require("child_process");
const http = require("http"), fs = require("fs"), path = require("path");
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9347, BASE = (process.argv[2] || "http://localhost:4173").replace(/\/$/, "");
const KOREN = path.join(__dirname, "..");
const WS = globalThis.WebSocket;
const R = []; const ok = (n, c, e) => R.push((c ? "OK   " : "FAIL ") + n + (e !== undefined ? "  [" + e + "]" : ""));
const getJSON = url => new Promise((res, rej) => http.get(url, r => { let b = ""; r.on("data", d => b += d); r.on("end", () => { try { res(JSON.parse(b)); } catch (e) { rej(e); } }); }).on("error", rej));
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  /* 1) статично — от файловете в хранилището */
  const orderJs = fs.readFileSync(path.join(KOREN, "assets/js/order.js"), "utf8");
  const poruchka = fs.readFileSync(path.join(KOREN, "poruchka.html"), "utf8");
  const karta = ime => { const m = orderJs.match(new RegExp("var " + ime + " = \\{([\\s\\S]*?)\\n  \\};")); const o = {}; if (m) m[1].replace(/"([^"]+)":\s*"([^"]+)"/g, (_, k, v) => { o[k] = v; }); return o; };
  const POVOD = karta("POVOD_MAP"), ZA = karta("ZA_MAP");
  const stranici = fs.readdirSync(KOREN).filter(n => n.endsWith(".html")).map(n => n).concat(fs.readdirSync(path.join(KOREN, "novini")).filter(n => n.endsWith(".html")).map(n => "novini/" + n));
  const lipsi = [];
  stranici.forEach(f => {
    const s = fs.readFileSync(path.join(KOREN, f), "utf8");
    (s.match(/poruchka\.html\?[^"#]*/g) || []).forEach(u => {
      const p = new URLSearchParams(u.split("?")[1].replace(/&amp;/g, "&"));
      const pv = p.get("povod"), za = p.get("za");
      /* 20.12.2026: mama/uchitel/kumove/lovec вече не са чипове за повод — order.js (POVOD_KAM_ZA)
         ги превръща в избор на човека, затова за тях се търси опция в „Какъв ти е този човек?“. */
      const kamZa = { mama: "Майка / Баща", uchitel: "Учител", kumove: "Кумове", lovec: "Ловец" }[pv];
      if (pv && kamZa) { if (poruchka.indexOf("<option>" + kamZa + "</option>") < 0) lipsi.push(f + " → povod=" + pv + " (няма опция " + kamZa + ")"); }
      else if (pv && (!POVOD[pv] || poruchka.indexOf('data-value="' + POVOD[pv] + '"') < 0)) lipsi.push(f + " → povod=" + pv);
      if (za && (!ZA[za] || poruchka.indexOf("<option>" + ZA[za] + "</option>") < 0)) lipsi.push(f + " → za=" + za);
    });
  });
  ok("статично: " + Object.keys(POVOD).length + " повода и " + Object.keys(ZA).length + " души в картите; всяко ?povod=/?za= в сайта има чип/опция", lipsi.length === 0, lipsi.slice(0, 5).join(" | "));
  /* От 13–14.10.2026 бутоните водят към БЪРЗАТА форма на началната (./?povod=<чип>#order), не
     към poruchka.html. Страниците за повод трябва да носят повод, който бързата форма има като чип.
     Страниците за човек (podarak-za-*) — бързата форма няма поле „за кого“, затова е достатъчно
     основният бутон да отваря формата (#order); ако носят повод, и той трябва да е истински чип. */
  const idx0 = fs.readFileSync(path.join(KOREN, "index.html"), "utf8");
  const barziChipove = (idx0.slice(idx0.indexOf('id="text-occasion-chips"'), idx0.indexOf('id="text-event-date"')).match(/data-value="([^"]+)"/g) || []).map(x => x.slice(12, -1));
  /* 20.12.2026: „За мама“, „За учител“, „За кумовете“ и „За ловец“ вече не са поводи в бързата
     форма и в poruchay.html — казват за кого е песента. Страниците им още носят ?povod=…,
     order.js го превръща в избор на човека (POVOD_KAM_ZA). Картите на началната остават. */
  const ZA_KOGO = ["За мама", "За учител", "За кумовете", "За ловец"];
  const loshi = [];
  /* podarak-za-chovek-koyto-ima-vsichko.html е страницата с безплатния списък: единствената ѝ
     цел е имейлът, затова нарочно няма бутон „Поръчай“ — не е страница за повод. */
  const NE_SA_POVODI = ["podarak-za-chovek-koyto-ima-vsichko.html"];
  fs.readdirSync(KOREN).filter(n => /^podarak-(pesen-za|za)-.*\.html$/.test(n) && NE_SA_POVODI.indexOf(n) < 0).forEach(n => {
    const s = fs.readFileSync(path.join(KOREN, n), "utf8");
    const hrefs = (s.match(/class="btn btn-primary[^"]*" href="([^"]+)"/g) || []).map(x => x.replace(/.*href="/, "").slice(0, -1).replace(/&amp;/g, "&"));
    const kamFormata = hrefs.filter(h => /^\.\/(\?[^#]*)?#order$/.test(h));
    const povodi = kamFormata.map(h => new URLSearchParams(h.split("#")[0].slice(2)).get("povod")).filter(Boolean);
    if (!kamFormata.length) loshi.push(n + " → няма бутон към #order");
    else if (/^podarak-pesen-za-/.test(n) && !povodi.length) loshi.push(n + " → без повод");
    povodi.forEach(v => { if (ZA_KOGO.indexOf(v) < 0 && barziChipove.indexOf(v) < 0) loshi.push(n + " → povod=" + v + " няма чип"); });
  });
  ok("всяка страница за повод праща повод (истински чип в бързата форма), а тази за човек — поне към #order", loshi.length === 0 && barziChipove.length > 0, loshi.slice(0, 6).join(" | "));
  /* един списък на три места: картите на началната са източникът */
  const index = fs.readFileSync(path.join(KOREN, "index.html"), "utf8");
  const sek = index.slice(index.indexOf('id="povodi"'), index.indexOf("</section>", index.indexOf('id="povodi"')));
  const karti = (sek.match(/<h3[^>]*>[^<]+/g) || []).map(x => x.replace(/<h3[^>]*>/, "").trim()).filter(v => ZA_KOGO.indexOf(v) < 0);
  const chipove = (html, otId, doId) => { const a = html.indexOf('id="' + otId + '"'), b = html.indexOf(doId, a); return (html.slice(a, b).match(/class="chip" data-value="([^"]+)"/g) || []).map(x => x.replace(/.*data-value="/, "").slice(0, -1)); };
  const barza = chipove(index, "text-occasion-chips", 'id="text-event-date"');
  const BEZ_KARTA = ["Признание в любов", "За приятел", "Коледа", "Нова година", "Свети Валентин", "Друго"];
  const palna = chipove(poruchka, "occasion-chips", 'id="occasion-oshte"').filter(v => BEZ_KARTA.indexOf(v) < 0 && ZA_KOGO.indexOf(v) < 0);
  ok("поводите съвпадат: " + karti.length + " карти = " + barza.length + " чипа в бързата форма = " + palna.length + " в пълната (без 6-те без карта), в същия ред", karti.length > 0 && karti.join("|") === barza.join("|") && karti.join("|") === palna.join("|"), barza.length + "/" + palna.length);

  const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--remote-debugging-port=" + PORT, "--user-data-dir=" + path.join(__dirname, "cp-povod"), "--window-size=1366,900", "about:blank"], { stdio: "ignore" });
  let targets = null; for (let i = 0; i < 50 && !targets; i++) { await sleep(200); try { targets = await getJSON("http://localhost:" + PORT + "/json/list"); } catch (e) {} }
  const page = targets.find(t => t.type === "page"); const ws = new WS(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map(); const waiters = []; const konzola = [];
  ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); return; } if (!m.method) return;
    if (m.method === "Runtime.exceptionThrown") konzola.push("exception: " + (m.params.exceptionDetails.exception && m.params.exceptionDetails.exception.description || m.params.exceptionDetails.text).slice(0, 160));
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") konzola.push("console.error: " + m.params.args.map(a => a.value || a.description).join(" ").slice(0, 160));
    for (let i = waiters.length - 1; i >= 0; i--) if (waiters[i].method === m.method) { waiters[i].res(m.params); waiters.splice(i, 1); } };
  const send = (method, params) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
  const waitFor = method => new Promise(res => waiters.push({ method, res }));
  const evalJS = async expr => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error("eval: " + JSON.stringify(r.exceptionDetails).slice(0, 300)); return r.result.value; };
  await send("Page.enable"); await send("Runtime.enable");
  await send("Network.enable"); await send("Network.setBlockedURLs", { urls: ["*/sabitie*"] }); /* не пълни истинските броеве */ await send("Network.setCacheDisabled", { cacheDisabled: true });
  await send("Emulation.setDeviceMetricsOverride", { width: 375, height: 812, deviceScaleFactor: 2, mobile: true });
  await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  const OUT = process.argv[3] || null;
  const snimka = async ime => { if (!OUT) return; const r = await send("Page.captureScreenshot", { format: "png" }); fs.writeFileSync(path.join(OUT, ime + ".png"), Buffer.from(r.data, "base64")); };
  const idi = async url => { const l = waitFor("Page.loadEventFired"); await send("Page.navigate", { url }); await l; await sleep(500); };
  const SAST = `(function(){var g=document.getElementById("occasion-chips"),ch=[].slice.call(g.querySelectorAll(".chip")),b=document.getElementById("occasion-oshte");
    return {izbrani:ch.filter(function(c){return c.classList.contains("selected");}).map(function(c){return c.getAttribute("data-value");}),
      parvi:ch[0].getAttribute("data-value"),vidimi:ch.filter(function(c){return c.offsetParent!==null;}).length,vsichki:ch.length,
      svito:g.classList.contains("svito"),buton:!!b&&!b.hidden&&b.offsetParent!==null,relation:document.getElementById("relation").value};})()`;

  try {
    /* 2) чернова с „Рожден ден“, после идване от страницата за бебе */
    await idi(BASE + "/poruchka.html");
    await evalJS(`localStorage.setItem("pesenta_draft", JSON.stringify({fields:{relation:"Колега"},chips:{"occasion-chips":["Рожден ден"]}}))`);
    await idi(BASE + "/poruchka.html?povod=bebeski");
    let s = await evalJS(SAST);
    await snimka("povod-bebeski");
    ok("чернова „Рожден ден“ + ?povod=bebeski → избран е само „Бебе“", s.izbrani.join(",") === "Бебе", s.izbrani.join(","));
    ok("избраният чип е първи, вижда се само той, „Друг повод“ е на екрана", s.parvi === "Бебе" && s.vidimi === 1 && s.buton && s.svito, "първи=" + s.parvi + " видими=" + s.vidimi + " бутон=" + s.buton);
    ok("човекът от черновата остава („Колега“)", s.relation === "Колега", s.relation);

    /* 3) „Друг повод“ и смяна */
    await evalJS(`document.getElementById("occasion-oshte").click()`); await sleep(100);
    s = await evalJS(SAST);
    ok("„Друг повод“ показва всички " + s.vsichki + " чипа, „Бебе“ остава първи и избран", s.vidimi === s.vsichki && !s.buton && s.parvi === "Бебе" && s.izbrani.join(",") === "Бебе", "видими=" + s.vidimi);
    await evalJS(`document.querySelector('#occasion-chips .chip[data-value="Сватба"]').click()`); await sleep(100);
    s = await evalJS(SAST);
    ok("смяна на повода: избрана е само „Сватба“", s.izbrani.join(",") === "Сватба", s.izbrani.join(","));
    await idi(BASE + "/poruchka.html?povod=godej");
    await evalJS(`document.querySelector('#occasion-chips .chip.selected').click()`); await sleep(100);
    s = await evalJS(SAST);
    ok("махнат избор в свития списък → списъкът се разгъва сам", s.izbrani.length === 0 && s.vidimi === s.vsichki && !s.svito, "видими=" + s.vidimi);

    /* 4) сезонните и страниците за човек */
    await idi(BASE + "/poruchka.html?povod=koleda");
    s = await evalJS(SAST);
    ok("?povod=koleda → „Коледа“, първи и сам", s.izbrani.join(",") === "Коледа" && s.parvi === "Коледа" && s.vidimi === 1, s.izbrani.join(","));
    await idi(BASE + "/poruchka.html?za=baba");
    s = await evalJS(SAST);
    ok("?za=baba → „Баба / Дядо“ (печели пред „Колега“ от черновата); поводите не са свити", s.relation === "Баба / Дядо" && !s.svito && !s.buton && s.vidimi === s.vsichki, s.relation + " видими=" + s.vidimi);

    /* 5) без параметър */
    await idi(BASE + "/poruchka.html");
    s = await evalJS(SAST);
    ok("без параметър: черновата се връща („Коледа“, „Баба / Дядо“), нищо не е свито", s.izbrani.join(",") === "Коледа" && s.relation === "Баба / Дядо" && !s.svito && s.vidimi === s.vsichki, s.izbrani.join(",") + " / " + s.relation);
    await evalJS(`localStorage.removeItem("pesenta_draft")`);

    /* 5а) срокът (21.09.2026): до 24 часа за всички, без платен експрес; при близка дата —
       имейл и телефон. Стара връзка с ?express=1 просто отваря формата. */
    await idi(BASE + "/poruchka.html?express=1");
    const sr = await evalJS(`(function(){var d=document.getElementById("event-date"),r=document.getElementById("dostavka-red");
      function iso(n){var t=new Date(Date.now()+n*86400000);return t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0");}
      var bez=r.textContent; d.value=iso(5); d.dispatchEvent(new Event("change")); var daleche=r.textContent;
      d.value=iso(0); d.dispatchEvent(new Event("change")); var dnes=r.innerHTML, blizo=r.classList.contains("blizo");
      d.value=""; d.dispatchEvent(new Event("change"));
      return {express:!!document.getElementById("express"),bez:bez,daleche:daleche,dnes:dnes,blizo:blizo,stranica:document.body.textContent};})()`);
    ok("пълната форма: няма отметка за експрес, няма „експрес“ и „48 часа“ в страницата", !sr.express && !/експрес|48 часа/i.test(sr.stranica));
    ok("без дата: „Готова до …“; събитие след 5 дни → „4 дни преди събитието“ (24 часа)", /^Готова до /.test(sr.bez) && /4 дни преди събитието/.test(sr.daleche), sr.daleche.slice(0, 90));
    ok("събитие днес → кехлибарен ред с имейл и телефон, „още същия ден“", sr.blizo && /mailto:sales@pesenta\.bg/.test(sr.dnes) && /tel:\+359899456326/.test(sr.dnes) && /същия ден/.test(sr.dnes));
    await evalJS(`localStorage.removeItem("pesenta_draft")`);
    await idi(BASE + "/plati.html?order=PSN-PROBA-0000&plan=pesen&express=1");
    const pl = await evalJS(`(function(){var b=document.getElementById("pay-summary"),a=document.getElementById("pay-btn");return {t:b?b.textContent:"",h:a?a.getAttribute("href"):"",stranica:document.body.textContent};})()`);
    ok("плащането: стара връзка с express=1 показва 19,90 € и води към единствения Stripe линк", /19,90/.test(pl.t) && !/29,80|Експрес/i.test(pl.t) && /buy\.stripe\.com\/8x25kEf5e92r9h81Rh9IQ00/.test(pl.h) && !/48 часа/.test(pl.stranica), pl.t.replace(/\s+/g, " ").slice(0, 90));

    /* 6) началната: разказът е първи */
    await idi(BASE + "/index.html");
    await evalJS(`document.getElementById("fast-text").click()`); await sleep(1500);
    /* от 14.10.2026 поводът, датата, стилът и снимките са в „Добави детайли“ — свито по подразбиране */
    ok("„Добави детайли“ е свито, когато няма ?povod= и ?stil=", await evalJS(`document.getElementById("text-detaili").open === false`));
    await evalJS(`document.getElementById("text-detaili").open = true`); await sleep(300);
    const n = await evalJS(`(function(){var tf=document.getElementById("text-fields"),p=tf.querySelector(".field"),st=document.getElementById("text-story"),h=document.querySelector(".site-header").getBoundingClientRect(),
      pr=st.closest(".field").getBoundingClientRect(),oc=document.getElementById("text-occasion-chips").getBoundingClientRect(),sty=document.getElementById("text-style-chips").getBoundingClientRect(),lang=document.getElementById("text-language").getBoundingClientRect();
      return {parvoRazkaz:!!p.querySelector("#text-story"),fokus:document.activeElement&&document.activeElement.id,shapka:Math.round(h.bottom),poleTop:Math.round(pr.top),poleBottom:Math.round(pr.bottom),povodTop:Math.round(oc.top),stilTop:Math.round(sty.top),ezikTop:Math.round(lang.top),vis:window.innerHeight,sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth};})()`);
    await snimka("nachalna-forma");
    ok("началната: първото поле във формата е разказът, фокусът е в него", n.parvoRazkaz && n.fokus === "text-story", "фокус=" + n.fokus);
    ok("разказът е под шапката и на екрана", n.poleTop >= n.shapka && n.poleTop < n.vis / 2, "шапка=" + n.shapka + " поле=" + n.poleTop + "–" + n.poleBottom + " екран=" + n.vis);
    ok("поводът, стилът и езикът са ПОД разказа, по този ред", n.povodTop > n.poleBottom - 1 && n.stilTop > n.povodTop && n.ezikTop > n.stilTop, "повод=" + n.povodTop + " стил=" + n.stilTop + " език=" + n.ezikTop);
    ok("началната на 375 px без препълване", n.sw <= n.cw, n.sw + "/" + n.cw);
    /* поводите са в две групи (8 видими + „Покажи още поводи“) — изборът е един през двете */
    const dve = await evalJS(`(function(){var d=document.querySelector("#text-occasion-chips-more").closest("details");d.open=true;
      var vid=[].slice.call(document.querySelectorAll("#text-occasion-chips .chip")).filter(function(c){return c.offsetParent!==null;}).length;
      document.querySelector('#text-occasion-chips-more .chip[data-value="Годеж"]').click();
      document.querySelector('#text-occasion-chips .chip[data-value="Сватба"]').click();
      var izb=[].slice.call(document.querySelectorAll("#text-occasion-chips .chip.selected, #text-occasion-chips-more .chip.selected")).map(function(c){return c.getAttribute("data-value");});
      document.querySelector('#text-occasion-chips-more .chip[data-value="Нов дом"]').click();
      var izb2=[].slice.call(document.querySelectorAll("#text-occasion-chips .chip.selected, #text-occasion-chips-more .chip.selected")).map(function(c){return c.getAttribute("data-value");});
      return {vid:vid,izb:izb.join(","),izb2:izb2.join(","),sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth};})()`);
    await snimka("nachalna-povodi");
    ok("бързата форма: 8 повода се виждат, изборът е един през двете групи", dve.vid === 8 && dve.izb === "Сватба" && dve.izb2 === "Нов дом", "видими=" + dve.vid + " → " + dve.izb + " → " + dve.izb2);
    ok("с отворени „още поводи“ пак няма препълване", dve.sw <= dve.cw, dve.sw + "/" + dve.cw);
    const bs = await evalJS(`(function(){var d=document.getElementById("text-event-date"),r=document.getElementById("text-dostavka-red");
      var t=new Date(),iso=t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0");
      d.value=iso; d.dispatchEvent(new Event("change")); var dnes=r.innerHTML; d.value=""; d.dispatchEvent(new Event("change"));
      return {dnes:dnes,bez:r.textContent,stranica:document.body.textContent};})()`);
    ok("бързата форма: събитие днес → имейл и телефон; началната без „експрес“ и „48 часа“", /mailto:sales@pesenta\.bg/.test(bs.dnes) && /tel:\+359899456326/.test(bs.dnes) && /^Готова до /.test(bs.bez) && !/експрес|48 часа/i.test(bs.stranica));

    ok("конзолата чиста", konzola.length === 0, konzola.join(" | "));
  } catch (e) { ok("пробата стигна до края", false, e.message.slice(0, 200)); }
  try { await send("Browser.close"); } catch (e) {} try { chrome.kill(); } catch (e) {}
  R.forEach(r => console.log("  " + r));
  const f = R.filter(r => r.indexOf("FAIL") === 0).length;
  console.log(f ? "  " + f + " FAIL" : "  всичко минава"); process.exit(f ? 1 : 0);
})();
