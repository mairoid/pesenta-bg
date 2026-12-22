// Кое стои отпред във формата с плочки (22.12.2026, по искане на Мирослав): най-популярното в страната
// е на видимите плочки, останалото — под „Още“. Подредено по преценка, НЕ по данни: когато има
// поръчки по език, се сменя тук.
//   stilove — номерата от L.stilove на езика по ред; първите VIDIMI_STILOVE се виждат, липсващите отиват накрая
//   povodi  — стойностите на видимите поводи по ред (без списък = OBSHTI); bez — поводи, които там не се празнуват
export const VIDIMI_STILOVE = 7;   /* + „без значение“ и „Още“ = три реда по три */
const RD = "Рожден ден", YU = "Юбилей", SV = "Сватба", GO = "Годишнина", LU = "Признание в любов", VA = "Свети Валентин", BE = "Бебе", SH = "Шега / Изненада", IM = "Имен ден", KR = "Кръщене", DI = "Дипломиране", GD = "Годеж", PR = "Предложение за брак";
export const OBSHTI = [RD, YU, SV, GO, LU, VA, BE, SH];
export const RED = {
  de: { stilove: [0, 1, 3, 4, 5, 2, 7, 10, 6, 9, 8, 11] },
  lt: { stilove: [0, 1, 2, 3, 7, 8, 4, 9, 10, 5, 6, 11], povodi: [RD, YU, SV, GO, LU, VA, KR, SH] },
  et: { stilove: [0, 1, 6, 3, 2, 4, 5, 7, 8, 9, 10, 11] },
  lv: { stilove: [0, 1, 3, 2, 5, 8, 4, 6, 7, 9, 10, 11], povodi: [RD, YU, IM, SV, GO, LU, VA, BE] },
  sk: { stilove: [0, 1, 3, 2, 4, 5, 8, 6, 7, 9, 10, 11], povodi: [RD, YU, SV, IM, GO, LU, VA, BE] },
  hr: { stilove: [0, 2, 3, 4, 7, 6, 1, 8, 5, 9, 10, 11], povodi: [RD, SV, GO, YU, LU, VA, KR, IM] },
  ro: { stilove: [2, 0, 1, 5, 3, 7, 8, 4, 6, 9, 10, 11], povodi: [RD, SV, KR, IM, GO, LU, VA, YU] },
  hu: { stilove: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], povodi: [RD, IM, YU, SV, GO, LU, VA, BE] },
  pl: { stilove: [0, 1, 3, 4, 5, 2, 6, 7, 8, 9, 10], povodi: [RD, SV, IM, YU, GO, LU, VA, KR] },
  cs: { stilove: [0, 1, 3, 2, 5, 6, 8, 4, 7, 9, 10], povodi: [RD, YU, SV, IM, GO, LU, VA, BE] },
  sl: { stilove: [0, 1, 2, 3, 7, 6, 4, 5, 8, 9, 10] },
  fi: { stilove: [0, 1, 2, 3, 9, 4, 5, 8, 6, 10, 7, 11] },
  pt: { stilove: [0, 1, 2, 4, 3, 6, 7, 5, 8, 9, 10], povodi: [RD, SV, GO, LU, VA, KR, YU, BE] },
  it: { stilove: [1, 0, 2, 7, 4, 3, 8, 5, 6, 9, 10, 11], povodi: [RD, SV, GO, LU, VA, YU, KR, BE] },
  es: { stilove: [0, 4, 5, 2, 1, 3, 7, 6, 8, 9, 10, 11], povodi: [RD, SV, GO, LU, VA, YU, KR, BE] },
  fr: { stilove: [0, 1, 8, 7, 2, 4, 3, 5, 6, 9] },
  nl: { stilove: [0, 2, 1, 3, 4, 7, 8, 5, 6, 9] },
  sv: { stilove: [0, 1, 2, 3, 5, 6, 4, 7, 8, 9] },
  da: { stilove: [0, 2, 1, 4, 3, 8, 9, 5, 6, 7, 10] },
  tr: { stilove: [0, 1, 2, 3, 5, 6, 4, 8, 9, 7, 10, 11], povodi: [RD, GO, LU, VA, PR, SV, "Къна (вечерта преди сватбата)", BE], bez: [KR, "Коледа"] },
  uk: { stilove: [0, 2, 1, 4, 7, 3, 6, 5, 8, 9, 10, 11] },
  ar: { stilove: [0, 1, 2, 3, 4, 5, 7, 6, 8, 9, 10, 11], povodi: [RD, SV, GO, GD, DI, BE, LU, SH], bez: [VA, KR, "Ергенско", "Моминско"] },
  zh: { stilove: [0, 1, 3, 2, 5, 8, 4, 6, 7, 9, 10, 11], povodi: [RD, GO, VA, LU, PR, SV, YU, "Бебе на един месец (мануюе)"], bez: [KR] },
  "pt-br": { stilove: [0, 1, 2, 7, 3, 4, 6, 5, 9, 8, 10, 11], povodi: [RD, SV, GO, LU, "Ден на влюбените", PR, "15-и рожден ден на момиче (бал)", BE], bez: [VA] },
  ru: { stilove: [0, 6, 1, 3, 2, 4, 5, 7, 8, 9, 10, 11] },
  el: { stilove: [0, 1, 2, 8, 3, 4, 5, 6, 7, 9, 10, 11], povodi: [RD, IM, SV, GO, KR, LU, VA, BE] },
};
