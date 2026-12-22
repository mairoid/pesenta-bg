/* Името на сайта на езика на клиента (22.12.2026, решение на Мирослав: „на другите езици името
   песента да бъде преведено, а на чекаута да бъде логото на фирмата без името“). Българският и
   английският сайт остават „Песента“ и „Pesenta“. Марката, адресът и имейлът навсякъде са pesenta.bg.
   Едно място за името: четат го tools/ezici-stranici.mjs, tools/ezici/forma.mjs, касата и писмата.
   Смяна на име: ред тук + node tools/ezici/logo.py (логото) + node tools/ezici-stranici.mjs. */
export const MARKA = {
  ru: "Песня", el: "Το Τραγούδι", de: "Das Lied", lt: "Daina", et: "Laul", lv: "Dziesma", sk: "Pieseň", hr: "Pjesma",
  /* hu: „A Dal“ е музикалното предаване на унгарската телевизия, затова „Твоята песен“. */
  ro: "Cântecul", hu: "A Te Dalod", pl: "Piosenka", cs: "Písnička", sl: "Pesem", fi: "Laulu", pt: "A Canção",
  it: "La Canzone", es: "La Canción", fr: "La Chanson", nl: "Het Lied", sv: "Låten", da: "Sangen",
  tr: "Şarkı", uk: "Пісня", ar: "الأغنية", zh: "一首歌", "pt-br": "A Música"
};
/* Малкият ред под логото в подвала: „от pesenta.bg“. Където езикът иска наставка, е само адресът. */
export const OT_PESENTA = {
  ru: "от pesenta.bg", el: "από το pesenta.bg", de: "von pesenta.bg", lt: "iš pesenta.bg", et: "pesenta.bg", lv: "no pesenta.bg",
  sk: "od pesenta.bg", hr: "od pesenta.bg", ro: "de la pesenta.bg", hu: "pesenta.bg", pl: "od pesenta.bg", cs: "od pesenta.bg",
  sl: "od pesenta.bg", fi: "pesenta.bg", pt: "do pesenta.bg", it: "da pesenta.bg", es: "de pesenta.bg", fr: "par pesenta.bg",
  nl: "van pesenta.bg", sv: "från pesenta.bg", da: "fra pesenta.bg", tr: "pesenta.bg", uk: "від pesenta.bg", ar: "من pesenta.bg",
  zh: "由 pesenta.bg 製作", "pt-br": "do pesenta.bg"
};
/* Подателят на писмата: преведеното име и адресът, за да се познае отсреща. */
export const podatelMarka = (e) => MARKA[e] ? MARKA[e] + " · pesenta.bg" : "Pesenta";
