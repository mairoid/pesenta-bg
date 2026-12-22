/* Китайски, традиционно писмо (22.12.2026): какво пише сайтът на клиент от /zh/ (Тайван).
   Същите ключове като ezici/de.js. Чисти данни, без мрежа. Обръщението е на „您“.
   Китайският няма падежи: името влиза в изреченията, както е дадено.
   Касата в Stripe трябва да се отвори със zh-TW: „zh“ там е опростено писмо. */

/* „24.12.2026“ → „2026 年 12 月 24 日“; друг запис остава, какъвто е. */
const data = (d) => String(d).replace(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/, (_, den, mes, god) => god + " 年 " + Number(mes) + " 月 " + Number(den) + " 日");

import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["китайски", "中文", "國語", "繁體中文"],
  kasaTekst: "您購買的是 pesenta.bg 客製化歌曲（訂單上以保加利亞文顯示為「Песен по поръчка」）。歌曲會在 24 小時內寄到您的信箱，否則全額退款。可免費修改一次。",

  podatel: podatelMarka("zh"),
  podzaglavie: "您的專屬歌曲",
  pozdrav: "祝您順心", podpis: "pesenta.bg 敬上",
  zdravey: (ime) => ime ? ime + "，您好！" : "您好！",

  nap1Tema: "您的歌還在等您 🎶",
  nap1: (nomer, tel) => [
    "訂單 <strong>" + nomer + "</strong> 還沒有付款，所以我們還沒開始製作。",
    "付款時遇到問題了嗎？如果刷卡沒過、頁面打不開，或有哪裡不清楚，" +
      "直接回覆這封信、寫一句話就好，我們會處理。您也可以打電話給我們：" + tel + "。"
  ],
  nap1Data: (d) => "慶祝的日子是 " + data(d) + "。今天付款，歌就來得及送到。",
  nap2Tema: (nomer) => "要開始製作您的歌嗎？– " + nomer,
  nap2: (nomer) => "這是我們最後一次為訂單 <strong>" + nomer + "</strong> 寫信給您：故事已經收到，只差付款。",
  nap2Pomosht: (tel) => "如果付款時遇到狀況，請回覆這封信，或打電話給我們：" + tel + "。",
  nap2Kraj: "如果您改變主意了，不需要做任何事，我們不會再為這筆訂單寫信給您。",
  butonPlati: "付款並開始製作",
  garanciya: "付款後 24 小時內，歌就會送到您手上，否則全額退款。",

  dokTema: (doc) => "付款憑證 " + doc + " – " + MARKA.zh,
  dok1: (doc, nomer) => "我們已收到您的付款。這是訂單 <strong>" + nomer + "</strong> 的付款憑證 <strong>" + doc + "</strong>：",
  dokButon: "開啟付款憑證",
  dok2: "這是保加利亞的稅務憑證，所以內容是保加利亞文。",
  dok3: "歌曲和歌詞會在 24 小時內寄到這個信箱。",

  vrTema: (nomer, cyala) => (cyala ? "您的款項已全額退還" : "您的部分款項已退還") + " – 訂單 " + nomer + " – " + MARKA.zh,
  vr1: (nomer, cyala) => cyala
    ? "訂單 <strong>" + nomer + "</strong> 的款項已全額退還。"
    : "訂單 <strong>" + nomer + "</strong> 的部分款項已退還。",
  vr2: (suma, doc) => "退款金額：<strong>" + suma + "</strong><br>付款憑證：<strong>" + doc + "</strong>",
  vr3: "款項會退回您付款時使用的同一張卡片，銀行通常需要幾個工作天入帳。",
  vr4: "如果這是誤會，或您希望我們再試一次，直接回覆這封信就可以了。",

  demo: {
    tema: "來聽聽您這首歌的副歌 ♪",
    nadzaglavie: "專屬歌曲 · 搶先聽",
    zaglavie: (za) => za ? "送給" + za + "的歌，已經唱起來了" : "您的歌，已經唱起來了",
    uvod: "我們開始製作了。先來聽聽副歌：",
    uvodStr: "先來聽聽副歌：",
    pripev: "副歌",
    poveche: "我們知道得越多，歌就越動人：名字、往事、習慣、你們之間的玩笑。直接回覆這封信寫幾句，我們會寫進主歌裡。",
    cyala: "付款後 24 小時內，您會收到整首歌，主歌也會唱出您的故事。",
    samoPripev: "這裡只有副歌。",
    buton: "把整首歌唱完！",
    kod: "優惠碼已經在連結裡，不需要另外輸入。",
    prikachen: "副歌也附在這封信裡。如果您不再需要這首歌，不用做任何事。",
    lozung: "pesenta.bg · 有故事的歌",
    pusni: "播放副歌", spri: "停止", porachka: "訂單", nyama: "這個頁面已經不存在了。"
  },

  /* za — името или обръщението, както се пише: „媽媽“, „淑芬“, „我的先生志豪“.
     Без предлог и без 的 накрая: 送給…的 е в шаблона. */
  dostavka: {
    tema: (za, zag) => "送給" + za + "的歌完成了：〈" + zag + "〉",
    temaMn: (za) => "送給" + za + "的歌都完成了",
    gotova: (za, zag) => "送給" + za + "的歌完成了，歌名是 " + zag + "。",
    gotoviMn: (za) => "送給" + za + "的歌都完成了。",
    prikacheno: "MP3 附在這封信裡。這首歌也有專屬網頁，有圖片、歌詞和下載按鈕。",
    prikachenoMn: "MP3 檔案附在這封信裡。每首歌也都有專屬網頁，有圖片、歌詞和下載按鈕。",
    buton: "聽這首歌", butonMn: (zag) => "聽〈" + zag + "〉",
    savet1: "播放之前，給您一個小建議。", savet2: "找個只有你們兩個人的安靜時刻，事先什麼都不要解釋。",
    savet3: "把手機遞過去，只說一句：", savet4: "「你聽就好。」",
    korekciya: "如果有哪個字唱錯了，請回信告訴我們是哪個字、該怎麼念。可免費修改一次。",
    tp: "還有一個小小的請求：方便的話，請到 Trustpilot 寫一則評論。只要一分鐘，就能幫助更多人找到我們。",
    tpButon: "寫評論：", kav: ["〈", "〉"], alt: (zag) => "〈" + zag + "〉"
  },

  stranica: {
    lang: "zh-Hant", locale: "zh_TW", marka: MARKA.zh,
    za: (za) => "送給" + za, ot: (ot) => ot + " 敬贈",
    opisanie: "一首當作禮物的歌。歡迎聆聽、閱讀歌詞並下載。",
    pusni: (zag) => "播放〈" + zag + "〉", svali: "下載", znak: "專屬歌曲 · pesenta.bg", znakAria: MARKA.zh + " 專屬歌曲", uslt: "chi"
  }
};
