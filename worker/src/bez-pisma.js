/* „Не искам такива писма“ (22.12.2026): връзката под напомнянията и писмото след откъса.
   GET  /bez-pisma/<PSN-…>?t=<подпис>   страница с един бутон (GET не записва: пощите отварят връзките сами)
   POST /bez-pisma/<PSN-…>?t=<подпис>   имейлът от брифа влиза в bez_pisma
   Спира само напомнянията и откъсите. Платена песен, бележка и отговори стигат както преди.
   Адресът на клиента не се показва и не стои във връзката. */
import { ezikOtVid } from "./ezici.js";
import { langKod, naglasiEzik } from "./ezik-html.js";

const RE = /^\/bez-pisma\/(PSN-[0-9]{6}-[0-9]{4})$/;
export const bezPismaMatch = (pat) => { const m = RE.exec(pat || ""); return m ? m[1] : null; };

/* [връзката и бутонът, след натискането] */
const T = {
  bg: ["Не искам такива писма", "Готово. Няма да ти пращаме повече напомняния."],
  en: ["Stop these emails", "Done. We won't send you any more reminders."],
  ru: ["Не присылать такие письма", "Готово. Больше напоминаний не будет."],
  el: ["Δεν θέλω τέτοια email", "Έγινε. Δεν θα σας στείλουμε άλλες υπενθυμίσεις."],
  de: ["Keine solchen E-Mails mehr", "Erledigt. Wir schicken Ihnen keine Erinnerungen mehr."],
  lt: ["Nebenoriu tokių laiškų", "Atlikta. Daugiau priminimų nesiųsime."],
  et: ["Ma ei soovi selliseid kirju", "Tehtud. Me ei saada teile rohkem meeldetuletusi."],
  lv: ["Nevēlos šādas vēstules", "Gatavs. Vairs nesūtīsim atgādinājumus."],
  sk: ["Nechcem takéto e-maily", "Hotovo. Ďalšie pripomienky vám už nepošleme."],
  hr: ["Ne želim takve poruke", "Gotovo. Više Vam nećemo slati podsjetnike."],
  ro: ["Nu mai vreau astfel de e-mailuri", "Gata. Nu vă mai trimitem alte mementouri."],
  hu: ["Nem kérek ilyen e-maileket", "Kész. Nem küldünk több emlékeztetőt."],
  pl: ["Nie chcę takich wiadomości", "Gotowe. Nie będziemy wysyłać kolejnych przypomnień."],
  cs: ["Nechci takové e-maily", "Hotovo. Další připomínky vám už nepošleme."],
  sl: ["Ne želim takih sporočil", "Urejeno. Opomnikov Vam ne bomo več pošiljali."],
  fi: ["En halua tällaisia viestejä", "Valmis. Emme lähetä enää muistutuksia."],
  pt: ["Não quero receber estes e-mails", "Feito. Não lhe enviaremos mais lembretes."],
  "pt-br": ["Não quero receber estes e-mails", "Pronto. Não enviaremos mais lembretes."],
  it: ["Non voglio più queste e-mail", "Fatto. Non le invieremo altri promemoria."],
  es: ["No quiero recibir estos correos", "Listo. No le enviaremos más recordatorios."],
  fr: ["Je ne veux plus de ces e-mails", "C’est fait. Nous ne vous enverrons plus de rappels."],
  nl: ["Ik wil deze e-mails niet meer", "Gelukt. We sturen u geen herinneringen meer."],
  sv: ["Jag vill inte ha sådana mejl", "Klart. Vi skickar inga fler påminnelser."],
  da: ["Jeg vil ikke have den slags mails", "Færdig. Vi sender ikke flere påmindelser."],
  tr: ["Bu tür e-postaları istemiyorum", "Tamam. Size başka hatırlatma göndermeyeceğiz."],
  uk: ["Не надсилати таких листів", "Готово. Більше нагадувань не буде."],
  ar: ["لا أريد مثل هذه الرسائل", "تم. لن نرسل إليكم أي تذكير آخر."],
  zh: ["我不想再收到這類郵件", "完成了，我們不會再寄提醒給您。"]
};
export const bezPismaTekst = (ezik) => T[ezik] || T.bg;

export async function vrazkaBezPisma(env, orderNo, signedToken) {
  if (!env.AUDIT_TOKEN || !env.PUBLIC_BASE || !RE.test("/bez-pisma/" + orderNo)) return "";
  return env.PUBLIC_BASE + "/bez-pisma/" + orderNo + "?t=" + await signedToken("bezpisma", orderNo, env.AUDIT_TOKEN);
}

export async function handleBezPisma(request, env, orderNo, { signedToken, timingSafeEqual }) {
  const t = new URL(request.url).searchParams.get("t") || "";
  const red = env.AUDIT_TOKEN && timingSafeEqual(t, await signedToken("bezpisma", orderNo, env.AUDIT_TOKEN))
    ? await env.DB.prepare("SELECT vid, poleta FROM briefs WHERE order_no = ? LIMIT 1").bind(orderNo).first() : null;
  if (!red) return new Response("Няма такава страница.", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const ezik = T[ezikOtVid(red.vid)] ? ezikOtVid(red.vid) : "bg", [buton, gotovo] = T[ezik];
  let trup = '<h1>' + buton + '</h1><form method="post"><button>' + buton + "</button></form>";
  if (request.method === "POST") {
    let email = "";
    try { email = String((JSON.parse(red.poleta || "{}") || {}).email || "").trim().toLowerCase(); } catch (e) { email = ""; }
    if (email) await env.DB.prepare("INSERT OR IGNORE INTO bez_pisma (email, created_at, prichina) VALUES (?,?,?)")
      .bind(email, new Date().toISOString(), "клиентът сам, от писмото").run();
    trup = "<h1>" + gotovo + "</h1>";
  }
  return new Response(naglasiEzik('<!doctype html><html lang="' + langKod(ezik) + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="robots" content="noindex,nofollow"><title>' + buton + "</title><style>:root{color-scheme:dark}*{box-sizing:border-box}" +
    "body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px 12px;background:#0B0A1A;color:#F4F2FF;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif}" +
    "main{width:100%;max-width:480px;background:#12101F;border:1px solid #4A3F2A;border-radius:24px;padding:28px 24px}img{display:block;width:157px;height:30px}" +
    "h1{margin:28px 0 22px;font:normal 26px/1.3 Georgia,'Times New Roman',serif}" +
    "button{width:100%;min-height:56px;border:1px solid #E8C27A;border-radius:14px;background:#1A1830;color:#F4F2FF;font-family:inherit;font-size:17px;font-weight:700;line-height:1.4;cursor:pointer}button:focus-visible{outline:2px solid #E8C27A;outline-offset:3px}</style></head>" +
    '<body><main><a href="https://pesenta.bg"><img src="https://pesenta.bg/assets/img/logo-mail-v1-podpis.png" width="157" height="30" alt="pesenta.bg"></a>' + trup + "</main></body></html>", ezik),
    { headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
}
