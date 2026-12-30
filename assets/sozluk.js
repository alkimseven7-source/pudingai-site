/* pudingai.com/sozluk/ (Alkım, 2026-12-30). Sayfalar düz HTML; bu dosya yalnız arama, süzgeç, harf çubuğu, atıf kopyalama ve eski
   çapalar içindir (/sozluk/#arzu → /sozluk/arzu/). Listeye dönünce arama, süzgeç ve kalınan yer yalnız bu sekmede hatırlanır. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };

  // makaleler 7 Ocak 2027'de yayımlanır: not 8 Ocak'ta (Türkiye saati) kendiliğinden kalkar; ilk sonraki yayında HTML'den de silinir
  if (new Date() >= new Date("2027-01-08T00:00:00+03:00"))
    document.querySelectorAll("#mak, .mak").forEach(function (p) { p.hidden = true; });

  // ---- terim sayfası ----
  var har = $("har");
  if (har && typeof HAREKET !== "undefined") {   // sayfa açılınca bir kez oynar ve durur; dokununca yeniden
    var cizim = har.querySelector("canvas"), oynat = function () { HAREKET.oyna(cizim, cizim.dataset.id); };
    har.addEventListener("click", oynat);
    oynat();
  }
  var kopya = $("kopya");
  if (kopya) {
    kopya.hidden = false;
    kopya.addEventListener("click", function () {
      var secildi = function () { getSelection().selectAllChildren($("atif")); kopya.textContent = "Metin seçildi, kopyala"; };
      if (!navigator.clipboard) { secildi(); return; }
      navigator.clipboard.writeText($("atif").textContent).then(function () { kopya.textContent = "Kopyalandı"; }, secildi);
    });
    document.querySelector(".geri").addEventListener("click", function () {
      try { sessionStorage.setItem("pd_sozluk_don", "1"); } catch (e) {}
    });
    return;
  }

  // ---- giriş sayfası ----
  var ara = $("ara"), arac = $("arac"), liste = $("liste"), bos = $("bos"), say = $("say");
  if (!ara) return;
  function eskiCapa() {
    var h = "";
    try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
    var el = h && $(h);
    if (!el || el.tagName !== "LI") return false;
    location.replace("/sozluk/" + h + "/");
    return true;
  }
  if (eskiCapa()) return;
  addEventListener("hashchange", eskiCapa);

  var sade = function (s) { return s.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i"); };
  var veri = JSON.parse($("ara-veri").textContent);
  var satirlar = Array.prototype.map.call(liste.querySelectorAll("li"), function (li) {
    return { li: li, ul: li.parentNode, g: li.dataset.g.split(" "), ad: sade(li.querySelector("b").textContent), metin: sade(veri[li.id]) };
  });
  var bolumler = liste.querySelectorAll(".hf");
  var sonuc = document.createElement("section");   // aramada harf başlığı yok: önce adı tutanlar
  sonuc.className = "hf"; sonuc.hidden = true;
  sonuc.innerHTML = "<h2></h2><ul></ul>";
  sonuc.firstChild.setAttribute("aria-hidden", "true");
  liste.insertBefore(sonuc, bos);
  var suz = "hepsi";

  function ciz() {
    var q = sade(ara.value.trim());
    var L = satirlar.filter(function (t) { return (suz === "hepsi" || t.g.indexOf(suz) >= 0) && (!q || t.metin.indexOf(q) >= 0); });
    if (q) L = L.filter(function (t) { return t.ad.indexOf(q) >= 0; }).concat(L.filter(function (t) { return t.ad.indexOf(q) < 0; }));
    satirlar.forEach(function (t) { t.li.hidden = true; if (t.li.parentNode !== t.ul || q) t.ul.appendChild(t.li); });
    if (!q) satirlar.forEach(function (t) { t.ul.appendChild(t.li); });   // özgün sıra
    L.forEach(function (t) { t.li.hidden = false; if (q) sonuc.lastChild.appendChild(t.li); });
    sonuc.hidden = !q || !L.length;
    bolumler.forEach(function (b) {
      b.hidden = !b.querySelector("li:not([hidden])");
      var a = $("az").querySelector('a[href="#' + b.id + '"]');
      a.classList.toggle("yok", b.hidden);
      if (b.hidden) a.setAttribute("aria-disabled", "true"); else a.removeAttribute("aria-disabled");
    });
    bos.hidden = L.length > 0;
    say.textContent = L.length + (q || suz !== "hepsi" ? " terim bulundu" : " terim");
  }
  function basaGel() { var y = arac.parentNode.offsetTop + arac.previousElementSibling.offsetHeight; if (scrollY > y) scrollTo(0, y); }
  function suzgecSec(g) {
    suz = g;
    $("sz").querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.g === g)); });
  }
  ara.addEventListener("input", function () { ciz(); basaGel(); });
  $("sz").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (b) { suzgecSec(b.dataset.g); ciz(); basaGel(); }
  });
  $("az").addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a) return;
    e.preventDefault();
    var b = $("harf-" + a.textContent);
    if (b && !b.hidden) b.scrollIntoView();
  });

  // geri tuşu ya da "← Bütün terimler": listede kalınan yer
  addEventListener("pagehide", function () {
    try { sessionStorage.setItem("pd_sozluk", JSON.stringify([ara.value, suz, scrollY])); } catch (e) {}
  });
  try {
    var gezinti = performance.getEntriesByType("navigation")[0];
    var don = sessionStorage.getItem("pd_sozluk_don") || (gezinti && gezinti.type === "back_forward");
    var son = JSON.parse(sessionStorage.getItem("pd_sozluk"));
    sessionStorage.removeItem("pd_sozluk_don");
    if (don && son) {
      history.scrollRestoration = "manual";
      ara.value = son[0]; suzgecSec(son[1]); ciz();
      var git = function () { scrollTo(0, son[2]); };
      git(); addEventListener("load", function () { git(); requestAnimationFrame(git); });
    }
  } catch (e) {}
})();
