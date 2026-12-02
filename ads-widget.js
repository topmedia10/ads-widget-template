/* Google Ads RSA editor widget template, v1.3.0
 * Usage:
 *   <div id="ad-root"></div>
 *   <script src="https://cdn.jsdelivr.net/gh/topmedia10/ads-widget-template@v1.3.0/ads-widget.js"></script>
 *   <script>renderAd({ ...campaign data... })</script>
 * Contains no campaign data. All values are set with textContent or input values.
 * Looks like the Google Ads ad editor and always opens ready to edit.
 * A headline or description is a string, or { text, pin } (pin: 1-3 for headlines, 1-2 for descriptions).
 * Typing "{" opens Google's menu for {KeyWord:default}, {COUNTDOWN(yyyy-MM-dd HH:mm:ss,days)}
 * and {LOCATION(City):default}. "Send changes" puts only the changed fields into the chat's
 * message box through sendPrompt; the user presses send.
 */
(function () {
  var G = ".g ";
  var CSS = [
    ".g{direction:rtl;text-align:right;font-family:Roboto,Arial,sans-serif;font-size:14px;line-height:1.43;color:#202124;background:#fff;border-radius:12px;padding:16px;color-scheme:light}",
    G + "*{box-sizing:border-box}",
    G + "button{font-family:inherit;margin:0;box-shadow:none}",
    G + "svg{display:block;fill:currentColor}",
    G + ".g-top{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-bottom:16px}",
    G + ".g-title{font-size:18px;font-weight:400;color:#202124}",
    G + ".g-status{font-size:13px;color:#5f6368}",
    G + ".g-ok{color:#188038}" + G + ".g-bad{color:#d93025}",
    G + ".g-sp{flex:1}",
    G + ".g-btn{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 16px;border-radius:4px;border:1px solid #dadce0;background:#fff;color:#1a73e8;font-size:14px;font-weight:500;letter-spacing:.25px;cursor:pointer}",
    G + ".g-btn:hover{background:#f6fafe}",
    G + ".g-btn.pri{background:#1a73e8;border-color:#1a73e8;color:#fff}",
    G + ".g-btn.pri:hover{background:#1765cc}",
    G + ".g-btn svg{width:18px;height:18px}",
    G + ".g-msg{font-size:13px;width:100%}" + G + ".g-msg:empty{display:none}",
    G + ".g-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-areas:'form prev' 'form rest';grid-template-rows:auto 1fr;gap:16px;align-items:start}",
    "@media (max-width:720px){" + G + ".g-grid{grid-template-columns:minmax(0,1fr);grid-template-areas:'prev' 'form' 'rest';grid-template-rows:auto}}",
    G + ".g-a-form{grid-area:form}" + G + ".g-a-prev{grid-area:prev}" + G + ".g-a-rest{grid-area:rest}",
    G + ".g-stack{display:flex;flex-direction:column;gap:16px;min-width:0}",
    G + ".g-card{border:1px solid #dadce0;border-radius:8px;background:#fff}",
    G + ".g-head{display:flex;align-items:center;gap:6px;width:100%;padding:18px 20px;border:0;background:none;text-align:right;color:#202124;cursor:pointer;border-radius:8px}",
    G + "div.g-head{cursor:default}",
    G + ".g-ht{font-size:16px;font-weight:400}",
    G + ".g-qi{color:#5f6368}" + G + ".g-qi svg{width:18px;height:18px}",
    G + ".g-chev{margin-right:auto;color:#5f6368}" + G + ".g-chev svg{width:24px;height:24px}",
    G + ".g-body{padding:0 20px 20px}",
    G + ".g-card.closed .g-body{display:none}",
    G + ".g-field{margin-bottom:10px}",
    G + ".g-box{display:flex;align-items:flex-start;gap:2px;min-height:48px;border:1px solid #80868b;border-radius:4px;background:#fff;padding-inline-start:16px;padding-inline-end:4px}",
    G + ".g-box:hover{border-color:#202124}",
    G + ".g-box:focus-within{border-color:#1a73e8;box-shadow:inset 0 0 0 1px #1a73e8}",
    G + ".g-box.err{border-color:#d93025;box-shadow:inset 0 0 0 1px #d93025}",
    G + ".g-in{flex:1;min-width:0;border:0;outline:0;background:transparent;font:inherit;font-size:15px;line-height:22px;color:#202124;padding:12px 0;margin:0;direction:rtl;resize:none;box-shadow:none}",
    G + ".g-in.ltr{direction:ltr;text-align:left}",
    G + "textarea.g-in{overflow:hidden;min-height:46px}",
    G + ".g-erri{flex:none;color:#d93025;padding:13px 4px 0}" + G + ".g-erri svg{width:20px;height:20px}",
    G + ".g-pin{flex:none;display:inline-flex;align-items:center;gap:2px;height:46px;padding:0 8px;border:0;background:none;color:#5f6368;font-size:15px;border-radius:4px;cursor:pointer;opacity:0}",
    G + ".g-pin svg{width:20px;height:20px}",
    G + ".g-box:hover .g-pin," + G + ".g-box:focus-within .g-pin," + G + ".g-pin.on," + G + ".g-pin:focus-visible{opacity:1}",
    "@media (hover:none){" + G + ".g-pin{opacity:.7}}",
    G + ".g-pin.on{color:#1a73e8}",
    G + ".g-pin:hover{background:#f1f3f4}",
    G + ".g-hrow{display:flex;gap:8px;min-height:20px;padding:4px 16px 0;font-size:12px;color:#5f6368}",
    G + ".g-cnt{margin-inline-start:auto;direction:ltr;white-space:nowrap}",
    G + ".g-hrow .bad{color:#d93025}" + G + ".g-hrow .ed{color:#1a73e8}",
    G + ".g-hint{font-size:12px;color:#5f6368;margin:-6px 0 14px}",
    G + ".g-sub{font-size:14px;font-weight:500;color:#3c4043;margin:14px 0 8px}",
    G + ".g-domain{font-size:14px;color:#5f6368;margin:0 0 10px;direction:ltr;text-align:right}",
    G + ".g-paths{display:flex;align-items:flex-start;gap:8px}",
    G + ".g-paths .g-field{flex:1;min-width:0}" + G + ".g-sep{padding-top:13px;color:#5f6368;font-size:16px}",
    G + ".g-paths .g-box{padding-inline-start:12px}",
    G + ".g-pop{margin:4px 0 10px;max-width:420px;background:#fff;border-radius:4px;padding:8px 0;box-shadow:0 1px 2px rgba(60,64,67,.3),0 2px 6px 2px rgba(60,64,67,.15)}",
    G + ".g-opt{display:block;width:100%;padding:10px 16px;border:0;background:none;text-align:right;font-size:14px;color:#202124;cursor:pointer;border-radius:0}",
    G + ".g-opt:hover," + G + ".g-opt:focus-visible{background:#f1f3f4;outline:0}",
    G + ".g-opt.sel{background:#e8f0fe;color:#1967d2}",
    G + ".g-opt small{display:block;margin-top:2px;font-size:12px;color:#5f6368}",
    G + ".g-dlg{padding:8px 16px}",
    G + ".g-syn{font-size:13px;color:#3c4043;margin:0 0 4px}",
    G + ".g-syn code{direction:ltr;unicode-bidi:isolate;font-family:'Roboto Mono',monospace;font-size:12px}",
    G + ".g-desc{font-size:12px;color:#5f6368;margin:0 0 4px;padding-bottom:12px;border-bottom:1px solid #dadce0}",
    G + ".g-flbl{font-size:13px;color:#3c4043;margin:14px 0 6px}",
    G + ".g-ctl{width:100%;height:40px;padding:0 12px;border:1px solid #80868b;border-radius:4px;background:#fff;color:#202124;font:inherit;font-size:14px}",
    G + ".g-ctl:focus{outline:0;border-color:#1a73e8;box-shadow:inset 0 0 0 1px #1a73e8}",
    G + "input.g-ctl[type=date]," + G + "input.g-ctl[type=time]," + G + "input.g-ctl[type=number]{direction:ltr;text-align:right}",
    G + ".g-radio{display:flex;align-items:center;gap:10px;margin:8px 0;font-size:14px;cursor:pointer}",
    G + ".g-radio input{accent-color:#1a73e8;width:18px;height:18px;margin:0}",
    G + ".g-dacts{display:flex;gap:4px;margin-top:12px}",
    G + ".g-tbtn{padding:8px 12px;border:0;background:none;color:#1a73e8;font-size:14px;font-weight:500;border-radius:4px;cursor:pointer}",
    G + ".g-tbtn:hover{background:#f6fafe}" + G + ".g-tbtn.mut{color:#5f6368}",
    G + ".g-derr{color:#d93025;font-size:12px;margin:8px 0 0}" + G + ".g-derr:empty{display:none}",
    G + ".g-tools{display:flex;gap:2px;margin-right:auto}",
    G + ".g-ib{width:36px;height:36px;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:50%;background:none;color:#5f6368;cursor:pointer}",
    G + ".g-ib:hover{background:#f1f3f4}" + G + ".g-ib.on{color:#1a73e8;background:#e8f0fe}",
    G + ".g-ib svg{width:20px;height:20px}",
    G + ".g-stage{background:#f8f9fa;border-radius:4px;padding:16px 16px 0;overflow:hidden}",
    G + ".g-phone{position:relative;max-width:340px;margin:0 auto;padding:34px 12px 16px;background:#f1f3f4;border:3px solid #dadce0;border-bottom:0;border-radius:40px 40px 0 0}",
    G + ".g-phone:before{content:'';position:absolute;top:12px;left:50%;width:10px;height:10px;margin-left:-5px;border:1.5px solid #9aa0a6;border-radius:50%}",
    G + ".g-desk{max-width:620px;margin:0 auto 16px}",
    G + ".g-ad{background:#fff;border-radius:8px;padding:14px 16px;box-shadow:0 1px 3px rgba(60,64,67,.3),0 4px 8px 3px rgba(60,64,67,.15)}",
    G + ".g-desk .g-ad{box-shadow:none;border:1px solid #dadce0}",
    G + ".g-spn{font-size:12px;font-weight:700;color:#202124;margin-bottom:6px}",
    G + ".g-adtop{display:flex;align-items:center;gap:10px;margin-bottom:8px}",
    G + ".g-fav{flex:none;width:26px;height:26px;border-radius:50%;background:#e8f0fe;color:#1a73e8;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:500}",
    G + ".g-biz{font-size:14px;line-height:20px;color:#202124}",
    G + ".g-url{font-size:12px;line-height:18px;color:#4d5156}",
    G + ".g-hl{font-size:18px;line-height:24px;color:#1a0dab;margin:0 0 6px}",
    G + ".g-desk .g-hl{font-size:20px;line-height:26px}",
    G + ".g-ds," + G + ".g-co{font-size:14px;line-height:21px;color:#4d5156}",
    G + ".g-co{margin-top:2px}",
    G + ".g-dyn{border-bottom:1px dashed currentColor}",
    G + ".g-sls{margin-top:8px}",
    G + ".g-phone .g-sl{border-top:1px solid #ebebeb;padding:10px 0;color:#1a0dab;font-size:15px}",
    G + ".g-phone .g-sl span{display:none}",
    G + ".g-desk .g-sls{display:grid;grid-template-columns:1fr 1fr;gap:8px 24px;margin-top:10px}",
    G + ".g-desk .g-sl b{display:block;font-weight:400;font-size:15px;color:#1a0dab}",
    G + ".g-desk .g-sl span{font-size:13px;color:#4d5156}",
    G + ".g-call{display:flex;align-items:center;gap:8px;margin-top:4px;padding-top:10px;border-top:1px solid #ebebeb;color:#1a0dab;font-size:14px}",
    G + ".g-call svg{width:18px;height:18px}",
    G + ".g-copy{width:100%;min-height:120px;margin-top:8px;padding:8px;border:1px solid #80868b;border-radius:4px;font:inherit;font-size:13px}"
  ].join("\n");

  /* Material icons (Apache 2.0), 24x24 */
  var ICONS = {
    pin: "M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z",
    up: "M12 8l-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z",
    down: "M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z",
    help: "M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z",
    phone: "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
    refresh: "M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",
    mobile: "M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z",
    desktop: "M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z",
    send: "M2.01 21L23 12 2.01 3 2 10l15 2-15 2z",
    undo: "M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z",
    error: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"
  };
  var SVGNS = "http://www.w3.org/2000/svg";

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
  function svg(name) {
    var s = document.createElementNS(SVGNS, "svg"), p = document.createElementNS(SVGNS, "path");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    p.setAttribute("d", ICONS[name]); s.append(p);
    return s;
  }
  function button(cls, iconName, label) {
    var b = h("button", cls); b.type = "button";
    if (iconName) b.append(svg(iconName));
    if (label) b.append(h("span", null, label));
    return b;
  }
  function len(s) { return Array.from(s || "").length; }
  function shuffle(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
  function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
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
      var sp = h("span", "g-dyn", p.text); sp.title = p.raw; el.append(sp);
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
    if (!document.getElementById("g-style")) {
      var fl = h("link"); fl.rel = "stylesheet";
      fl.href = "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap";
      document.head.append(fl);
      var st = h("style"); st.id = "g-style"; st.textContent = CSS; document.head.append(st);
    }

    var O = clone(D);
    ["callouts", "sitelinks", "paths"].forEach(function (k) { if (!O[k]) O[k] = []; });
    while (O.paths.length < 2) O.paths.push("");
    var hn = normalize(O.headlines), dn = normalize(O.descriptions);
    O.headlines = hn.texts; O.hPins = hn.pins;
    O.descriptions = dn.texts; O.dPins = dn.pins;
    var S = clone(O);
    var mobile = true, openPop = null;

    /* fields: everything editable, used by the inputs, limits and the diff */
    function fields() {
      var f = [];
      if (O.finalUrl != null) f.push({ group: "url", ltr: true, label: "כתובת URL סופית", get: function () { return S.finalUrl; }, orig: O.finalUrl, set: function (v) { S.finalUrl = v; } });
      S.paths.forEach(function (_, i) {
        f.push({ group: "paths", label: "נתיב " + (i + 1), max: LIMITS.path, get: function () { return S.paths[i]; }, orig: O.paths[i], set: function (v) { S.paths[i] = v; } });
      });
      S.headlines.forEach(function (_, i) {
        f.push({ group: "headlines", custom: true, req: i < 3, label: "כותרת " + (i + 1), max: LIMITS.headline, get: function () { return S.headlines[i]; }, orig: O.headlines[i], set: function (v) { S.headlines[i] = v; },
          pin: { max: 3, get: function () { return S.hPins[i]; }, orig: O.hPins[i], set: function (v) { S.hPins[i] = v; } } });
      });
      S.descriptions.forEach(function (_, i) {
        f.push({ group: "descriptions", custom: true, multi: true, req: i < 2, label: "תיאור " + (i + 1), max: LIMITS.description, get: function () { return S.descriptions[i]; }, orig: O.descriptions[i], set: function (v) { S.descriptions[i] = v; },
          pin: { max: 2, get: function () { return S.dPins[i]; }, orig: O.dPins[i], set: function (v) { S.dPins[i] = v; } } });
      });
      S.callouts.forEach(function (_, i) {
        f.push({ group: "callouts", label: "יתרון " + (i + 1), max: LIMITS.callout, get: function () { return S.callouts[i]; }, orig: O.callouts[i], set: function (v) { S.callouts[i] = v; } });
      });
      S.sitelinks.forEach(function (s, i) {
        f.push({ group: "sitelinks", sl: i, label: "קישור אתר " + (i + 1) + " – כותרת", max: LIMITS.slTitle, get: function () { return S.sitelinks[i].title; }, orig: O.sitelinks[i].title, set: function (v) { S.sitelinks[i].title = v; } });
        f.push({ group: "sitelinks", sl: i, label: "קישור אתר " + (i + 1) + " – תיאור 1", max: LIMITS.slDesc, get: function () { return S.sitelinks[i].desc1; }, orig: O.sitelinks[i].desc1, set: function (v) { S.sitelinks[i].desc1 = v; } });
        if (O.sitelinks[i].desc2 != null) f.push({ group: "sitelinks", sl: i, label: "קישור אתר " + (i + 1) + " – תיאור 2", max: LIMITS.slDesc, get: function () { return S.sitelinks[i].desc2; }, orig: O.sitelinks[i].desc2, set: function (v) { S.sitelinks[i].desc2 = v; } });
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

    /* ---------- skeleton ---------- */
    var wrap = h("div", "g");
    var topBar = h("div", "g-top");
    var titleEl = h("div", "g-title", [O.client, O.campaign].filter(Boolean).join(" · "));
    var status = h("div", "g-status");
    var sendB = button("g-btn pri", "send", "שלח שינויים לצ'אט");
    var cancelB = button("g-btn", "undo", "בטל שינויים");
    var msg = h("div", "g-msg");
    var titles = h("div"); titles.append(titleEl, status);
    topBar.append(titles, h("span", "g-sp"), cancelB, sendB, msg);
    var copyBox = h("div");

    function card(title, opts) {
      opts = opts || {};
      var c = h("div", "g-card"), hd = opts.fixed ? h("div", "g-head") : button("g-head");
      var t = h("span", "g-ht", title), q = h("span", "g-qi"); q.append(svg("help"));
      hd.append(t, q);
      var body = h("div", "g-body");
      if (!opts.fixed) {
        var ch = h("span", "g-chev"); ch.append(svg("up")); hd.append(ch);
        hd.setAttribute("aria-expanded", "true");
        hd.onclick = function () {
          var closed = c.classList.toggle("closed");
          ch.replaceChildren(svg(closed ? "down" : "up"));
          hd.setAttribute("aria-expanded", String(!closed));
        };
      }
      c.append(hd, body);
      return { el: c, head: hd, body: body, title: function (s) { t.textContent = s; } };
    }

    var grid = h("div", "g-grid");
    var formCol = h("div", "g-stack g-a-form"), prevCol = h("div", "g-stack g-a-prev"), restCol = h("div", "g-stack g-a-rest");
    grid.append(formCol, prevCol, restCol);
    wrap.append(topBar, copyBox, grid);
    root.replaceChildren(wrap);

    /* ---------- preview ---------- */
    var pv = card("תצוגה מקדימה", { fixed: true });
    var tools = h("div", "g-tools");
    var mobB = button("g-ib", "mobile"), deskB = button("g-ib", "desktop"), shufB = button("g-ib", "refresh");
    mobB.title = "תצוגת מובייל"; deskB.title = "תצוגת מחשב"; shufB.title = "צירוף אחר";
    [mobB, deskB, shufB].forEach(function (b) { b.setAttribute("aria-label", b.title); });
    tools.append(mobB, deskB, shufB);
    pv.head.append(tools);
    var stage = h("div", "g-stage"), frame = h("div"), ad = h("div", "g-ad");
    var spn = h("div", "g-spn", "ממומן");
    var adTop = h("div", "g-adtop"), favEl = h("div", "g-fav"), who = h("div"), bizEl = h("div", "g-biz"), urlEl = h("div", "g-url");
    urlEl.dir = "ltr"; urlEl.style.textAlign = "right";
    who.append(bizEl, urlEl); adTop.append(favEl, who);
    var hl = h("div", "g-hl"), ds = h("div", "g-ds"), co = h("div", "g-co"), sls = h("div", "g-sls");
    var call = h("div", "g-call"), phEl = h("span"); phEl.dir = "ltr"; call.append(svg("phone"), phEl);
    ad.append(spn, adTop, hl, ds, co, sls, call);
    frame.append(ad); stage.append(frame); pv.body.append(stage);
    prevCol.append(pv.el);

    var order = { h: range(S.headlines.length), d: range(S.descriptions.length), c: range(S.callouts.length) };
    /* pinned lines take their position, the rest fill the others */
    function slots(texts, pins, n, ord) {
      var used = {}, out = [];
      for (var pos = 1; pos <= n; pos++) {
        var pinned = ord.filter(function (i) { return pins[i] === pos && texts[i] && !used[i]; });
        var cands = pinned.length ? pinned : ord.filter(function (i) { return !pins[i] && texts[i] && !used[i]; });
        if (cands.length) { used[cands[0]] = 1; out.push(cands[0]); }
      }
      return out;
    }
    function paintPreview() {
      frame.className = mobile ? "g-phone" : "g-desk";
      mobB.classList.toggle("on", mobile); deskB.classList.toggle("on", !mobile);
      bizEl.textContent = S.business || "";
      favEl.textContent = (S.business || "?").trim().charAt(0);
      urlEl.textContent = [S.domain].concat(S.paths.filter(Boolean)).join(" › ");
      hl.replaceChildren();
      slots(S.headlines, S.hPins, 3, order.h).forEach(function (i, k) { if (k) hl.append(" | "); paint(hl, S.headlines[i]); });
      ds.replaceChildren();
      slots(S.descriptions, S.dPins, 2, order.d).forEach(function (i, k) { if (k) ds.append(" "); paint(ds, S.descriptions[i]); });
      co.textContent = order.c.slice(0, 4).map(function (i) { return S.callouts[i]; }).filter(Boolean).join(" · ");
      sls.replaceChildren.apply(sls, S.sitelinks.slice(0, mobile ? 4 : 6).map(function (s) {
        var x = h("div", "g-sl"); x.append(h("b", null, s.title), h("span", null, s.desc1)); return x;
      }));
      phEl.textContent = S.phone || "";
      call.style.display = S.phone ? "" : "none";
    }

    /* ---------- status line and card titles ---------- */
    var cards = {};
    function filled(a) { return a.filter(function (s) { return (s || "").trim(); }).length; }
    function paintStatus() {
      var issues = [], o = overCount(), b = badCount(), n = changes().length;
      if (filled(S.headlines) < 3) issues.push("צריך לפחות 3 כותרות");
      if (filled(S.descriptions) < 2) issues.push("צריך לפחות 2 תיאורים");
      if (o) issues.push(o + " שדות חורגים מהמגבלה");
      if (b) issues.push(b + " שדות עם תחביר שגוי");
      status.replaceChildren(h("span", issues.length ? "g-bad" : "g-ok", issues.length ? issues.join(" · ") : "הכול בתוך המגבלות"));
      status.append(n ? " · " + n + " שינויים שלא נשלחו" : " · אין שינויים");
      if (cards.h) cards.h.title("כותרות " + filled(S.headlines) + "/15");
      if (cards.d) cards.d.title("תיאורים " + filled(S.descriptions) + "/4");
      if (cards.c) cards.c.title("יתרונות " + filled(S.callouts));
      if (cards.s) cards.s.title("קישורי אתר " + S.sitelinks.length);
    }
    function refresh() { paintPreview(); paintStatus(); msg.textContent = ""; }

    /* ---------- pop-ups under a field: one at a time, closed by a click elsewhere or Escape ---------- */
    document.addEventListener("mousedown", function (e) {
      if (openPop && !openPop.field.contains(e.target)) closePop();
    });
    function closePop() { if (openPop) { openPop.el.remove(); openPop = null; } }
    function showPop(field, el, kind) { closePop(); field.append(el); openPop = { field: field, el: el, kind: kind }; }

    function radio(name, value, label, checked) {
      var l = h("label", "g-radio"), r = h("input");
      r.type = "radio"; r.name = name; r.value = value; r.checked = !!checked;
      l.append(r, h("span", null, label));
      return l;
    }
    function radioValue(box, name) { var r = box.querySelector("input[name='" + name + "']:checked"); return r ? r.value : ""; }
    function ctl(type, name, value) { var i = h("input", "g-ctl"); i.type = type; i.name = name; i.value = value; return i; }
    function dialog(field, syntax, desc, build, onOk) {
      var pop = h("div", "g-pop"), d = h("div", "g-dlg");
      var syn = h("p", "g-syn", "תחביר: "); syn.append(h("code", null, syntax));
      d.append(syn, h("p", "g-desc", desc));
      var err = h("p", "g-derr");
      build(d);
      var acts = h("div", "g-dacts"), ok = button("g-tbtn", null, "אישור"), no = button("g-tbtn mut", null, "ביטול");
      ok.onclick = function () { var e = onOk(d); if (e) err.textContent = e; };
      no.onclick = closePop;
      acts.append(ok, no);
      d.append(err, acts);
      pop.append(d);
      showPop(field, pop, "dialog");
      var first = d.querySelector("input[type=text],input[type=date]"); if (first) first.focus();
    }

    var uid = 0;
    function keywordDialog(field, t, put) {
      var n = "gkw" + (++uid);
      dialog(field, "{Keyword:default text}", "עדכון המודעות באופן אוטומטי כך שיכללו את מילות המפתח שגרמו להצגת המודעות.", function (d) {
        d.append(h("p", "g-flbl", "טקסט ברירת מחדל"), ctl("text", "def", (t && t.def) || ""));
        d.append(h("p", "g-flbl", "גודל אות"));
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
      var n = "gtz" + (++uid);
      var later = new Date(); later.setDate(later.getDate() + 7);
      var date = (t && t.date) || ymd(later), time = (t && t.time) || "00:00:00";
      dialog(field, "{COUNTDOWN(yyyy-MM-dd HH:mm:ss,daysBefore)}", "ספירה לאחור למועד מוגדר, בהתאמה לאזור הזמן של האדם שמבצע את החיפוש.", function (d) {
        d.append(h("p", "g-flbl", "סיום הספירה לאחור"), ctl("date", "date", date));
        var sel = h("select", "g-ctl"); sel.name = "when"; sel.style.marginTop = "8px";
        [["00:00:00", "תחילת היום (00:00:00)"], ["23:59:59", "סוף היום (23:59:59)"], ["x", "שעה אחרת"]].forEach(function (o) {
          var op = h("option", null, o[1]); op.value = o[0]; sel.append(op);
        });
        var ti = ctl("time", "time", time); ti.step = 1; ti.style.marginTop = "8px";
        sel.value = time === "00:00:00" || time === "23:59:59" ? time : "x";
        ti.style.display = sel.value === "x" ? "" : "none";
        sel.onchange = function () { ti.style.display = sel.value === "x" ? "" : "none"; };
        d.append(sel, ti);
        var nd = ctl("number", "days", (t && t.days) || 5); nd.min = 1;
        d.append(h("p", "g-flbl", "תחילת הספירה לאחור (ימים לפני תאריך הסיום)"), nd);
        d.append(h("p", "g-flbl", "אזור זמן"));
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
      var n = "gloc" + (++uid);
      dialog(field, "{LOCATION(City):default text}", "המערכת משתמשת במיקומים מתוך הגדרות הטירגוט הגיאוגרפי שלך בקמפיין.", function (d) {
        d.append(h("p", "g-flbl", "פורמט מיקום"));
        LOC_LEVELS.forEach(function (l) { d.append(radio(n, l[0], l[1] + " (דוגמה: " + l[2] + ")", l[0] === ((t && t.level) || "City"))); });
        d.append(h("p", "g-flbl", "טקסט ברירת מחדל (לא חובה)"), ctl("text", "def", (t && t.def) || ""));
      }, function (d) {
        var def = d.querySelector("input[name=def]").value;
        if (/[{}]/.test(def)) return "בלי סוגריים מסולסלים בטקסט.";
        put("{LOCATION(" + radioValue(d, n) + ")" + (def.trim() ? ":" + def : "") + "}");
      });
    }
    var DIALOGS = { kw: keywordDialog, cd: countdownDialog, loc: locationDialog };

    /* ---------- one Google-style text field ---------- */
    var fits = [];
    function editInput(x) {
      var field = h("div", "g-field");
      var box = h("div", "g-box");
      var inp = h(x.multi ? "textarea" : "input", "g-in" + (x.ltr ? " ltr" : ""));
      if (x.multi) inp.rows = 1;
      inp.value = x.get() || "";
      inp.setAttribute("aria-label", x.label);
      box.append(inp);
      var erri = h("span", "g-erri"); erri.append(svg("error"));
      var hrow = h("div", "g-hrow"), help = h("span"), cnt = h("span", "g-cnt");
      hrow.append(help, cnt);
      function fit() { if (x.multi) { inp.style.height = "auto"; inp.style.height = inp.scrollHeight + "px"; } }
      fits.push(fit);
      function mark() {
        var v = inp.value, n = lengthOf(x, v), e = errorOf(x, v), over = !!x.max && n > x.max;
        cnt.textContent = x.max ? n + " / " + x.max : "";
        cnt.className = "g-cnt" + (over ? " bad" : "");
        box.classList.toggle("err", over || !!e);
        if (e || over) box.append(erri); else erri.remove();
        var changed = textChanged(x) || pinChanged(x);
        help.textContent = e || (over ? "ארוך מדי" : changed ? "נערך" : x.req ? "חובה" : "");
        help.className = e || over ? "bad" : changed ? "ed" : "";
        fit();
      }
      function update() { x.set(inp.value); mark(); refresh(); }
      /* replace inp.value[a..b) with a token and put the caret after it */
      function putAt(a, b) {
        return function (tok) {
          var v = inp.value;
          inp.value = v.slice(0, a) + tok + v.slice(b);
          closePop(); update();
          inp.focus(); inp.setSelectionRange(a + tok.length, a + tok.length);
        };
      }

      if (x.pin) {
        var pb = h("button", "g-pin"); pb.type = "button";
        var paintPin = function () {
          var p = x.pin.get() || 0;
          pb.className = "g-pin" + (p ? " on" : "");
          pb.replaceChildren(svg("pin"));
          if (p) pb.append(h("span", null, String(p)));
          pb.title = PIN_TEXT[p]; pb.setAttribute("aria-label", "הצמדה: " + PIN_TEXT[p]);
        };
        paintPin();
        pb.onclick = function () {
          if (openPop && openPop.field === field && openPop.kind === "pin") { closePop(); return; }
          var pop = h("div", "g-pop");
          for (var p = 0; p <= x.pin.max; p++) (function (p) {
            var o = button("g-opt" + ((x.pin.get() || 0) === p ? " sel" : ""), null, PIN_TEXT[p]);
            o.onclick = function () { x.pin.set(p); paintPin(); closePop(); mark(); refresh(); };
            pop.append(o);
          })(p);
          showPop(field, pop, "pin");
        };
        box.append(pb);
      }
      field.append(box, hrow);

      inp.addEventListener("input", function (e) {
        update();
        if (!x.custom) return;
        if (e.data === "{") {
          var at = inp.selectionStart;
          var pop = h("div", "g-pop");
          [["kw", "הוספת מילת מפתח", "הוספה של מילת המפתח שמפעילה את הצגת המודעה שלך"],
           ["cd", "ספירה לאחור", "הוספת טיימר של ספירה לאחור עד לאירוע"],
           ["loc", "הוספת מיקום", "הוספת המיקום שמקפיץ את המודעה"]].forEach(function (o) {
            var b = button("g-opt", null, o[1]); b.append(h("small", null, o[2]));
            b.onclick = function () { DIALOGS[o[0]](field, null, putAt(at - 1, at)); };
            pop.append(b);
          });
          showPop(field, pop, "menu");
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
    function group(name) { return fields().filter(function (x) { return x.group === name; }); }

    /* ---------- cards ---------- */
    function buildForm() {
      closePop(); fits = [];
      formCol.replaceChildren(); restCol.replaceChildren();
      if (O.finalUrl != null) {
        var u = card("כתובת URL סופית");
        group("url").forEach(function (x) { u.body.append(editInput(x)); });
        formCol.append(u.el);
      }
      var p = card("נתיב תצוגה");
      p.body.append(h("div", "g-domain", S.domain || ""));
      var pr = h("div", "g-paths");
      group("paths").forEach(function (x) { pr.append(h("span", "g-sep", "/"), editInput(x)); });
      p.body.append(pr);
      formCol.append(p.el);

      cards.h = card("כותרות");
      cards.h.body.append(h("p", "g-hint", "הקלידו { כדי להוסיף מילת מפתח, ספירה לאחור או מיקום."));
      group("headlines").forEach(function (x) { cards.h.body.append(editInput(x)); });
      formCol.append(cards.h.el);

      cards.d = card("תיאורים");
      group("descriptions").forEach(function (x) { cards.d.body.append(editInput(x)); });
      restCol.append(cards.d.el);

      if (S.callouts.length) {
        cards.c = card("יתרונות");
        group("callouts").forEach(function (x) { cards.c.body.append(editInput(x)); });
        restCol.append(cards.c.el);
      }
      if (S.sitelinks.length) {
        cards.s = card("קישורי אתר");
        var last = null;
        group("sitelinks").forEach(function (x) {
          if (x.sl !== last) { cards.s.body.append(h("p", "g-sub", "קישור אתר " + (x.sl + 1))); last = x.sl; }
          cards.s.body.append(editInput(x));
        });
        restCol.append(cards.s.el);
      }
      requestAnimationFrame(function () { fits.forEach(function (f) { f(); }); });
    }

    /* ---------- message for the chat ---------- */
    function pinName(p) { return p ? "מיקום " + p : "ללא הצמדה"; }
    function buildMessage(list) {
      var lines = ["עדכן קמפיין: " + (O.client || "") + " · " + (O.campaign || "")];
      list.forEach(function (x) {
        if (textChanged(x)) lines.push("- " + x.label + ": \"" + (x.orig || "") + "\" ← \"" + (x.get() || "") + "\"");
        if (pinChanged(x)) lines.push("- " + x.label + " – הצמדה: \"" + pinName(x.pin.orig) + "\" ← \"" + pinName(x.pin.get()) + "\"");
      });
      return lines.join("\n");
    }

    mobB.onclick = function () { mobile = true; paintPreview(); };
    deskB.onclick = function () { mobile = false; paintPreview(); };
    shufB.onclick = function () {
      order = { h: shuffle(range(S.headlines.length)), d: shuffle(range(S.descriptions.length)), c: shuffle(range(S.callouts.length)) };
      paintPreview();
    };
    cancelB.onclick = function () {
      S = clone(O); copyBox.replaceChildren();
      buildForm(); refresh();
    };
    sendB.onclick = function () {
      copyBox.replaceChildren();
      var list = changes();
      if (!list.length) { msg.className = "g-msg g-bad"; msg.textContent = "עדיין לא שיניתם אף שדה."; return; }
      if (badCount()) { msg.className = "g-msg g-bad"; msg.textContent = "יש שדות עם תחביר שגוי. תקנו אותם לפני השליחה."; return; }
      if (overCount()) { msg.className = "g-msg g-bad"; msg.textContent = "יש שדות שחורגים מהמגבלה. קצרו אותם לפני השליחה."; return; }
      var text = buildMessage(list);
      var fn = typeof window.sendPrompt === "function" ? window.sendPrompt : null;
      if (fn) {
        fn(text);
        msg.className = "g-msg g-ok";
        msg.textContent = list.length + " שינויים הועברו לתיבת ההודעה. לחצו שלח.";
      } else {
        msg.className = "g-msg g-bad";
        msg.textContent = "אין כאן חיבור לצ'אט. העתיקו את הטקסט:";
        var ta = h("textarea", "g-copy"); ta.value = text; ta.readOnly = true; copyBox.append(ta);
      }
    };

    buildForm();
    refresh();
  };
})();
