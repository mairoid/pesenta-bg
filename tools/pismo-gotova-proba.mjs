// Проба на писмото с готовата песен в трите му вида. Без мрежа, с измислени хора.
//   node tools/pismo-gotova-proba.mjs [папка за прегледите]
import fs from "node:fs";
import path from "node:path";
import { gotovaPismo } from "./pismo-gotova.mjs";
import { pismoEzik } from "./pismo-ezik.mjs";
import { videoPismo } from "./video-pismo.mjs";
import { EZICI_PREVOD, tekstove } from "../worker/src/ezici.js";
let ok = 0, ne = 0;
const t = (ime, u) => { if (u) ok++; else { ne++; console.log("  ✗ " + ime); } };
const hv = (f) => { try { f(); return ""; } catch (e) { return e.message; } };
const izh = process.argv[2], zap = (f, h) => { if (izh) fs.writeFileSync(path.join(izh, f), h); };
const broi = (h, s) => h.split(s).length - 1;
const LOSHO = /undefined|\[object|NaN|Коледа|#FBF1E1|#F3ECE1|#FFFBF4|#A8202A|#B8893B|#E8C27A|реакци/;

const P = { zaglavie: "Мързелива и красива", slug: "proba-edna", sek: 187, kartinka: "mail-koleda-elen-2.jpg" };
const D = { ime: "Борис", zaKogo: "Ая", lichno: "Вътре са морето, изгорелите палачинки и онзи дъжд в Созопол.", pesni: [P], savet: { ime: "Ая", na: "ѝ" }, pozhelanie: "Честит празник на двама ви! 💛" };
const e1 = gotovaPismo(D), u1 = "https://pesenta.bg/pesni/proba-edna.html";
t("темата", e1.tema === "Песента за Ая е готова — „Мързелива и красива“");
t("плейър, картинка и бутон водят към страницата", broi(e1.html, 'href="' + u1 + '"') === 3 && e1.html.includes("mail-play.png"));
t("времетраенето", e1.html.includes("3:07"));
t("MP3, съвет, Trustpilot, пожелание", ["като MP3", "Просто слушай", "Подай ѝ телефона", "trustpilot.com/evaluate", "Честит празник"].every((x) => e1.html.includes(x)));
t("нищо счупено", !LOSHO.test(e1.html));
t("без съвет, когато не е поискан", !gotovaPismo({ ...D, savet: undefined }).html.includes("Просто слушай"));
const zl = gotovaPismo({ ...D, ime: "<b>", zaKogo: '"><i>', lichno: "<script>", pozhelanie: "<u>", dopalnitelno: ["<em>"], pesni: [{ ...P, zaglavie: "<q>" }], savet: { ime: "<s>", na: "му" } });
t("чуждият текст се екранира", !/<(script|i|u|q|em|s)>/.test(zl.html));
zap("nova-edna.html", e1.html);

const v = gotovaPismo({ ...D, savet: undefined, dopalnitelno: ["Изпяхме я в две версии: думите са едни и същи, изпълнението е различно. Изборът е твой."],
  pesni: [{ ...P, nadpis: "Версия 1" }, { ...P, slug: "proba-dve", sek: 201, nadpis: "Версия 2" }] });
t("две версии: един надпис, два бутона, една картинка", v.tema === e1.tema && v.html.includes("Чуй версия 1") && v.html.includes("Чуй версия 2") && broi(v.html, "mail-koleda-elen-2.jpg") === 1);
t("„И двете са прикачени“", v.html.includes("И двете са прикачени"));
zap("nova-versii.html", v.html);
const dv = gotovaPismo({ ...D, savet: undefined, pesni: [P, { ...P, zaglavie: "Другата", slug: "proba-dve" }] });
t("две песни", dv.tema === "Песните за Ая са готови" && dv.html.includes("Чуй „Другата“") && broi(dv.html, "mail-play.png") === 2);
t("грешни данни спират", /няма песни/.test(hv(() => gotovaPismo({}))) && /лоша песен/.test(hv(() => gotovaPismo({ pesni: [{ zaglavie: "x", slug: "../x" }] }))) &&
  /savet/.test(hv(() => gotovaPismo({ ...D, savet: { ime: "Ая" } }))) && /nadpis/.test(hv(() => gotovaPismo({ ...D, pesni: [P, P] }))));

const vi = videoPismo({ ime: "Борис", zaKogo: "Ая", zaglavie: "Мързелива и красива", slug: "dvechkite-klip".replace("-klip", ""), licheno: "Вътре е и онзи дъжд в Созопол.", pozhelanie: "Честит празник! 💛" });
t("видеото: бутон, сваляне, поправка, без съвета", ["Гледай видеото", "Свали клипа", "ще го поправим", "като MP3"].every((x) => vi.includes(x)) && !vi.includes("Просто слушай") && !LOSHO.test(vi));
zap("nova-video.html", vi.replaceAll("mail-dvechkite.jpg", "mail-dvechkite-klip.jpg"));

for (const e of EZICI_PREVOD) {
  const L = tekstove(e), d = pismoEzik({ ezik: e, ime: "Anna", zaKogo: "Zzq", savet: true, pesni: [{ zaglavie: "Qqz", page_url: u1, sek: 187 }], kartinka: "https://pesenta.bg/assets/img/mail-za-odnim-stolom.jpg" });
  t(e + ": подпис, поздрав, съвет, корекция, връзки", [L.podpis, L.dostavka.savet4, L.dostavka.buton].every((x) => d.html.includes(x)) && broi(d.html, 'href="' + u1 + '"') === 3 && !LOSHO.test(d.html) && (e === "uk" || e === "ru" || !/Поздрави|Миро/.test(d.html)));
  if (["de", "ru", "ar"].includes(e)) zap("nova-" + e + ".html", d.html);
}
console.log(ok + " минаха, " + ne + " паднаха"); process.exit(ne ? 1 : 0);
