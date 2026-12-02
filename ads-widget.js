/* Google Ads RSA preview widget template.
 * Usage:
 *   <div id="ad-root"></div>
 *   <script src="https://cdn.jsdelivr.net/gh/topmedia10/ads-widget-template@v1.0.0/ads-widget.js"></script>
 *   <script>renderAd({ ...campaign data... })</script>
 * Contains no campaign data. All values are set with textContent.
 */
(function () {
  var CSS =
    ".aw{direction:rtl;text-align:right;padding:1rem 0;font-size:14px;color:var(--text-primary,#1f1f1e)}" +
    ".aw-bar{display:flex;gap:8px;margin:0 0 1rem;flex-wrap:wrap;align-items:center}" +
    ".aw-meta{font-size:13px;color:var(--text-secondary,#6b6a66);margin-right:auto}" +
    ".aw-ok{color:var(--text-success,#137333)}.aw-bad{color:var(--text-danger,#c5221f)}" +
    ".aw-serp{background:var(--surface-2,#fff);border:0.5px solid var(--border,#e4e2dc);border-radius:12px;padding:1rem 1.25rem;margin:0 auto;max-width:640px}" +
    ".aw-serp.m{max-width:380px}" +
    ".aw-top{display:flex;align-items:center;gap:10px;margin-bottom:6px}" +
    ".aw-fav{width:28px;height:28px;border-radius:50%;background:var(--bg-accent,#e8f0fe);color:var(--text-accent,#1a0dab);display:flex;align-items:center;justify-content:center;font-size:16px}" +
    ".aw-url{font-size:12px;color:var(--text-secondary,#6b6a66)}" +
    ".aw-hl{font-size:20px;line-height:1.35;color:var(--text-accent,#1a0dab);margin:4px 0 6px}" +
    ".aw-ds,.aw-co{font-size:14px;line-height:1.6;color:var(--text-secondary,#6b6a66)}" +
    ".aw-sl{border-top:0.5px solid var(--border,#e4e2dc);padding:7px 0}" +
    ".aw-sl b{display:block;font-weight:400;color:var(--text-accent,#1a0dab);font-size:15px}" +
    ".aw-sl span{font-size:13px;color:var(--text-secondary,#6b6a66)}" +
    ".aw-ph{border-top:0.5px solid var(--border,#e4e2dc);padding-top:10px;color:var(--text-accent,#1a0dab);display:flex;gap:8px}" +
    ".aw-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem;margin-top:1.5rem}" +
    ".aw-lbl{font-size:13px;color:var(--text-secondary,#6b6a66);margin:0 0 6px}" +
    ".aw-row{display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:0.5px solid var(--border,#e4e2dc);font-size:13px}" +
    ".aw-cnt{font-family:var(--font-mono,monospace);font-size:12px;color:var(--text-muted,#8f8e88);white-space:nowrap;direction:ltr}" +
    ".aw-chips{display:flex;flex-wrap:wrap;gap:6px}" +
    ".aw-chip{background:var(--bg-neutral,#f1f0ec);border-radius:6px;padding:2px 10px;font-size:13px}";

  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function len(s) { return Array.from(s || "").length; }
  function pick(a, k) { return a.slice().sort(function () { return Math.random() - 0.5; }).slice(0, k); }
  function icon(name) { var i = h("i", "ti ti-" + name); i.setAttribute("aria-hidden", "true"); return i; }

  function rows(items, max, state) {
    var box = h("div");
    items.forEach(function (t) {
      var n = len(t), r = h("div", "aw-row"), c = h("span", "aw-cnt", n + "/" + max);
      if (n > max) { c.className += " aw-bad"; state.over++; }
      r.append(h("span", null, t), c);
      box.append(r);
    });
    return box;
  }

  function section(title, body) {
    var s = h("div");
    s.append(h("p", "aw-lbl", title), body);
    return s;
  }

  window.renderAd = function (D, rootId) {
    var root = document.getElementById(rootId || "ad-root");
    if (!root || !D) return;
    if (!document.getElementById("aw-style")) {
      var st = h("style"); st.id = "aw-style"; st.textContent = CSS; document.head.append(st);
    }
    var state = { over: 0 }, mobile = false;
    var wrap = h("div", "aw");

    var bar = h("div", "aw-bar");
    var shuffle = h("button"); shuffle.append(icon("refresh"), " צירוף אחר");
    var device = h("button"); device.append(icon("device-mobile"), " תצוגת מובייל");
    var meta = h("span", "aw-meta");
    bar.append(shuffle, device, meta);

    var serp = h("div", "aw-serp");
    var top = h("div", "aw-top"), fav = h("div", "aw-fav"); fav.append(icon("key"));
    var who = h("div"), line1 = h("div");
    var sp = h("b", null, "ממומן"); sp.style.fontWeight = "500";
    line1.append(sp, " · " + (D.business || ""));
    who.append(line1, h("div", "aw-url", [D.domain].concat(D.paths || []).join(" › ")));
    top.append(fav, who);
    var hl = h("div", "aw-hl"), ds = h("div", "aw-ds"), co = h("div", "aw-co");
    var sls = h("div");
    (D.sitelinks || []).forEach(function (s) {
      var x = h("div", "aw-sl"); x.append(h("b", null, s.title), h("span", null, s.desc1)); sls.append(x);
    });
    var ph = h("div", "aw-ph"); ph.append(icon("phone"), h("span", null, D.phone || "")); ph.lastChild.style.direction = "ltr";
    serp.append(top, hl, ds, co, sls, ph);

    var grid = h("div", "aw-grid");
    var left = h("div"), right = h("div");
    left.append(section("כותרות (15, עד 30 תווים)", rows(D.headlines || [], 30, state)));
    right.append(section("תיאורים (4, עד 90 תווים)", rows(D.descriptions || [], 90, state)));
    var cs = section("יתרונות (עד 25 תווים)", rows(D.callouts || [], 25, state)); cs.style.marginTop = "1rem"; right.append(cs);
    if (D.keywords && D.keywords.length) {
      var chips = h("div", "aw-chips"); D.keywords.forEach(function (k) { chips.append(h("span", "aw-chip", k)); });
      var ks = section("מילות מפתח", chips); ks.style.marginTop = "1rem"; left.append(ks);
    }
    grid.append(left, right);

    var issues = [];
    if ((D.headlines || []).length !== 15) issues.push((D.headlines || []).length + " כותרות במקום 15");
    if ((D.descriptions || []).length !== 4) issues.push((D.descriptions || []).length + " תיאורים במקום 4");
    if (state.over) issues.push(state.over + " שורות חורגות");
    meta.textContent = (D.client || "") + " · " + (D.campaign || "") + " · ";
    meta.append(h("span", issues.length ? "aw-bad" : "aw-ok", issues.length ? issues.join(", ") : "הכול בתוך המגבלות"));

    function ad(first) {
      hl.textContent = (first ? D.headlines.slice(0, 3) : pick(D.headlines, 3)).join(" | ");
      ds.textContent = (first ? D.descriptions.slice(0, 2) : pick(D.descriptions, 2)).join(" ");
      co.textContent = (first ? (D.callouts || []).slice(0, 4) : pick(D.callouts || [], 4)).join(" · ");
    }
    ad(true);
    shuffle.onclick = function () { ad(false); };
    device.onclick = function () {
      mobile = !mobile;
      serp.classList.toggle("m", mobile);
      device.replaceChildren(icon(mobile ? "device-desktop" : "device-mobile"), mobile ? " תצוגת מחשב" : " תצוגת מובייל");
    };

    wrap.append(bar, serp, grid);
    root.replaceChildren(wrap);
  };
})();
