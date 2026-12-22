/* Турски (22.12.2026): какво пише сайтът на клиент от /tr/ (Турция, турците в Германия и България).
   Същите ключове като de.js. Чисти данни, без мрежа. Обръщението е на „siz“.
   НАСТАВКИ: турският лепи падежа за името по гласните му (Ahmet’e, Ayşe’ye, Nihat’ın), а кодът не
   може да го познае. Затова никъде няма наставка след променлива: „за“ е отделната дума „için“,
   „от“ е „Gönderen: …“, датата и номерът стоят след двоеточие или пред „numaralı“.
   ГЛАВНИ БУКВИ: i → İ, ı → I. toUpperCase() без език прави „i“ на „I“ и греши; затова golyama(). */
const golyama = (s) => { const t = String(s || ""); return t[0] === "i" ? "İ" + t.slice(1) : t.charAt(0).toUpperCase() + t.slice(1); };

import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["турски", "türkçe", "turkce"],
  kasaTekst: "pesenta.bg’den kişiye özel bir şarkı için ödeme yapıyorsunuz (siparişte Bulgarca yazar: «Песен по поръчка»). Şarkı 24 saat içinde e-postayla gelir, gelmezse paranız iade edilir. Bir düzeltme ücretsizdir.",

  podatel: podatelMarka("tr"),
  podzaglavie: "Size özel şarkınız",
  /* Подписът е на екипа, без име на човек (задание 11 от 22.12.2026). */
  pozdrav: "Sevgiler,", podpis: "pesenta.bg ekibi",
  /* Без „Bey“/„Hanım“: полът не се знае. Името тук не взима наставка. */
  zdravey: (ime) => ime ? "Merhaba " + ime + "!" : "Merhaba!",

  nap1Tema: "Şarkınız sizi bekliyor 🎶",
  nap1: (nomer, tel) => [
    "<strong>" + nomer + "</strong> numaralı siparişin ödemesi henüz yapılmadı, bu yüzden çalışmaya başlamadık.",
    "Ödemede bir sorun mu oldu? Kart kabul edilmediyse, sayfa açılmadıysa ya da anlaşılmayan bir şey varsa " +
      "bu e-postayı tek satırla yanıtlamanız yeterli, hemen ilgileniriz. Bizi arayabilirsiniz de: " + tel + "."
  ],
  nap1Data: (d) => "Kutlama tarihi: " + d + ". Bugün öderseniz şarkı zamanında gelir.",
  nap2Tema: (nomer) => "Şarkınıza başlayalım mı? – " + nomer,
  nap2: (nomer) => "<strong>" + nomer + "</strong> numaralı sipariş için size son kez yazıyoruz: Hikâyeniz bizde, eksik olan yalnızca ödeme.",
  nap2Pomosht: (tel) => "Ödeme sırasında bir aksilik olduysa bu e-postayı yanıtlayın veya bizi arayın: " + tel + ".",
  nap2Kraj: "Fikrinizi değiştirdiyseniz bir şey yapmanız gerekmez: Bu sipariş için size bir daha yazmayacağız.",
  butonPlati: "Öde ve şarkıyı başlat",
  garanciya: "Şarkı, ödemeden sonra 24 saat içinde sizde olur; olmazsa paranızı iade ederiz.",

  dokTema: (doc) => "Satış belgesi " + doc + " – " + MARKA.tr,
  dok1: (doc, nomer) => "Ödemenizi aldık. <strong>" + nomer + "</strong> numaralı siparişin satış belgesi burada: <strong>" + doc + "</strong>",
  dokButon: "Satış belgesini aç",
  dok2: "Bu bir Bulgar satış belgesidir, bu yüzden Bulgarcadır.",
  dok3: "Şarkı, sözleriyle birlikte 24 saat içinde bu adrese gelir.",

  vrTema: (nomer, cyala) => (cyala ? "Ödemenizi iade ettik" : "Ödemenizin bir kısmını iade ettik") + " – Sipariş " + nomer + " – " + MARKA.tr,
  vr1: (nomer, cyala) => cyala
    ? "<strong>" + nomer + "</strong> numaralı siparişin ödemesi tamamen iade edildi."
    : "<strong>" + nomer + "</strong> numaralı siparişin ödemesinin bir kısmı iade edildi.",
  vr2: (suma, doc) => "İade edilen tutar: <strong>" + suma + "</strong><br>Satış belgesi: <strong>" + doc + "</strong>",
  vr3: "Para, ödeme yaptığınız karta geri döner. Bankalar tutarı genellikle birkaç iş günü içinde hesaba geçirir.",
  vr4: "Bu bir yanlışlıksa veya yeniden denememizi isterseniz bu e-postayı yanıtlamanız yeterli.",

  demo: {
    tema: "Şarkınızın nakaratını dinleyin ♪",
    nadzaglavie: "Kişiye özel şarkı · ilk dinleme",
    /* za: както при dostavka по-долу — без наставка и без „için“. */
    zaglavie: (za) => za ? golyama(za) + " için şarkı çalmaya başladı" : "Şarkınız çalmaya başladı",
    uvod: "Çalışmaya başladık. İşte nakarat, dinleyin:",
    uvodStr: "İşte nakarat, dinleyin:",
    pripev: "Nakarat",
    poveche: "Ne kadar çok şey bilirsek şarkı o kadar güzel olur: isimler, anılar, alışkanlıklar, aranızdaki şakalar. Bu e-postayı birkaç satırla yanıtlayın, onları kıtalara işleyelim.",
    cyala: "Hikâyenizden yazılan kıtalarıyla şarkının tamamı, ödemeden sonra 24 saat içinde sizde olur.",
    samoPripev: "Bu yalnızca nakarat.",
    buton: "Tamamını söyleyelim!",
    kod: "Kod bağlantının içinde, ayrıca yazmanız gerekmez.",
    prikachen: "Nakaratı bu e-postanın ekinde de bulabilirsiniz. Şarkıya artık ihtiyacınız yoksa bir şey yapmanız gerekmez.",
    lozung: "pesenta.bg · hikâyesi olan şarkılar",
    pusni: "Nakaratı çal", spri: "Durdur", porachka: "Sipariş", nyama: "Bu sayfa artık yok."
  },

  /* za — ИМЕНИТЕЛЕН падеж, БЕЗ наставка и БЕЗ „için“ (думата е в шаблона):
     „Nihat Baba“, „annem“, „eşim Ayşe“, „Elif ve Can“. НЕ „Nihat Baba’ya“, НЕ „annem için“.
     Местоименията искат родителен: „senin“, „bizim“ (НЕ „sen“, „biz“).
     Пример: za = „annem“ → „Annem için hazırladığımız şarkı tamam“. */
  dostavka: {
    tema: (za, zag) => golyama(za) + " için şarkı hazır: “" + zag + "”",
    temaMn: (za) => golyama(za) + " için şarkılar hazır",
    gotova: (za, zag) => golyama(za) + " için hazırladığımız şarkı tamam. Şarkının adı: " + zag + ".",
    gotoviMn: (za) => golyama(za) + " için hazırladığımız şarkılar tamam.",
    prikacheno: "MP3 bu e-postanın ekinde. Şarkının kendi sayfası da var: resmi, sözleri ve indirme düğmesiyle.",
    prikachenoMn: "MP3 dosyaları bu e-postanın ekinde. Her şarkının kendi sayfası da var: resmi, sözleri ve indirme düğmesiyle.",
    buton: "Şarkıyı dinle", butonMn: (zag) => "Dinle: “" + zag + "”",
    savet1: "Şarkıyı açmadan önce küçük bir öneri.", savet2: "Baş başa kalacağınız sakin bir an seçin. Önceden hiçbir şey anlatmayın.",
    savet3: "Telefonu uzatın ve yalnızca şunu söyleyin:", savet4: "“Sadece dinle.”",
    korekciya: "Bir kelime veya vurgu yanlış söylenmişse bu e-postayı yanıtlayıp hangi kelime olduğunu yazın. Bir düzeltme ücretsizdir.",
    tp: "Bir de küçük bir ricamız var, sizin için de uygunsa: Trustpilot’ta bir değerlendirme yazın. Bir dakika sürer ve başkalarının bizi bulmasına yardımcı olur.",
    tpButon: "Değerlendirme yazın:", kav: ["“", "”"], alt: (zag) => "“" + zag + "”"
  },

  stranica: {
    lang: "tr", locale: "tr_TR", marka: MARKA.tr,
    /* za: както горе. ot: името без наставка, затова „Gönderen: Zeynep“, а не „Zeynep’ten“. */
    za: (za) => golyama(za) + " için", ot: (ot) => "Gönderen: " + ot,
    opisanie: "Hediye olarak hazırlanmış bir şarkı. Dinleyin, sözlerini okuyun ve indirin.",
    pusni: (zag) => "Çal: “" + zag + "”", svali: "İndir", znak: "Kişiye özel şarkı · pesenta.bg", znakAria: MARKA.tr + " – kişiye özel şarkı", uslt: "tur"
  }
};
