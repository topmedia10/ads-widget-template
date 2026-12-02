/* Google Ads RSA preview widget template, v1.1.0
 * Usage:
 *   <div id="ad-root"></div>
 *   <script src="https://cdn.jsdelivr.net/gh/topmedia10/ads-widget-template@v1.1.0/ads-widget.js"></script>
 *   <script>renderAd({ ...campaign data... })</script>
 * Contains no campaign data. All values are set with textContent or input values.
 * Edit mode: every field becomes an input; "send changes" puts only the changed
 * fields into the chat's message box through sendPrompt (the user presses send).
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
    ".aw-cnt{font-family:var(--font-mono,monospace);font-size:12px;color:var(--text-muted,#8f8e88);white-space:nowrap;direction:ltr;min-width:40px;text-align:left}" +
    ".aw-chips{display:flex;flex-wrap:wrap;gap:6px}" +
    ".aw-chip{background:var(--bg-neutral,#f1f0ec);border-radius:6px;padding:2px 10px;font-size:13px}" +
    ".aw-erow{display:flex;gap:8px;align-items:center;padding:3px 0}" +
    ".aw-in{flex:1;min-width:0;width:100%;font:inherit;font-size:13px;line-height:1.5;padding:5px 8px;border:0.5px solid var(--border-strong,#c9c7c0);border-radius:6px;background:var(--surface-1,#fff);color:inherit;direction:rtl;resize:vertical}" +
    ".aw-in.ch{border-color:var(--border-accent,#1a73e8);box-shadow:0 0 0 1px var(--border-accent,#1a73e8)}" +
    ".aw-in.ov{border-color:var(--border-danger,#c5221f);box-shadow:0 0 0 1px var(--border-danger,#c5221f)}" +
    ".aw-sub{font-size:12px;color:var(--text-muted,#8f8e88);margin:8px 0 2px}" +
    ".aw-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:1.25rem;padding-top:1rem;border-top:0.5px solid var(--border,#e4e2dc)}" +
    ".aw-msg{font-size:13px}" +
    ".aw-copy{width:100%;min-height:120px;margin-top:8px}";

  var LIMITS = { headline: 30, description: 90, callout: 25, path: 15, slTitle: 25, slDesc: 35 };

  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function len(s) { return Array.from(s || "").length; }
  function pick(a, k) { return a.slice().sort(function () { return Math.random() - 0.5; }).slice(0, k); }
  function icon(name) { var i = h("i", "ti ti-" + name); i.setAttribute("aria-hidden", "true"); return i; }
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function btn(iconName, label) { var b = h("button"); b.append(icon(iconName), " " + label); return b; }
  function setBtn(b, iconName, label) { b.replaceChildren(icon(iconName), " " + label); }
  function section(title, body) { var s = h("div"); s.append(h("p", "aw-lbl", title), body); return s; }

  window.renderAd = function (D, rootId) {
    var root = document.getElementById(rootId || "ad-root");
    if (!root || !D) return;
    if (!document.getElementById("aw-style")) {
      var st = h("style"); st.id = "aw-style"; st.textContent = CSS; document.head.append(st);
    }

    var O = clone(D);
    ["headlines", "descriptions", "callouts", "sitelinks", "paths", "keywords"].forEach(function (k) { if (!O[k]) O[k] = []; });
    var S = clone(O);
    var editing = false, mobile = false;

    /* fields: one list of everything editable, used by edit mode, limits and the diff */
    function fields() {
      var f = [];
      f.push({ label: "שם העסק", get: function () { return S.business; }, orig: O.business, set: function (v) { S.business = v; } });
      f.push({ label: "טלפון", get: function () { return S.phone; }, orig: O.phone, set: function (v) { S.phone = v; } });
      S.paths.forEach(function (_, i) {
        f.push({ group: "paths", label: "נתיב " + (i + 1), max: LIMITS.path, get: function () { return S.paths[i]; }, orig: O.paths[i], set: function (v) { S.paths[i] = v; } });
      });
      S.headlines.forEach(function (_, i) {
        f.push({ group: "headlines", label: "כותרת " + (i + 1), max: LIMITS.headline, get: function () { return S.headlines[i]; }, orig: O.headlines[i], set: function (v) { S.headlines[i] = v; } });
      });
      S.descriptions.forEach(function (_, i) {
        f.push({ group: "descriptions", multi: true, label: "תיאור " + (i + 1), max: LIMITS.description, get: function () { return S.descriptions[i]; }, orig: O.descriptions[i], set: function (v) { S.descriptions[i] = v; } });
      });
      S.callouts.forEach(function (_, i) {
        f.push({ group: "callouts", label: "יתרון " + (i + 1), max: LIMITS.callout, get: function () { return S.callouts[i]; }, orig: O.callouts[i], set: function (v) { S.callouts[i] = v; } });
      });
      S.sitelinks.forEach(function (s, i) {
        f.push({ group: "sitelinks", sl: i, label: "קישור אתר " + (i + 1) + " – כותרת", max: LIMITS.slTitle, get: function () { return S.sitelinks[i].title; }, orig: O.sitelinks[i].title, set: function (v) { S.sitelinks[i].title = v; } });
        f.push({ group: "sitelinks", sl: i, label: "קישור אתר " + (i + 1) + " – תיאור", max: LIMITS.slDesc, get: function () { return S.sitelinks[i].desc1; }, orig: O.sitelinks[i].desc1, set: function (v) { S.sitelinks[i].desc1 = v; } });
      });
      return f;
    }
    function overCount() { return fields().filter(function (x) { return x.max && len(x.get()) > x.max; }).length; }
    function changes() { return fields().filter(function (x) { return (x.get() || "") !== (x.orig || ""); }); }

    /* skeleton */
    var wrap = h("div", "aw");
    var bar = h("div", "aw-bar");
    var shuffleB = btn("refresh", "צירוף אחר");
    var deviceB = btn("device-mobile", "תצוגת מובייל");
    var editB = btn("pencil", "מצב עריכה");
    var meta = h("span", "aw-meta");
    bar.append(shuffleB, deviceB, editB, meta);

    var serp = h("div", "aw-serp");
    var top = h("div", "aw-top"), fav = h("div", "aw-fav"); fav.append(icon("key"));
    var who = h("div"), line1 = h("div"), bizEl = h("span"), urlEl = h("div", "aw-url");
    var sp = h("b", null, "ממומן"); sp.style.fontWeight = "500";
    line1.append(sp, " · ", bizEl);
    who.append(line1, urlEl);
    top.append(fav, who);
    var hl = h("div", "aw-hl"), ds = h("div", "aw-ds"), co = h("div", "aw-co"), sls = h("div");
    var ph = h("div", "aw-ph"), phEl = h("span"); phEl.style.direction = "ltr"; ph.append(icon("phone"), phEl);
    serp.append(top, hl, ds, co, sls, ph);

    var grid = h("div", "aw-grid");
    var actions = h("div", "aw-actions");
    var sendB = btn("send", "שלח שינויים לצ'אט ↗");
    var cancelB = btn("arrow-back-up", "בטל שינויים");
    var msg = h("span", "aw-msg");
    actions.append(sendB, cancelB, msg);
    actions.style.display = "none";
    var copyBox = h("div");

    wrap.append(bar, serp, grid, actions, copyBox);
    root.replaceChildren(wrap);

    /* preview */
    var shown = { h: [0, 1, 2], d: [0, 1], c: [0, 1, 2, 3] };
    function idx(n, k, random) {
      var a = []; for (var i = 0; i < n; i++) a.push(i);
      return random ? pick(a, k) : a.slice(0, k);
    }
    function paintAd() {
      hl.textContent = shown.h.map(function (i) { return S.headlines[i]; }).filter(Boolean).join(" | ");
      ds.textContent = shown.d.map(function (i) { return S.descriptions[i]; }).filter(Boolean).join(" ");
      co.textContent = shown.c.map(function (i) { return S.callouts[i]; }).filter(Boolean).join(" · ");
    }
    function paintPreview() {
      bizEl.textContent = S.business || "";
      urlEl.textContent = [S.domain].concat(S.paths).join(" › ");
      phEl.textContent = S.phone || "";
      sls.replaceChildren.apply(sls, S.sitelinks.map(function (s) {
        var x = h("div", "aw-sl"); x.append(h("b", null, s.title), h("span", null, s.desc1)); return x;
      }));
      paintAd();
    }
    function paintMeta() {
      var issues = [];
      if (S.headlines.length !== 15) issues.push(S.headlines.length + " כותרות במקום 15");
      if (S.descriptions.length !== 4) issues.push(S.descriptions.length + " תיאורים במקום 4");
      var o = overCount();
      if (o) issues.push(o + " שורות חורגות");
      var n = changes().length;
      meta.textContent = (S.client || "") + " · " + (S.campaign || "") + " · ";
      meta.append(h("span", issues.length ? "aw-bad" : "aw-ok", issues.length ? issues.join(", ") : "הכול בתוך המגבלות"));
      if (n) meta.append(" · " + n + " שינויים");
    }

    /* lists: read-only rows, or inputs in edit mode */
    function viewRows(group) {
      var box = h("div");
      fields().filter(function (x) { return x.group === group; }).forEach(function (x) {
        var v = x.get(), n = len(v), r = h("div", "aw-row"), c = h("span", "aw-cnt", n + "/" + x.max);
        if (n > x.max) c.className += " aw-bad";
        r.append(h("span", null, v), c);
        box.append(r);
      });
      return box;
    }
    function editInput(x) {
      var r = h("div", "aw-erow");
      var inp = h(x.multi ? "textarea" : "input", "aw-in");
      if (x.multi) inp.rows = 2;
      inp.value = x.get() || "";
      inp.setAttribute("aria-label", x.label);
      var c = h("span", "aw-cnt");
      function mark() {
        var v = inp.value, n = len(v);
        if (x.max) { c.textContent = n + "/" + x.max; c.className = "aw-cnt" + (n > x.max ? " aw-bad" : ""); }
        inp.classList.toggle("ov", !!x.max && n > x.max);
        inp.classList.toggle("ch", v !== (x.orig || "") && !(x.max && n > x.max));
      }
      inp.oninput = function () { x.set(inp.value); mark(); paintPreview(); paintMeta(); msg.textContent = ""; };
      mark();
      r.append(inp);
      if (x.max) r.append(c);
      return r;
    }
    function editRows(group) {
      var box = h("div");
      var last = null;
      fields().filter(function (x) { return x.group === group; }).forEach(function (x) {
        if (group === "sitelinks" && x.sl !== last) { box.append(h("p", "aw-sub", "קישור אתר " + (x.sl + 1))); last = x.sl; }
        box.append(editInput(x));
      });
      return box;
    }
    function paintLists() {
      var rows = editing ? editRows : viewRows;
      var left = h("div"), right = h("div");
      left.append(section("כותרות (15, עד 30 תווים)", rows("headlines")));
      right.append(section("תיאורים (4, עד 90 תווים)", rows("descriptions")));
      var cs = section("יתרונות (עד 25 תווים)", rows("callouts")); cs.style.marginTop = "1rem"; right.append(cs);
      if (editing) {
        var basics = h("div");
        fields().filter(function (x) { return !x.group; }).forEach(function (x) { basics.append(h("p", "aw-sub", x.label), editInput(x)); });
        var bs = section("פרטי העסק", basics); bs.style.marginTop = "1rem"; right.append(bs);
        var ps = section("נתיב תצוגה (עד 15 תווים)", editRows("paths")); ps.style.marginTop = "1rem"; right.append(ps);
        var ss = section("קישורי אתר (כותרת 25, תיאור 35)", editRows("sitelinks")); ss.style.marginTop = "1rem"; left.append(ss);
      } else if (S.keywords.length) {
        var chips = h("div", "aw-chips"); S.keywords.forEach(function (k) { chips.append(h("span", "aw-chip", k)); });
        var ks = section("מילות מפתח", chips); ks.style.marginTop = "1rem"; left.append(ks);
      }
      grid.replaceChildren(left, right);
    }

    function setEditing(on) {
      editing = on;
      setBtn(editB, on ? "eye" : "pencil", on ? "סיום עריכה" : "מצב עריכה");
      actions.style.display = (on || changes().length) ? "flex" : "none";
      paintLists();
    }

    /* message for the chat */
    function buildMessage(list) {
      var lines = ["עדכן קמפיין: " + (O.client || "") + " · " + (O.campaign || "")];
      list.forEach(function (x) { lines.push("- " + x.label + ": \"" + (x.orig || "") + "\" ← \"" + (x.get() || "") + "\""); });
      return lines.join("\n");
    }

    shuffleB.onclick = function () {
      shown = { h: idx(S.headlines.length, 3, true), d: idx(S.descriptions.length, 2, true), c: idx(S.callouts.length, 4, true) };
      paintAd();
    };
    deviceB.onclick = function () {
      mobile = !mobile;
      serp.classList.toggle("m", mobile);
      setBtn(deviceB, mobile ? "device-desktop" : "device-mobile", mobile ? "תצוגת מחשב" : "תצוגת מובייל");
    };
    editB.onclick = function () { setEditing(!editing); };
    cancelB.onclick = function () {
      S = clone(O); copyBox.replaceChildren(); msg.textContent = "";
      paintPreview(); paintMeta(); setEditing(false);
    };
    sendB.onclick = function () {
      copyBox.replaceChildren();
      var list = changes();
      if (!list.length) { msg.className = "aw-msg aw-bad"; msg.textContent = "עדיין לא שיניתם אף שדה."; return; }
      if (overCount()) { msg.className = "aw-msg aw-bad"; msg.textContent = "יש שורות שחורגות מהמגבלה. קצרו אותן לפני השליחה."; return; }
      var text = buildMessage(list);
      var fn = typeof window.sendPrompt === "function" ? window.sendPrompt : null;
      if (fn) {
        fn(text);
        msg.className = "aw-msg aw-ok";
        msg.textContent = list.length + " שינויים הועברו לתיבת ההודעה. לחצו שלח.";
      } else {
        msg.className = "aw-msg aw-bad";
        msg.textContent = "אין כאן חיבור לצ'אט. העתיקו את הטקסט:";
        var ta = h("textarea", "aw-in aw-copy"); ta.value = text; ta.readOnly = true; copyBox.append(ta);
      }
    };

    paintPreview();
    paintMeta();
    paintLists();
  };
})();
