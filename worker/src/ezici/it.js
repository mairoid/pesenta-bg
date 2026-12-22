/* Италиански (21.12.2026): какво пише сайтът на клиент от /it/ (Италия).
   Същите ключове като T.ru в worker/src/ezici.js, плюс kasaTekst и imena. Чисти данни, без мрежа.
   Обръщението е на „lei“ (учтива форма, с малка буква, както е обичайно в сайтовете).
   Италианският няма падежи и не променя собствените имена при поздрав,
   затова zdravey ползва името, както го дава формата. */
import { MARKA, podatelMarka } from "../marka.js";
export default {
  imena: ["италиански", "italiano"],
  kasaTekst: "Sta pagando una canzone personalizzata di pesenta.bg (nell’ordine il nome è in bulgaro: «Песен по поръчка»). La canzone arriva via e-mail entro 24 ore, altrimenti le restituiamo i soldi. Una correzione è gratuita.",

  podatel: podatelMarka("it"),
  podzaglavie: "La sua canzone personalizzata",
  pozdrav: "Un caro saluto,", podpis: "Miro",
  zdravey: (ime) => ime ? "Buongiorno " + ime + "," : "Buongiorno,",

  nap1Tema: "La sua canzone la sta ancora aspettando 🎶",
  nap1: (nomer, tel) => [
    "L’ordine <strong>" + nomer + "</strong> non è ancora stato pagato, per questo non abbiamo ancora iniziato.",
    "C’è stato un problema con il pagamento? Se la carta non ha funzionato, la pagina non si è aperta o qualcosa non era chiaro, " +
      "risponda a questa e-mail anche solo con una riga e ce ne occupiamo noi. Può anche telefonarci: " + tel + "."
  ],
  nap1Data: (d) => "La festa è il " + d + ". Se paga oggi, la canzone arriva in tempo.",
  nap2Tema: (nomer) => "Iniziamo la sua canzone? – " + nomer,
  nap2: (nomer) => "Le scriviamo per l’ultima volta a proposito dell’ordine <strong>" + nomer + "</strong>: la sua storia l’abbiamo, manca solo il pagamento.",
  nap2Pomosht: (tel) => "Se con il pagamento qualcosa è andato storto, risponda a questa e-mail oppure ci telefoni: " + tel + ".",
  nap2Kraj: "Se ha cambiato idea, non deve fare nulla: per questo ordine non le scriveremo più.",
  butonPlati: "Paga e fai partire la canzone",
  garanciya: "La canzone arriva entro 24 ore dal pagamento, oppure le restituiamo i soldi.",

  dokTema: (doc) => "Ricevuta " + doc + " – " + MARKA.it,
  dok1: (doc, nomer) => "Abbiamo ricevuto il suo pagamento. Ecco la ricevuta <strong>" + doc + "</strong> dell’ordine <strong>" + nomer + "</strong>:",
  dokButon: "Apri la ricevuta",
  dok2: "È uno scontrino fiscale bulgaro, per questo è in bulgaro.",
  dok3: "La canzone arriverà entro 24 ore a questo indirizzo, insieme al testo.",

  vrTema: (nomer, cyala) => (cyala ? "Abbiamo rimborsato il suo pagamento" : "Abbiamo rimborsato una parte del suo pagamento") + " – ordine " + nomer + " – " + MARKA.it,
  vr1: (nomer, cyala) => cyala
    ? "Il pagamento dell’ordine <strong>" + nomer + "</strong> è stato rimborsato per intero."
    : "Una parte del pagamento dell’ordine <strong>" + nomer + "</strong> è stata rimborsata.",
  vr2: (suma, doc) => "Importo rimborsato: <strong>" + suma + "</strong><br>Ricevuta: <strong>" + doc + "</strong>",
  vr3: "Il denaro torna sulla stessa carta con cui ha pagato. Di solito la banca lo accredita entro pochi giorni lavorativi.",
  vr4: "Se è stato un errore o desidera che riproviamo, le basta rispondere a questa e-mail.",

  demo: {
    tema: "Ascolti il ritornello della sua canzone ♪",
    nadzaglavie: "Canzone personalizzata · primo ascolto",
    /* za: както при dostavka по-долу — формата след „per“, без самия предлог. */
    zaglavie: (za) => za ? "La canzone per " + za + " suona già" : "La sua canzone suona già",
    uvod: "Abbiamo iniziato. Ecco il ritornello, lo ascolti:",
    uvodStr: "Ecco il ritornello, lo ascolti:",
    pripev: "Ritornello",
    poveche: "Le canzoni riescono meglio quando sappiamo di più: nomi, episodi, abitudini, battute vostre. Risponda a questa e-mail con qualche riga e la metteremo nelle strofe.",
    cyala: "La canzone completa, con le strofe nate dalla sua storia, sarà da lei entro 24 ore dal pagamento.",
    samoPripev: "Questo è solo il ritornello.",
    buton: "Cantiamola tutta!",
    kod: "Il codice è già nel link, non serve inserirlo.",
    prikachen: "Il ritornello è anche allegato a questa e-mail. Se la canzone non le serve più, non deve fare nulla.",
    lozung: "pesenta.bg · canzoni con una storia",
    pusni: "Riproduci il ritornello", spri: "Pausa", porachka: "Ordine", nyama: "Questa pagina non esiste più."
  },

  /* za — италианският НЯМА падежи. Подава се БЕЗ предлог: предлогът „per“ е в шаблона.
     Собствените имена остават както са: „Franco“, „nonna Maria“, „Anna e Paolo“.
     Нарицателните идват С определителния член, както се казва след „per“:
     „la nonna“, „il mio capo“, „la mia mamma“, „il nostro papà“, „i miei genitori“.
     Изключение: роднина в единствено число с притежателно местоимение е БЕЗ член:
     „mio marito“, „mia moglie“, „mia sorella“, „nostro padre“ (НЕ „il mio marito“).
     Пример: za = „mio marito Franco“ → „La canzone per mio marito Franco è pronta“.
     При temaMn / gotoviMn е същото: „Le canzoni per Anna e Paolo sono pronte“. */
  dostavka: {
    tema: (za, zag) => "La canzone per " + za + " è pronta – «" + zag + "»",
    temaMn: (za) => "Le canzoni per " + za + " sono pronte",
    gotova: (za, zag) => "La canzone per " + za + " è pronta. Si intitola " + zag + ".",
    gotoviMn: (za) => "Le canzoni per " + za + " sono pronte.",
    prikacheno: "L’MP3 è allegato a questa e-mail. La canzone ha anche una pagina tutta sua: con immagine, testo e un pulsante per scaricarla.",
    prikachenoMn: "I file MP3 sono allegati a questa e-mail. Ogni canzone ha anche una pagina tutta sua: con immagine, testo e un pulsante per scaricarla.",
    buton: "Ascolta la canzone", butonMn: (zag) => "Ascolta «" + zag + "»",
    savet1: "Un consiglio prima di far partire la canzone.", savet2: "Scelga un momento tranquillo, solo voi due. Non spieghi nulla prima.",
    savet3: "Passi il telefono e dica soltanto:", savet4: "«Ascolta e basta.»",
    korekciya: "Se una parola o un accento è cantato male, ci risponda e ci scriva di quale parola si tratta. Una correzione è gratuita.",
    tp: "E una piccola richiesta, se le fa piacere: scriva una recensione su Trustpilot. Ci vuole un minuto e aiuta altre persone a trovarci.",
    tpButon: "Recensione su", kav: ["«", "»"], alt: (zag) => "«" + zag + "»"
  },

  stranica: {
    lang: "it", locale: "it_IT", marka: MARKA.it,
    /* za: формата след „per“, без предлога („Per mio marito“, „Per Franco“, „Per la nonna“).
       ot: име след „da“, без промяна („da Maria“). Ако ot започва с член („i figli“), предлогът
       трябва да се слее на ръка („dai figli“) — шаблонът не го прави. */
    za: (za) => "Per " + za, ot: (ot) => "da " + ot,
    opisanie: "Una canzone in regalo. La ascolti, legga il testo e la scarichi.",
    pusni: (zag) => "Riproduci «" + zag + "»", svali: "Scarica", znak: "Canzone personalizzata · pesenta.bg", znakAria: MARKA.it + " – canzone personalizzata", uslt: "ita"
  }
};
