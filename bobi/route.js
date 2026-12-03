/* Bobi bio-link yonlendirme mantigi. Harici betik yok, izleyici yok.
   route(ua, platform, touchPoints, search) -> {s, url|null}  (url null = masaustu: sayfayi goster) */
(function (root) {
  var PLAY = "https://play.google.com/store/apps/details?id=com.yabugames.bobi";
  var APPLE = "https://apps.apple.com/app/id6841087862";
  function source(search) {
    var m = /[?&]s=([^&#]*)/.exec(search || "");
    var v = m ? decodeURIComponent(m[1]).toLowerCase() : "";
    return v === "tt" || v === "ig" || v === "yt" ? v : "web";
  }
  function playUrl(s) {
    return PLAY + "&referrer=utm_source%3D" + s + "%26utm_medium%3Dsocial%26utm_campaign%3Dbio";
  }
  function route(ua, platform, touchPoints, search) {
    var s = source(search);
    ua = ua || "";
    if (/android/i.test(ua)) return { s: s, url: playUrl(s), os: "android" };
    var ios = /iPhone|iPad|iPod/i.test(ua) || (platform === "MacIntel" && touchPoints > 1);
    if (ios) return { s: s, url: APPLE, os: "ios" };
    return { s: s, url: null, os: "web" };
  }
  var api = { route: route, playUrl: playUrl, source: source, APPLE: APPLE };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.BobiRoute = api;
})(this);
