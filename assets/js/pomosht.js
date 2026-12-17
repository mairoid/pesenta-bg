/* pomosht.js (17.12.2026): бутонът „Копирай текста“ на страниците за поводи.
   Без достъп до клипборда текстът се маркира, за да се копира на ръка. */
(function () {
  var tekst = document.getElementById("pomosht-tekst"), status = document.getElementById("pomosht-status"), buton = document.getElementById("pomosht-kopirai");
  if (!tekst || !status || !buton) return;
  function markirai() {
    var r = document.createRange(), s = window.getSelection();
    r.selectNodeContents(tekst); s.removeAllRanges(); s.addRange(r);
    status.textContent = "Текстът е маркиран. Копирай го от менюто на телефона или с Ctrl+C.";
  }
  buton.addEventListener("click", function () {
    if (!navigator.clipboard) return markirai();
    navigator.clipboard.writeText(tekst.textContent).then(function () {
      status.textContent = "Копирано. Постави го в ChatGPT.";
    }, markirai);
  });
})();
