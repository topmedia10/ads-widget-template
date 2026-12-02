/* Google Ads RSA preview widget template, v1.6.0
 * Usage:
 *   <div id="ad-root"></div>
 *   <script src="https://cdn.jsdelivr.net/gh/topmedia10/ads-widget-template@v1.6.0/ads-widget.js"></script>
 *   <script>renderAd({ ...campaign data... })</script>
 * Contains no campaign data. All values are set with textContent or input values.
 * A headline or description is a string, or { text, pin } (pin: 1-3 for headlines, 1-2 for descriptions).
 * Edit mode: inputs with counts, Google's pin menu, and Google's "{" menu for
 * {KeyWord:default}, {COUNTDOWN(yyyy-MM-dd HH:mm:ss,days)} and {LOCATION(City):default}.
 * "Send changes" puts only the changed fields into the chat's message box through sendPrompt.
 */
(function () {
  var CSS =
    ".aw{direction:rtl;text-align:right;padding:1rem 0;font-size:14px;color:var(--text-primary,#1f1f1e)}" +
    ".aw-bar{display:flex;gap:8px;margin:0 0 1rem;flex-wrap:wrap;align-items:center}" +
    ".aw-meta{font-size:13px;color:var(--text-secondary,#6b6a66);margin-right:auto}" +
    ".aw-ok{color:var(--text-success,#137333)}.aw-bad{color:var(--text-danger,#c5221f)}" +
    ".aw-serp{background:var(--surface-2,#fff);border:0.5px solid var(--border,#e4e2dc);border-radius:12px;padding:1rem 1.25rem;margin:0 auto;max-width:640px}" +
    ".aw-main{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,360px);gap:1.5rem;align-items:start}" +
    ".aw-pv{position:sticky;top:8px}" +
    ".aw-pv .aw-serp{max-width:none}" +
    ".aw-fields>div+div{margin-top:1.25rem}" +
    ".aw-fields{max-height:620px;overflow-y:auto;overscroll-behavior:contain;padding-left:10px;scrollbar-width:thin}" +
    "@media (max-width:640px){.aw-main{grid-template-columns:minmax(0,1fr)}.aw-pv{position:static;order:-1}.aw-fields{max-height:none;overflow:visible;padding-left:0}}" +
    ".aw-top{display:flex;align-items:center;gap:10px;margin-bottom:6px}" +
    ".aw-fav{width:28px;height:28px;border-radius:50%;background:var(--bg-accent,#e8f0fe);color:var(--text-accent,#1a0dab);display:flex;align-items:center;justify-content:center;font-size:16px}" +
    ".aw-url{font-size:12px;color:var(--text-secondary,#6b6a66)}" +
    ".aw-hl{font-size:20px;line-height:1.35;color:var(--text-accent,#1a0dab);margin:4px 0 6px}" +
    ".aw-ds,.aw-co{font-size:14px;line-height:1.6;color:var(--text-secondary,#6b6a66)}" +
    ".aw-dyn{border-bottom:1px dashed currentColor}" +
    ".aw-sl{border-top:0.5px solid var(--border,#e4e2dc);padding:7px 0}" +
    ".aw-sl b{display:block;font-weight:400;color:var(--text-accent,#1a0dab);font-size:15px}" +
    ".aw-sl span{font-size:13px;color:var(--text-secondary,#6b6a66)}" +
    ".aw-ph{border-top:0.5px solid var(--border,#e4e2dc);padding-top:10px;color:var(--text-accent,#1a0dab);display:flex;gap:8px}" +
    ".aw-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem;margin-top:1.5rem}" +
    ".aw .aw-lbl{font-size:13px;font-weight:500;color:var(--text-secondary,#6b6a66);margin:0 0 8px}" +
    ".aw .aw-row{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:0.5px solid var(--border,#e4e2dc);font-size:13px}" +
    ".aw .aw-tag{display:inline-flex;align-items:center;gap:2px;font-size:12px;color:var(--text-accent,#1a73e8);white-space:nowrap}" +
    ".aw .aw-tag svg{width:13px;height:13px;fill:currentColor}" +
    ".aw .aw-fields>div+div{margin-top:12px}" +
    ".aw .aw-card{background:var(--surface-1,#fff);border:0.5px solid var(--border-strong,rgba(127,127,127,.28));border-radius:12px;padding:0 16px 8px}" +
    ".aw .aw-chead{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;padding:14px 0 12px;cursor:pointer;color:var(--text-primary,#1f1f1e)}" +
    ".aw .aw-chead:focus-visible{outline:2px solid var(--border-accent,#378add);outline-offset:2px;border-radius:6px}" +
    ".aw .aw-chead svg{width:20px;height:20px;fill:currentColor;flex:none}" +
    ".aw .aw-ctitle{font-size:15px;font-weight:500}" +
    ".aw .aw-cnum{font-size:15px;color:var(--text-secondary,#6b6a66);font-variant-numeric:tabular-nums}" +
    ".aw .aw-chev{margin-right:auto;color:var(--text-secondary,#6b6a66);display:flex}" +
    ".aw .aw-card.closed .aw-cbody{display:none}" +
    ".aw .aw-field{margin:0 0 10px}" +
    ".aw .aw-box{display:flex;align-items:center;gap:6px;min-height:46px;padding:0 14px 0 8px;background:transparent;border:1px solid var(--border-stronger,rgba(127,127,127,.45));border-radius:6px;transition:border-color .15s,box-shadow .15s}" +
    ".aw .aw-box:hover{border-color:var(--text-secondary,#6b6a66)}" +
    ".aw .aw-box:focus-within{border-color:var(--border-accent,#378add);box-shadow:inset 0 0 0 1px var(--border-accent,#378add)}" +
    ".aw .aw-box.ov,.aw .aw-box.ov:hover{border-color:var(--border-danger,#e24b4a)}" +
    ".aw .aw-box.ov:focus-within{box-shadow:inset 0 0 0 1px var(--border-danger,#e24b4a)}" +
    ".aw .aw-box.multi{align-items:flex-start}" +
    ".aw .aw-in{all:unset;flex:1;min-width:0;display:block;box-sizing:border-box;font:inherit;font-size:14px;line-height:21px;color:var(--text-primary,#1f1f1e);padding:12px 0;direction:rtl;text-align:right;white-space:pre-wrap;overflow-wrap:anywhere;cursor:text}" +
    ".aw .aw-in::placeholder{color:var(--text-muted,#8f8e88)}" +
    ".aw textarea.aw-in{overflow:hidden;resize:none}" +
    ".aw .aw-end{flex:none;display:flex;align-items:center}" +
    ".aw .aw-box.multi .aw-end{padding-top:12px}" +
    ".aw .aw-pin{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:4px;padding:2px 4px;cursor:pointer;color:var(--text-secondary,#6b6a66);font-size:14px;line-height:1;opacity:0;border-radius:4px;transition:opacity .15s,color .15s}" +
    ".aw .aw-box:hover .aw-pin,.aw .aw-box:focus-within .aw-pin,.aw .aw-pin:focus-visible{opacity:1}" +
    "@media (hover:none){.aw .aw-pin{opacity:.6}}" +
    ".aw .aw-pin:hover{color:var(--text-primary,#1f1f1e)}" +
    ".aw .aw-pin.on{opacity:1;color:var(--text-accent,#378add)}" +
    ".aw .aw-pin:focus-visible{outline:2px solid var(--border-accent,#378add);outline-offset:1px}" +
    ".aw .aw-pin svg{width:16px;height:16px;fill:currentColor;display:block}" +
    ".aw .aw-help{display:flex;align-items:flex-start;gap:12px;padding:5px 14px 0;font-size:12px;line-height:1.4;color:var(--text-muted,#8f8e88)}" +
    ".aw .aw-help .bad{color:var(--text-danger,#e24b4a)}" +
    ".aw .aw-cnt{margin-right:auto;flex:none;direction:ltr;white-space:nowrap;font-variant-numeric:tabular-nums}" +
    ".aw .aw-box.ch+.aw-help .aw-cnt{color:var(--text-accent,#378add)}" +
    ".aw .aw-box.ov+.aw-help .aw-cnt{color:var(--text-danger,#e24b4a)}" +
    ".aw .aw-err{font-size:12px;color:var(--text-danger,#e24b4a);margin:8px 0 0}" +
    ".aw .aw-err:empty{display:none}" +
    ".aw .aw-sub{font-size:12px;color:var(--text-muted,#8f8e88);margin:12px 0 6px}" +
    ".aw .aw-hint{font-size:12px;color:var(--text-muted,#8f8e88);margin:-4px 0 12px}" +
    ".aw .aw-pop{margin:6px 0 10px;max-width:360px;padding:4px;background:var(--surface-popover,var(--surface-2,#fff));border:0.5px solid var(--border-strong,rgba(127,127,127,.28));border-radius:10px;box-shadow:var(--shadow-popover,0 8px 24px rgba(0,0,0,.18))}" +
    ".aw .aw-opt{all:unset;box-sizing:border-box;display:block;width:100%;padding:8px 10px;border-radius:6px;text-align:right;font-size:13px;line-height:1.4;color:var(--text-primary,#1f1f1e);cursor:pointer}" +
    ".aw .aw-opt:hover,.aw .aw-opt:focus-visible{background:var(--fill-ghost-hover,rgba(127,127,127,.12))}" +
    ".aw .aw-opt.sel{color:var(--text-accent,#378add)}" +
    ".aw .aw-opt small{display:block;margin-top:2px;font-size:12px;color:var(--text-secondary,#6b6a66)}" +
    ".aw .aw-dlg{padding:8px 10px}" +
    ".aw .aw-syn{font-size:12px;color:var(--text-secondary,#6b6a66);margin:0 0 4px}" +
    ".aw .aw-syn code{direction:ltr;unicode-bidi:isolate;font-family:var(--font-mono,monospace)}" +
    ".aw .aw-desc{font-size:12px;color:var(--text-secondary,#6b6a66);margin:0 0 4px;padding-bottom:10px;border-bottom:0.5px solid var(--border,#e4e2dc)}" +
    ".aw .aw-flbl{font-size:12px;color:var(--text-secondary,#6b6a66);margin:12px 0 6px}" +
    ".aw .aw-ctl{width:100%;box-sizing:border-box}" +
    ".aw .aw-dlg input[type=date],.aw .aw-dlg input[type=time],.aw .aw-dlg input[type=number]{direction:ltr;text-align:right}" +
    ".aw .aw-radio{display:flex;gap:8px;align-items:center;font-size:13px;margin:6px 0;cursor:pointer}" +
    ".aw .aw-radio input{margin:0;accent-color:var(--fill-accent,#378add)}" +
    ".aw .aw-dlg-actions{display:flex;gap:4px;margin-top:12px}" +
    ".aw .aw-link{all:unset;cursor:pointer;padding:6px 10px;border-radius:6px;font-size:13px;font-weight:500;color:var(--text-accent,#378add)}" +
    ".aw .aw-link:hover,.aw .aw-link:focus-visible{background:var(--fill-ghost-hover,rgba(127,127,127,.12))}" +
    ".aw .aw-link.muted{color:var(--text-secondary,#6b6a66)}" +
    ".aw .aw-fields{scrollbar-color:var(--border-strong,rgba(127,127,127,.3)) transparent}" +
    ".aw-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:1.25rem;padding-top:1rem;border-top:0.5px solid var(--border,#e4e2dc)}" +
    ".aw-msg{font-size:13px}" +
    ".aw-copy{width:100%;min-height:120px;margin-top:8px}";

  var LIMITS = { headline: 30, description: 90, callout: 25, path: 15, slTitle: 25, slDesc: 35 };
  var PIN_TEXT = ["הצגה בכל מיקום שהצמדתו בוטלה (מומלץ)", "הצגה רק במיקום 1", "הצגה רק במיקום 2", "הצגה רק במיקום 3"];
  var MSG_BRACE = "יש לוודא שלכל הסוגריים המסולסלים בתחביר הזה יש בני זוג פותחים/סוגרים מתאימים";
  var MSG_BAD = "התחביר לא תקין";
  var KW_CASES = [["KeyWord", "רישיות בכותרת"], ["Keyword", "רישיות במשפט"], ["keyword", "אותיות קטנות"]];
  var LOC_LEVELS = [["City", "עיר", "תל אביב"], ["State", "מחוז", "קליפורניה"], ["Country", "מדינה", "ישראל"]];

  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function len(s) { return Array.from(s || "").length; }
  function shuffle(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
  function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function icon(name) { var i = h("i", "ti ti-" + name); i.setAttribute("aria-hidden", "true"); return i; }
  function pinSvg() {
    var ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"), p = document.createElementNS(ns, "path");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    p.setAttribute("d", "M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z");
    s.append(p); return s;
  }
  var ICONS = {
    text: "M2.5 4v3h5v12h3V7h5V4h-13zm19 5h-9v3h3v7h3v-7h3V9z",
    up: "M12 8l-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z",
    down: "M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z",
    link: "M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z",
    check: "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
  };
  function svgIcon(name) {
    var ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"), p = document.createElementNS(ns, "path");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    p.setAttribute("d", ICONS[name]); s.append(p); return s;
  }
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function btn(iconName, label) { var b = h("button"); b.type = "button"; b.append(icon(iconName), " " + label); return b; }
  function setBtn(b, iconName, label) { b.replaceChildren(icon(iconName), " " + label); }
  function section(title, body) { var s = h("div"); s.append(h("p", "aw-lbl", title), body); return s; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function ymd(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }

  /* ---------- Google ad customizer syntax ---------- */
  function token(inner) {
    var m = /^(keyword|Keyword|KeyWord|KEYWord|KeyWORD|KEYWORD):([\s\S]*)$/.exec(inner);
    if (m) return { kind: "kw", cs: m[1], def: m[2], ok: m[2].trim() !== "" };
    m = /^(GLOBAL_)?COUNTDOWN\((\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})(?:,(\d+))?\)$/.exec(inner);
    if (m) {
      var end = new Date(+m[2], +m[3] - 1, +m[4], +m[5], +m[6], +m[7]);
      var ok = end.getMonth() === +m[3] - 1 && +m[5] < 24 && +m[6] < 60 && +m[7] < 60;
      return { kind: "cd", global: !!m[1], date: m[2] + "-" + m[3] + "-" + m[4], time: m[5] + ":" + m[6] + ":" + m[7], days: m[8] ? +m[8] : 5, end: end, ok: ok };
    }
    m = /^LOCATION\((City|State|Country)\)(?::([\s\S]*))?$/.exec(inner);
    if (m) return { kind: "loc", level: m[1], def: m[2] || "", ok: true };
    /* not valid, but recognisable enough to open the right dialog */
    if (/^(GLOBAL_)?COUNTDOWN/i.test(inner)) return { kind: "cd", ok: false, global: /^GLOBAL/i.test(inner) };
    if (/^LOCATION/i.test(inner)) return { kind: "loc", ok: false };
    if (/^key\s*word/i.test(inner)) { var c = inner.indexOf(":"); return { kind: "kw", ok: false, def: c >= 0 ? inner.slice(c + 1) : "" }; }
    return { kind: null, ok: false };
  }
  function balanced(s) {
    var d = 0;
    for (var i = 0; i < s.length; i++) {
      if (s[i] === "{") { d++; if (d > 1) return false; }
      else if (s[i] === "}") { d--; if (d < 0) return false; }
    }
    return d === 0;
  }
  /* the tokens of a text, with their positions */
  function tokens(s) {
    var out = [], re = /\{([^{}]*)\}/g, m;
    while ((m = re.exec(s || ""))) out.push({ start: m.index, end: m.index + m[0].length, raw: m[0], t: token(m[1]) });
    return out;
  }
  function syntaxError(s) {
    if (!balanced(s || "")) return MSG_BRACE;
    return tokens(s).some(function (x) { return !x.t.ok; }) ? MSG_BAD : "";
  }
  function caseWord(t, cs) {
    if (cs === "keyword") return t.toLowerCase();
    if (cs === "KeyWord") return t.replace(/(^|\s)(\S)/g, function (_, a, b) { return a + b.toUpperCase(); });
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  function countdownText(end) {
    var ms = end - Date.now();
    if (ms <= 0) return "הסתיים";
    var days = Math.floor(ms / 864e5);
    if (days >= 2) return days + " ימים";
    if (days === 1) return "יום אחד";
    var hrs = Math.floor(ms / 36e5);
    if (hrs >= 2) return hrs + " שעות";
    if (hrs === 1) return "שעה אחת";
    return Math.max(1, Math.floor(ms / 6e4)) + " דקות";
  }
  /* what the searcher sees: parts of plain text and inserted text */
  function parts(s) {
    s = s || "";
    if (!balanced(s)) return [{ text: s }];
    var out = [], at = 0;
    tokens(s).forEach(function (x) {
      if (x.start > at) out.push({ text: s.slice(at, x.start) });
      var t = x.t, shown = x.raw;
      if (t.ok && t.kind === "kw") shown = caseWord(t.def, t.cs);
      else if (t.ok && t.kind === "cd") shown = countdownText(t.end);
      else if (t.ok && t.kind === "loc") shown = t.def || "[" + LOC_LEVELS.filter(function (l) { return l[0] === t.level; })[0][1] + "]";
      out.push({ text: shown, dyn: true, raw: x.raw });
      at = x.end;
    });
    if (at < s.length) out.push({ text: s.slice(at) });
    return out;
  }
  function shownLength(s) { return parts(s).reduce(function (n, p) { return n + len(p.text); }, 0); }
  function paint(el, s) {
    parts(s).forEach(function (p) {
      if (!p.dyn) { el.append(p.text); return; }
      var sp = h("span", "aw-dyn", p.text); sp.title = p.raw; el.append(sp);
    });
  }
  function normalize(list) {
    var texts = [], pins = [];
    (list || []).forEach(function (x) {
      if (x && typeof x === "object") { texts.push(x.text || ""); pins.push(+x.pin || 0); }
      else { texts.push(x || ""); pins.push(0); }
    });
    return { texts: texts, pins: pins };
  }

  window.renderAd = function (D, rootId) {
    var root = document.getElementById(rootId || "ad-root");
    if (!root || !D) return;
    if (!document.getElementById("aw-style")) {
      var st = h("style"); st.id = "aw-style"; st.textContent = CSS; document.head.append(st);
    }

    var O = clone(D);
    ["callouts", "sitelinks", "paths"].forEach(function (k) { if (!O[k]) O[k] = []; });
    var hn = normalize(O.headlines), dn = normalize(O.descriptions);
    O.headlines = hn.texts; O.hPins = hn.pins;
    O.descriptions = dn.texts; O.dPins = dn.pins;
    var S = clone(O);
    var editing = true;
    var openPop = null;

    /* fields: everything editable, used by edit mode, limits and the diff */
    function fields() {
      var f = [];
      S.paths.forEach(function (_, i) {
        f.push({ group: "paths", label: "נתיב " + (i + 1), max: LIMITS.path, get: function () { return S.paths[i]; }, orig: O.paths[i], set: function (v) { S.paths[i] = v; } });
      });
      S.headlines.forEach(function (_, i) {
        f.push({ group: "headlines", custom: true, req: i < 3, ph: "כותרת", label: "כותרת " + (i + 1), max: LIMITS.headline, get: function () { return S.headlines[i]; }, orig: O.headlines[i], set: function (v) { S.headlines[i] = v; },
          pin: { max: 3, get: function () { return S.hPins[i]; }, orig: O.hPins[i], set: function (v) { S.hPins[i] = v; } } });
      });
      S.descriptions.forEach(function (_, i) {
        f.push({ group: "descriptions", custom: true, multi: true, req: i < 2, ph: "תיאור", label: "תיאור " + (i + 1), max: LIMITS.description, get: function () { return S.descriptions[i]; }, orig: O.descriptions[i], set: function (v) { S.descriptions[i] = v; },
          pin: { max: 2, get: function () { return S.dPins[i]; }, orig: O.dPins[i], set: function (v) { S.dPins[i] = v; } } });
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
    function lengthOf(x, v) { return x.custom ? shownLength(v) : len(v); }
    function errorOf(x, v) { return x.custom ? syntaxError(v) : ""; }
    function overCount() { return fields().filter(function (x) { return x.max && lengthOf(x, x.get()) > x.max; }).length; }
    function badCount() { return fields().filter(function (x) { return errorOf(x, x.get()); }).length; }
    function textChanged(x) { return (x.get() || "") !== (x.orig || ""); }
    function pinChanged(x) { return !!x.pin && (x.pin.get() || 0) !== (x.pin.orig || 0); }
    function changes() { return fields().filter(function (x) { return textChanged(x) || pinChanged(x); }); }

    /* skeleton */
    var wrap = h("div", "aw");
    var bar = h("div", "aw-bar");
    var shuffleB = btn("refresh", "צירוף אחר");
    var editB = btn("pencil", "מצב עריכה");
    var meta = h("span", "aw-meta");
    bar.append(shuffleB, editB, meta);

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

    var grid = h("div", "aw-fields");
    var pv = h("div", "aw-pv"); pv.append(serp);
    var main = h("div", "aw-main"); main.append(grid, pv);
    var actions = h("div", "aw-actions");
    var sendB = btn("send", "שלח שינויים לצ'אט ↗");
    var cancelB = btn("arrow-back-up", "בטל שינויים");
    var msg = h("span", "aw-msg");
    actions.append(sendB, cancelB, msg);
    actions.style.display = "none";
    var copyBox = h("div");

    wrap.append(bar, main, actions, copyBox);
    root.replaceChildren(wrap);

    /* preview: pinned lines take their position, the rest fill the others */
    var order = { h: range(S.headlines.length), d: range(S.descriptions.length), c: range(S.callouts.length) };
    function slots(texts, pins, n, ord) {
      var used = {}, out = [];
      for (var pos = 1; pos <= n; pos++) {
        var pinned = ord.filter(function (i) { return pins[i] === pos && texts[i] && !used[i]; });
        var cands = pinned.length ? pinned : ord.filter(function (i) { return !pins[i] && texts[i] && !used[i]; });
        if (cands.length) { used[cands[0]] = 1; out.push(cands[0]); }
      }
      return out;
    }
    function paintAd() {
      hl.replaceChildren();
      slots(S.headlines, S.hPins, 3, order.h).forEach(function (i, k) { if (k) hl.append(" | "); paint(hl, S.headlines[i]); });
      ds.replaceChildren();
      slots(S.descriptions, S.dPins, 2, order.d).forEach(function (i, k) { if (k) ds.append(" "); paint(ds, S.descriptions[i]); });
      co.textContent = order.c.slice(0, 4).map(function (i) { return S.callouts[i]; }).filter(Boolean).join(" · ");
    }
    function paintPreview() {
      bizEl.textContent = S.business || "";
      urlEl.textContent = [S.domain].concat(S.paths.filter(Boolean)).join(" › ");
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
      var o = overCount(), b = badCount();
      if (o) issues.push(o + " שורות חורגות");
      if (b) issues.push(b + " שורות עם תחביר שגוי");
      var n = changes().length;
      meta.textContent = (S.client || "") + " · " + (S.campaign || "") + " · ";
      meta.append(h("span", issues.length ? "aw-bad" : "aw-ok", issues.length ? issues.join(", ") : "הכול בתוך המגבלות"));
      if (n) meta.append(" · " + n + " שינויים");
      if (typeof paintCounts === "function") paintCounts();
    }
    function refresh() { paintPreview(); paintMeta(); msg.textContent = ""; }

    /* read-only lists: the text only, and where a line is pinned */
    function viewRows(group) {
      var box = h("div");
      fields().filter(function (x) { return x.group === group; }).forEach(function (x) {
        var r = h("div", "aw-row");
        r.append(h("span", null, x.get()));
        if (x.pin && x.pin.get()) { var t = h("span", "aw-tag"); t.title = PIN_TEXT[x.pin.get()]; t.append(pinSvg(), String(x.pin.get())); r.append(t); }
        box.append(r);
      });
      return box;
    }

    /* pop-ups under a field: one open at a time, closed by a click elsewhere or Escape */
    document.addEventListener("mousedown", function (e) {
      if (openPop && !openPop.field.contains(e.target)) closePop();
    });
    function closePop() { if (openPop) { openPop.el.remove(); openPop = null; } }
    function showPop(field, el) { closePop(); field.append(el); openPop = { field: field, el: el }; }

    function radio(name, value, label, checked) {
      var l = h("label", "aw-radio"), r = h("input");
      r.type = "radio"; r.name = name; r.value = value; r.checked = !!checked;
      l.append(r, h("span", null, label));
      return l;
    }
    function radioValue(box, name) { var r = box.querySelector("input[name='" + name + "']:checked"); return r ? r.value : ""; }
    function dialog(field, syntax, desc, build, onOk) {
      var pop = h("div", "aw-pop"), d = h("div", "aw-dlg");
      var syn = h("p", "aw-syn", "תחביר: "); syn.append(h("code", null, syntax));
      d.append(syn, h("p", "aw-desc", desc));
      var err = h("p", "aw-err");
      build(d);
      var acts = h("div", "aw-dlg-actions"), ok = h("button", "aw-link", "אישור"), no = h("button", "aw-link muted", "ביטול");
      ok.type = no.type = "button";
      ok.onclick = function () { var e = onOk(d); if (e) { err.textContent = e; return; } };
      no.onclick = closePop;
      acts.append(ok, no);
      d.append(err, acts);
      pop.append(d);
      showPop(field, pop);
      var first = d.querySelector("input[type=text],input[type=date]"); if (first) first.focus();
    }

    var uid = 0;
    function keywordDialog(field, t, put) {
      var n = "awkw" + (++uid);
      dialog(field, "{Keyword:default text}", "עדכון המודעות באופן אוטומטי כך שיכללו את מילות המפתח שגרמו להצגת המודעות.", function (d) {
        d.append(h("p", "aw-flbl", "טקסט ברירת מחדל"));
        var inp = h("input", "aw-ctl"); inp.type = "text"; inp.name = "def"; inp.value = (t && t.def) || ""; d.append(inp);
        d.append(h("p", "aw-flbl", "גודל אות"));
        var cs = t && t.cs ? (t.cs === "keyword" ? "keyword" : t.cs === "Keyword" ? "Keyword" : "KeyWord") : "Keyword";
        KW_CASES.forEach(function (c) { d.append(radio(n, c[0], c[1], c[0] === cs)); });
      }, function (d) {
        var def = d.querySelector("input[name=def]").value;
        if (!def.trim()) return "צריך טקסט ברירת מחדל.";
        if (/[{}]/.test(def)) return "בלי סוגריים מסולסלים בטקסט.";
        put("{" + radioValue(d, n) + ":" + def + "}");
      });
    }
    function countdownDialog(field, t, put) {
      var n = "awtz" + (++uid);
      var later = new Date(); later.setDate(later.getDate() + 7);
      var date = (t && t.date) || ymd(later), time = (t && t.time) || "00:00:00";
      dialog(field, "{COUNTDOWN(yyyy-MM-dd HH:mm:ss,daysBefore)}", "ספירה לאחור למועד מוגדר, בהתאמה לאזור הזמן של האדם שמבצע את החיפוש.", function (d) {
        d.append(h("p", "aw-flbl", "סיום הספירה לאחור"));
        var di = h("input", "aw-ctl"); di.type = "date"; di.name = "date"; di.value = date; d.append(di);
        var sel = h("select", "aw-ctl"); sel.name = "when"; sel.style.marginTop = "6px";
        [["00:00:00", "תחילת היום (00:00:00)"], ["23:59:59", "סוף היום (23:59:59)"], ["x", "שעה אחרת"]].forEach(function (o) {
          var op = h("option", null, o[1]); op.value = o[0]; sel.append(op);
        });
        var ti = h("input", "aw-ctl"); ti.type = "time"; ti.step = 1; ti.name = "time"; ti.value = time; ti.style.marginTop = "6px";
        sel.value = time === "00:00:00" || time === "23:59:59" ? time : "x";
        ti.style.display = sel.value === "x" ? "" : "none";
        sel.onchange = function () { ti.style.display = sel.value === "x" ? "" : "none"; };
        d.append(sel, ti);
        d.append(h("p", "aw-flbl", "תחילת הספירה לאחור (ימים לפני תאריך הסיום)"));
        var nd = h("input", "aw-ctl"); nd.type = "number"; nd.min = 1; nd.name = "days"; nd.value = (t && t.days) || 5; d.append(nd);
        d.append(h("p", "aw-flbl", "אזור זמן"));
        d.append(radio(n, "g", "אזור הזמן של החשבון", t && t.global), radio(n, "v", "אזור הזמן של הצופה במודעה", !(t && t.global)));
      }, function (d) {
        var dv = d.querySelector("input[name=date]").value;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dv)) return "צריך תאריך סיום.";
        var w = d.querySelector("select[name=when]").value;
        var tv = w === "x" ? d.querySelector("input[name=time]").value : w;
        if (/^\d{2}:\d{2}$/.test(tv)) tv += ":00";
        if (!/^\d{2}:\d{2}:\d{2}$/.test(tv)) return "צריך שעה.";
        var days = parseInt(d.querySelector("input[name=days]").value, 10);
        if (!(days >= 1)) return "מספר הימים צריך להיות 1 או יותר.";
        put("{" + (radioValue(d, n) === "g" ? "GLOBAL_" : "") + "COUNTDOWN(" + dv + " " + tv + "," + days + ")}");
      });
    }
    function locationDialog(field, t, put) {
      var n = "awloc" + (++uid);
      dialog(field, "{LOCATION(City):default text}", "המערכת משתמשת במיקומים מתוך הגדרות הטירגוט הגיאוגרפי שלך בקמפיין.", function (d) {
        d.append(h("p", "aw-flbl", "פורמט מיקום"));
        LOC_LEVELS.forEach(function (l) { d.append(radio(n, l[0], l[1] + " (דוגמה: " + l[2] + ")", l[0] === ((t && t.level) || "City"))); });
        d.append(h("p", "aw-flbl", "טקסט ברירת מחדל (לא חובה)"));
        var inp = h("input", "aw-ctl"); inp.type = "text"; inp.name = "def"; inp.value = (t && t.def) || ""; d.append(inp);
      }, function (d) {
        var def = d.querySelector("input[name=def]").value;
        if (/[{}]/.test(def)) return "בלי סוגריים מסולסלים בטקסט.";
        put("{LOCATION(" + radioValue(d, n) + ")" + (def.trim() ? ":" + def : "") + "}");
      });
    }
    var DIALOGS = { kw: keywordDialog, cd: countdownDialog, loc: locationDialog };

    function editInput(x) {
      var field = h("div", "aw-field");
      var box = h("div", "aw-box" + (x.multi ? " multi" : ""));
      var inp = h(x.multi ? "textarea" : "input", "aw-in");
      if (x.multi) inp.rows = 1;
      inp.value = x.get() || "";
      inp.setAttribute("aria-label", x.label);
      if (x.ph) inp.placeholder = x.ph;
      var help = h("div", "aw-help"), note = h("span"), c = h("span", "aw-cnt");
      help.append(note, c);
      function mark() {
        var v = inp.value, n = lengthOf(x, v), e = errorOf(x, v), over = !!x.max && n > x.max;
        if (x.max) c.textContent = n + " / " + x.max;
        note.textContent = e || (over ? "ארוך מדי" : x.req ? "שדה חובה" : "");
        note.className = e || over ? "bad" : "";
        box.classList.toggle("ov", over || !!e);
        box.classList.toggle("ch", (v !== (x.orig || "") || pinChanged(x)) && !over && !e);
        fit();
      }
      function fit() { if (x.multi && inp.isConnected) { inp.style.height = "auto"; inp.style.height = inp.scrollHeight + "px"; } }
      function update() { x.set(inp.value); prevLen = inp.value.length; mark(); refresh(); }
      /* replace inp.value[a..b) with a token and put the caret after it */
      function putAt(a, b) {
        return function (tok) {
          var v = inp.value;
          inp.value = v.slice(0, a) + tok + v.slice(b);
          closePop(); update();
          inp.focus(); inp.setSelectionRange(a + tok.length, a + tok.length);
        };
      }

      var pb = null;
      if (x.pin) {
        pb = h("button", "aw-pin"); pb.type = "button";
        var paintPin = function () {
          var p = x.pin.get() || 0;
          pb.className = "aw-pin" + (p ? " on" : "");
          pb.replaceChildren(pinSvg());
          if (p) pb.append(h("span", null, String(p)));
          pb.title = PIN_TEXT[p]; pb.setAttribute("aria-label", "הצמדה: " + PIN_TEXT[p]);
        };
        paintPin();
        pb.onclick = function () {
          if (openPop && openPop.field === field && openPop.kind === "pin") { closePop(); return; }
          var pop = h("div", "aw-pop");
          for (var p = 0; p <= x.pin.max; p++) (function (p) {
            var o = h("button", "aw-opt" + ((x.pin.get() || 0) === p ? " sel" : ""), PIN_TEXT[p]); o.type = "button";
            o.onclick = function () { x.pin.set(p); paintPin(); closePop(); mark(); refresh(); };
            pop.append(o);
          })(p);
          showPop(field, pop); openPop.kind = "pin";
        };
      }
      box.append(inp);
      if (pb) { var endBox = h("span", "aw-end"); endBox.append(pb); box.append(endBox); }
      field.append(box, help);

      var prevLen = inp.value.length;
      inp.addEventListener("input", function () {
        var grew = inp.value.length > prevLen;
        prevLen = inp.value.length;
        var at = inp.selectionStart, ch = grew && at > 0 ? inp.value[at - 1] : "";
        if (x.custom && ch === "}" && !/\{[^}]*$/.test(inp.value.slice(0, at - 1))) {
          inp.value = inp.value.slice(0, at - 1) + "{" + inp.value.slice(at);
          inp.setSelectionRange(at, at);
          ch = "{";
        }
        update();
        if (!x.custom) return;
        if (ch === "{") {
          var pop = h("div", "aw-pop");
          [["kw", "הוספת מילת מפתח", "הוספה של מילת המפתח שמפעילה את הצגת המודעה שלך"],
           ["cd", "ספירה לאחור", "הוספת טיימר של ספירה לאחור עד לאירוע"],
           ["loc", "הוספת מיקום", "הוספת המיקום שמקפיץ את המודעה"]].forEach(function (o) {
            var b = h("button", "aw-opt", o[1]); b.type = "button"; b.append(h("small", null, o[2]));
            b.onclick = function () { DIALOGS[o[0]](field, null, putAt(at - 1, at)); };
            pop.append(b);
          });
          showPop(field, pop); openPop.kind = "menu";
        } else if (openPop && openPop.field === field && openPop.kind === "menu") closePop();
      });
      /* a click inside an inserted {...} opens its dialog */
      inp.addEventListener("click", function () {
        if (!x.custom || inp.selectionStart !== inp.selectionEnd) return;
        var p = inp.selectionStart;
        tokens(inp.value).some(function (tk) {
          if (p > tk.start && p < tk.end && tk.t.kind) { DIALOGS[tk.t.kind](field, tk.t, putAt(tk.start, tk.end)); return true; }
          return false;
        });
      });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && openPop && openPop.field === field) { closePop(); e.preventDefault(); }
        if (x.multi && e.key === "Enter") e.preventDefault();
      });
      mark();
      return field;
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
    var counts = {};
    function card(title, iconName, body, key) {
      var c = h("div", "aw-card"), hd = h("button", "aw-chead"); hd.type = "button";
      var t = h("span", "aw-ctitle", title), num = h("span", "aw-cnum"), chev = h("span", "aw-chev");
      chev.append(svgIcon("up"));
      hd.append(svgIcon(iconName), t, num, chev);
      hd.setAttribute("aria-expanded", "true");
      hd.onclick = function () {
        var closed = c.classList.toggle("closed");
        chev.replaceChildren(svgIcon(closed ? "down" : "up"));
        hd.setAttribute("aria-expanded", String(!closed));
      };
      var b = h("div", "aw-cbody"); b.append.apply(b, body);
      c.append(hd, b);
      if (key) counts[key] = num;
      return c;
    }
    function filled(a) { return a.filter(function (v) { return (v || "").trim(); }).length; }
    function paintCounts() {
      if (counts.h) counts.h.textContent = filled(S.headlines) + "/15";
      if (counts.d) counts.d.textContent = filled(S.descriptions) + "/4";
      if (counts.c) counts.c.textContent = filled(S.callouts) + "";
    }
    function paintLists() {
      closePop();
      counts = {};
      if (editing) {
        grid.replaceChildren(
          card("כותרות", "text", [h("p", "aw-hint", "הקלידו { כדי להוסיף מילת מפתח, ספירה לאחור או מיקום."), editRows("headlines")], "h"),
          card("תיאורים", "text", [editRows("descriptions")], "d"),
          card("יתרונות", "check", [editRows("callouts")], "c"),
          card("נתיב תצוגה", "link", [editRows("paths")]),
          card("קישורי אתר", "link", [editRows("sitelinks")])
        );
        paintCounts();
        grid.querySelectorAll("textarea.aw-in").forEach(function (t) { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; });
        return;
      }
      var rows = viewRows;
      var list = [];
      var hint = editing ? "הקלידו { כדי להוסיף מילת מפתח, ספירה לאחור או מיקום." : null;
      var hs = section(editing ? "כותרות (15, עד 30 תווים)" : "כותרות", rows("headlines"));
      if (hint) hs.insertBefore(h("p", "aw-hint", hint), hs.children[1]);
      list.push(hs);
      list.push(section(editing ? "תיאורים (4, עד 90 תווים)" : "תיאורים", rows("descriptions")));
      list.push(section(editing ? "יתרונות (עד 25 תווים)" : "יתרונות", rows("callouts")));
      if (editing) {
        list.push(section("נתיב תצוגה (עד 15 תווים)", editRows("paths")));
        list.push(section("קישורי אתר (כותרת 25, תיאור 35)", editRows("sitelinks")));
      }
      grid.replaceChildren.apply(grid, list);
      grid.querySelectorAll("textarea.aw-in").forEach(function (t) { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; });
    }

    function setEditing(on) {
      editing = on;
      setBtn(editB, on ? "eye" : "pencil", on ? "סיום עריכה" : "מצב עריכה");
      actions.style.display = (on || changes().length) ? "flex" : "none";
      paintLists();
    }

    /* message for the chat */
    function pinName(p) { return p ? "מיקום " + p : "ללא הצמדה"; }
    function buildMessage(list) {
      var lines = ["עדכן קמפיין: " + (O.client || "") + " · " + (O.campaign || "")];
      list.forEach(function (x) {
        if (textChanged(x)) lines.push("- " + x.label + ": \"" + (x.orig || "") + "\" ← \"" + (x.get() || "") + "\"");
        if (pinChanged(x)) lines.push("- " + x.label + " – הצמדה: \"" + pinName(x.pin.orig) + "\" ← \"" + pinName(x.pin.get()) + "\"");
      });
      return lines.join("\n");
    }

    shuffleB.onclick = function () {
      order = { h: shuffle(range(S.headlines.length)), d: shuffle(range(S.descriptions.length)), c: shuffle(range(S.callouts.length)) };
      paintAd();
    };
    editB.onclick = function () { setEditing(!editing); };
    cancelB.onclick = function () {
      S = clone(O); copyBox.replaceChildren(); msg.textContent = "";
      paintPreview(); paintMeta(); setEditing(true);
    };
    sendB.onclick = function () {
      copyBox.replaceChildren();
      var list = changes();
      if (!list.length) { msg.className = "aw-msg aw-bad"; msg.textContent = "עדיין לא שיניתם אף שדה."; return; }
      if (badCount()) { msg.className = "aw-msg aw-bad"; msg.textContent = "יש שורות עם תחביר שגוי. תקנו אותן לפני השליחה."; return; }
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
        var ta = h("textarea", "aw-ctl aw-copy"); ta.value = text; ta.readOnly = true; copyBox.append(ta);
      }
    };

    serp.classList.add("m");
    paintPreview();
    paintMeta();
    setEditing(true);
  };
})();
