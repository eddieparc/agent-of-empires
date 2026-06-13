(function () {
  try {
    var lng = localStorage.getItem("aoe-language");
    if (lng !== "ko" && lng !== "en") lng = "ko";
    document.documentElement.lang = lng;
    window.__AOE_LNG__ = lng;
  } catch (e) {
    document.documentElement.lang = "ko";
    window.__AOE_LNG__ = "ko";
  }
})();
