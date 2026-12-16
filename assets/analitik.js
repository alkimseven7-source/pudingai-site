/* Google Analytics yalnız rızayla (Alkım, 2026-12-16).
   Google izin modunda varsayılan "reddedildi". Rıza yokken Google'a hiçbir istek gitmez (gtag.js yüklenmez), çerez yazılmaz;
   daha önce yazılmış _ga çerezleri silinir. "Kabul et"ten sonra yalnız analytics_storage açılır, reklam izinleri kapalı kalır.
   Sayfanın dilinde onaylı metin yoksa şerit görünmez ve Analytics kapalı kalır.
   Seçim bu tarayıcıda durur (localStorage pd_riza) ve alt bilgideki bağlantıdan her zaman değiştirilir.
   GoatCounter ve giriş hunisi (kapi.js) bu dosyaya bağlı değildir. */
(function () {
  "use strict";
  var KIMLIK = "G-YMG02MDF9C", ANAHTAR = "pd_riza";
  // Metnin sürümü: metin anlamca değişirse artır, herkese yeniden sorulur.
  var SURUM = 1;
  // Alkım'ın onayladığı metin (2026-12-16); onaysız değiştirilmez.
  var METIN = {
    tr: {
      baslik: "Ziyaret istatistikleri",
      metin: "Bu sayfaların ziyaretini Google Analytics ile ölçmek istiyoruz. İzin verirsen Google çerez yazar ve ziyaret bilgilerin ABD'deki sunucularına gidebilir. Puding'le konuşmaların buna hiç girmez.",
      kabul: "Kabul et",
      reddet: "Reddet",
      tercihler: "Tercihler",
      zorunlu: "Kimliksiz ziyaret sayımı (çerezsiz) her zaman açık.",
      analitik: "Google Analytics",
      kaydet: "Seçimi kaydet",
      degistir: "Çerez tercihleri"
    },
    en: {
      baslik: "Visit statistics",
      metin: "We would like to measure visits to these pages with Google Analytics. If you allow it, Google sets cookies and your visit data may go to its servers in the US. Your conversations with Puding are never part of this.",
      kabul: "Accept",
      reddet: "Reject",
      tercihler: "Preferences",
      zorunlu: "Anonymous visit counting (no cookies) is always on.",
      analitik: "Google Analytics",
      kaydet: "Save choice",
      degistir: "Cookie preferences"
    },
    es: {
      baslik: "Estadísticas de visitas",
      metin: "Queremos medir las visitas a estas páginas con Google Analytics. Si lo permites, Google guarda cookies y los datos de tu visita pueden ir a sus servidores en EE. UU. Tus conversaciones con Puding nunca forman parte de esto.",
      kabul: "Aceptar",
      reddet: "Rechazar",
      tercihler: "Preferencias",
      zorunlu: "El recuento anónimo de visitas (sin cookies) está siempre activo.",
      analitik: "Google Analytics",
      kaydet: "Guardar",
      degistir: "Preferencias de cookies"
    }
  };

  var dil = (document.documentElement.lang || "tr").slice(0, 2);
  var m = METIN && METIN[dil];
  var acik = false, yuklendi = false, serit = null;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" });

  function oku() {
    try {
      var s = JSON.parse(localStorage.getItem(ANAHTAR) || "null");
      return s && s.surum === SURUM && typeof s.analitik === "boolean" ? s.analitik : null;
    } catch (e) { return null; }
  }
  function yaz(evet) {
    try { localStorage.setItem(ANAHTAR, JSON.stringify({ analitik: evet, surum: SURUM, tarih: new Date().toISOString().slice(0, 10) })); } catch (e) {}
  }
  function cerezSil() {
    var alanlar = ["", "; domain=" + location.hostname, "; domain=." + location.hostname.replace(/^www\./, "")];
    document.cookie.split(";").forEach(function (c) {
      var ad = c.split("=")[0].trim();
      if (!/^_ga(_|$)/.test(ad)) return;
      alanlar.forEach(function (a) { document.cookie = ad + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + a; });
    });
  }
  function ac() {
    acik = true;
    window["ga-disable-" + KIMLIK] = false;
    gtag("consent", "update", { analytics_storage: "granted" });
    if (yuklendi) return;
    yuklendi = true;
    gtag("js", new Date());
    gtag("config", KIMLIK, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var b = document.createElement("script");
    b.async = true;
    b.src = "https://www.googletagmanager.com/gtag/js?id=" + KIMLIK;
    document.head.appendChild(b);
  }
  function kapat() {
    acik = false;
    window["ga-disable-" + KIMLIK] = true;
    if (yuklendi) gtag("consent", "update", { analytics_storage: "denied" });
    cerezSil();
  }
  function sec(evet) {
    yaz(evet);
    if (evet) ac(); else kapat();
    kaldir();
  }

  function oge(ad, sinif, yazi) {
    var o = document.createElement(ad);
    if (sinif) o.className = sinif;
    if (yazi) o.textContent = yazi;
    return o;
  }
  function dugme(yazi, is) {
    var b = oge("button", "pd-riza-dugme", yazi);
    b.type = "button";
    b.addEventListener("click", is);
    return b;
  }
  function olc() {  // ana sayfanın ilk ekranı şerit kadar kısalır: "Konuşmaya başla" aynı ekranda kalır
    document.documentElement.style.setProperty("--riza-y", serit ? serit.offsetHeight + "px" : "0px");
  }
  function kaldir() {
    if (serit) serit.remove();
    serit = null;
    olc();
  }
  function goster(tercihle) {
    if (serit) kaldir();
    serit = oge("section", "pd-riza");
    serit.setAttribute("aria-label", m.baslik);
    var ic = oge("div", "pd-riza-ic"), dugmeler = oge("div", "pd-riza-dugmeler");
    ic.appendChild(oge("p", "pd-riza-metin", m.metin));
    var tercih = oge("div", "pd-riza-tercih");
    tercih.hidden = true;
    tercih.appendChild(oge("p", "", m.zorunlu));
    var etiket = oge("label"), kutu = oge("input");
    kutu.type = "checkbox";
    kutu.checked = oku() === true;  // ilk açılışta boş; sonradan açılınca kişinin kendi seçimi
    etiket.appendChild(kutu);
    etiket.appendChild(oge("span", "", m.analitik));
    tercih.appendChild(etiket);
    tercih.appendChild(dugme(m.kaydet, function () { sec(kutu.checked); }));
    var t = dugme(m.tercihler, function () { ayarla(tercih.hidden); });
    function ayarla(a) { tercih.hidden = !a; t.setAttribute("aria-expanded", String(a)); olc(); }
    dugmeler.appendChild(dugme(m.kabul, function () { sec(true); }));
    dugmeler.appendChild(dugme(m.reddet, function () { sec(false); }));
    dugmeler.appendChild(t);
    ic.appendChild(dugmeler);
    ic.appendChild(tercih);
    serit.appendChild(ic);
    document.body.insertBefore(serit, document.body.firstChild);  // akışın içinde, sayfanın başında: hiçbir şeyi örtmez
    ayarla(!!tercihle);
  }

  var secim = m ? oku() : false;
  if (secim === true) ac(); else kapat();
  if (m) {
    if (secim === null) goster(false);
    var dip = document.querySelector(".pd-dip-ic");
    if (dip) {
      var b = oge("button", "pd-riza-degistir", m.degistir);
      b.type = "button";
      b.addEventListener("click", function () { goster(true); window.scrollTo(0, 0); serit.querySelector("button").focus(); });
      dip.insertBefore(b, dip.querySelector(".pd-dip-sag"));
    }
    window.addEventListener("resize", olc);
  }

  document.addEventListener("click", function (e) {  // yalnız rıza varken: rızadan önceki dokunuş sıraya da girmez
    var a = acik && e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var h = a.getAttribute("href") || "";
    if (h.indexOf("/odam") !== -1) gtag("event", "click_start_chat", { link_url: h });
    else if (h.indexOf("alkimseven.com") !== -1) gtag("event", "click_alkimseven", { link_url: h });
  });
})();
