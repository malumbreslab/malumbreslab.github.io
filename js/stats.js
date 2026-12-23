// Basic visit statistics with GoatCounter: no cookies, nothing stored in the visitor's browser, so no banner.
// Nothing is loaded until CODE is set, and only visits to the live domain are counted.
(() => {
  const CODE = "malumbreslab"; // dashboard: https://malumbreslab.goatcounter.com
  const LIVE = ["malumbreslab.org", "www.malumbreslab.org"];
  // The classifier runs in a frame inside its page: the outer page is the one counted.
  if (!CODE || window.top !== window.self || !LIVE.includes(location.hostname)) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = "https://" + CODE + ".goatcounter.com/count";
  document.head.append(s);
})();
