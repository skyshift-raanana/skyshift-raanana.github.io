// תמונת המסך האחרונה מוצגת מיד, עד שהממשק החי מוכן (הקובץ משותף ל-m.html ול-ij.html)
function sjInstant(k, frame) {
  var KEY = "sjsnap_" + k, ov = null, pill = null, t0 = Date.now();
  function hide() { if (ov) { ov.remove(); ov = null; } if (pill) { pill.remove(); pill = null; } }
  try {
    var s = JSON.parse(localStorage.getItem(KEY) || "null");
    if (s && s.h && Date.now() - s.t < 7 * 864e5) {
      ov = document.createElement("iframe"); ov.setAttribute("sandbox", ""); ov.setAttribute("aria-hidden", "true"); ov.tabIndex = -1; ov.srcdoc = s.h;
      ov.style.cssText = "position:fixed;top:0;left:0;right:0;width:100%;height:calc(100% - 26px);border:0;background:#f4f6f8;z-index:5";
      pill = document.createElement("div"); pill.setAttribute("role", "status"); pill.textContent = "מתעדכן… אפשר לגלול, הלחיצות ייפתחו עוד רגע";
      pill.style.cssText = "position:fixed;bottom:38px;left:50%;transform:translateX(-50%);z-index:6;background:#ffc20f;color:#0f1419;border-radius:99px;padding:7px 16px;font-size:13px;font-weight:bold;white-space:nowrap;box-shadow:0 2px 10px rgba(0,0,0,.35)";
      document.body.appendChild(ov); document.body.appendChild(pill);
      setTimeout(hide, 20000);
    }
  } catch (e) {}
  window.addEventListener("message", function (ev) {
    try {
      if (!/\.googleusercontent\.com$/.test(new URL(ev.origin).hostname)) return;
      var d = ev.data || {}; if (d.sjk !== k) return;
      if (d.sjready) { hide(); if (d.sjready === "gate") localStorage.removeItem(KEY); }
      if (typeof d.sjsnap === "string" && d.sjsnap.length < 900000) { try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), h: d.sjsnap })); } catch (e) { localStorage.removeItem(KEY); } }
    } catch (e) {}
  });
}
