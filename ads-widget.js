/* Google Ads RSA editor widget template, v2.4.0
 * Usage:
 *   <div id="ad-root"></div>
 *   <script src="https://cdn.jsdelivr.net/gh/topmedia10/ads-widget-template@v2.4.0/ads-widget.js"></script>
 *   <script>renderAd({ client, campaign, business, domain, phone, callouts, snippet, groups: [
 *     { name, url, paths: [p1, p2], h: [...], d: [...], sl: [[title, desc1, desc2, url?]], sn: [header, [values]] }
 *   ] })</script>
 * A headline or description is "text", ["text", pin] or { text, pin }. A sitelink is an array or
 * { title, desc1, desc2, url }; an empty url means the ad group's final URL. snippet / sn is
 * [header, [values]] with a header from Google's list (English or Hebrew name). callouts and
 * snippet are campaign level; sitelinks and sn belong to the ad group. Without groups, the old
 * single-ad shape (headlines, descriptions, sitelinks, paths, finalUrl) still works.
 * Renders inside a shadow root, so the chat's own input and button styles cannot reach it;
 * its colour tokens (CSS variables) and font still pass through.
 * Contains no campaign data. All values are set with textContent or input values.
 * Always editable: inputs with counts, Google's pin menu, and Google's "{" menu for
 * {KeyWord:default}, {COUNTDOWN(yyyy-MM-dd HH:mm:ss,days)} and {LOCATION(City):default}.
 * "Send changes" puts only the changed fields into the chat's message box through sendPrompt.
 */
(function () {
  var CSS =
    ":host{display:block}" +
    ".aw *{box-sizing:border-box}" +
    ".aw .aw-ic{width:16px;height:16px;fill:currentColor;flex:none;display:block}" +
    ".aw .aw-btn{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;margin:0;border:0.5px solid var(--border-strong,rgba(127,127,127,.3));border-radius:var(--radius,8px);background:transparent;color:var(--text-primary,#1f1f1e);font:inherit;font-size:13px;line-height:1;cursor:pointer;transition:background-color .15s,transform .1s}" +
    ".aw .aw-btn:hover{background:var(--fill-ghost-hover,rgba(127,127,127,.1))}" +
    ".aw .aw-btn:active{transform:scale(.98)}" +
    ".aw .aw-btn:focus-visible{outline:2px solid var(--border-accent,#378add);outline-offset:2px}" +
    ".aw .aw-btn .aw-ic{width:15px;height:15px}" +
    ".aw .aw-fav .aw-ic{width:16px;height:16px}" +
    ".aw .aw-ph .aw-ic{width:16px;height:16px;align-self:center}" +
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
    ".aw .aw-field{margin:0 0 5px}" +
    ".aw .aw-box{display:flex;align-items:center;gap:10px;min-height:36px;padding:0 10px 0 8px;background:var(--fill-field,rgba(127,127,127,.06));border:0.5px solid var(--border-strong,rgba(127,127,127,.28));border-radius:var(--radius,8px);transition:border-color .15s,box-shadow .15s}" +
    ".aw .aw-box:hover{border-color:var(--border-stronger,rgba(127,127,127,.45))}" +
    ".aw .aw-box:focus-within{border-color:var(--border-accent,#378add);box-shadow:0 0 0 3px var(--bg-accent-muted,rgba(55,138,221,.16))}" +
    ".aw .aw-box.ov{border-color:var(--border-danger,#e24b4a)}" +
    ".aw .aw-box.ov:focus-within{box-shadow:0 0 0 3px var(--bg-danger,rgba(226,75,74,.16))}" +
    ".aw .aw-box.multi{align-items:flex-start}" +
    ".aw .aw-in{all:unset;flex:1;min-width:0;display:block;box-sizing:border-box;font:inherit;font-size:14px;line-height:20px;color:var(--text-primary,#1f1f1e);padding:8px 0;direction:rtl;text-align:right;white-space:pre-wrap;overflow-wrap:anywhere;cursor:text}" +
    ".aw .aw-in::placeholder{color:var(--text-muted,#8f8e88)}" +
    ".aw textarea.aw-in{overflow:hidden;resize:none}" +
    ".aw .aw-end{flex:none;display:flex;align-items:center;gap:8px}" +
    ".aw .aw-box.multi .aw-end{padding-top:11px}" +
    ".aw .aw-cnt{font-size:11px;line-height:1;color:var(--text-muted,#8f8e88);font-variant-numeric:tabular-nums;direction:ltr;white-space:nowrap}" +
    ".aw .aw-box.ch .aw-cnt{color:var(--text-accent,#378add)}" +
    ".aw .aw-box.ov .aw-cnt{color:var(--text-danger,#e24b4a)}" +
    ".aw .aw-pin{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:2px;cursor:pointer;color:var(--text-muted,#8f8e88);font-size:11px;line-height:1;opacity:.55;border-radius:4px;transition:opacity .15s,color .15s}" +
    ".aw .aw-box:hover .aw-pin,.aw .aw-box:focus-within .aw-pin{opacity:1}" +
    ".aw .aw-pin:hover{color:var(--text-primary,#1f1f1e)}" +
    ".aw .aw-pin.on{opacity:1;color:var(--text-accent,#378add)}" +
    ".aw .aw-pin:focus-visible{outline:2px solid var(--border-accent,#378add);outline-offset:2px}" +
    ".aw .aw-pin svg{width:14px;height:14px;fill:currentColor;display:block}" +
    ".aw .aw-err{font-size:12px;color:var(--text-danger,#e24b4a);margin:5px 2px 0}" +
    ".aw .aw-err:empty{display:none}" +
    ".aw .aw-sub{font-size:12px;color:var(--text-muted,#8f8e88);margin:12px 0 6px}" +
    ".aw .aw-hint{font-size:12px;color:var(--text-muted,#8f8e88);margin:-2px 0 10px}" +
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
    ".aw .aw-ctl{display:block;width:100%;height:34px;margin:0;padding:0 10px;background:var(--fill-field,rgba(127,127,127,.06));border:0.5px solid var(--border-strong,rgba(127,127,127,.3));border-radius:var(--radius,8px);color:var(--text-primary,#1f1f1e);font:inherit;font-size:13px;outline:none}" +
    ".aw .aw-ctl:focus{border-color:var(--border-accent,#378add);box-shadow:0 0 0 3px var(--bg-accent-muted,rgba(55,138,221,.16))}" +
    ".aw select.aw-ctl option{background:var(--surface-popover,#303030);color:var(--text-primary,#fff)}" +
    ".aw textarea.aw-ctl{height:auto;padding:8px 10px;resize:vertical}" +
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
    ".aw-copy{width:100%;min-height:120px;margin-top:8px}" +
    ".aw .aw-gsel{display:inline-block;width:auto;min-width:220px;max-width:100%}" +
    ".aw .aw-gname{font-size:14px;font-weight:500}" +
    ".aw .aw-pvbar{display:flex;align-items:center;justify-content:space-between;margin:0 0 6px}" +
    ".aw .aw-pvlbl{font-size:12px;color:var(--text-muted,#8f8e88)}" +
    ".aw .aw-ib{all:unset;box-sizing:border-box;width:30px;height:30px;display:inline-flex;align-items:center;justify-content:center;border-radius:6px;color:var(--text-secondary,#6b6a66);cursor:pointer;transition:background-color .15s,color .15s}" +
    ".aw .aw-ib:hover{background:var(--fill-ghost-hover,rgba(127,127,127,.12));color:var(--text-primary,#1f1f1e)}" +
    ".aw .aw-ib:focus-visible{outline:2px solid var(--border-accent,#378add);outline-offset:1px}" +
    ".aw .aw-ib .aw-ic{width:17px;height:17px}" +
    ".aw .aw-tagl{font-size:11px;color:var(--text-muted,#8f8e88);white-space:nowrap}" +
    ".aw .aw-in.ltr{direction:ltr;text-align:left}" +
    ".aw .aw-secerr{font-size:12px;color:var(--text-danger,#e24b4a);margin:4px 2px 0}" +
    ".aw .aw-secerr:empty{display:none}" +
    ".aw .aw-add{all:unset;cursor:pointer;font-size:12px;color:var(--text-accent,#378add);padding:4px 2px;border-radius:4px}" +
    ".aw .aw-add:focus-visible{outline:2px solid var(--border-accent,#378add)}" +
    ".aw .aw-camp{margin-top:1.75rem;padding-top:1rem;border-top:0.5px solid var(--border,#e4e2dc)}" +
    ".aw .aw-camp>p{font-size:12px;color:var(--text-muted,#8f8e88);margin:0 0 12px}" +
    ".aw .aw-domain{font-size:12px;color:var(--text-muted,#8f8e88);margin:0 0 6px;direction:ltr;text-align:right}" +
    ".aw .aw-snl{font-size:14px;line-height:1.6;color:var(--text-secondary,#6b6a66)}" +
    ".aw .aw-snl b{font-weight:500}" +
    ".aw .aw-tools{display:flex;gap:2px}" +
    ".aw .aw-ib.on{background:var(--bg-accent-muted,rgba(55,138,221,.16));color:var(--text-accent,#378add)}" +
    ".aw .aw-dpv{margin:0 0 1.25rem}" +
    ".aw .aw-paths{display:flex;gap:8px;align-items:flex-start}" +
    ".aw .aw-call{display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:6px 14px;border:0.5px solid var(--border-strong,rgba(127,127,127,.3));border-radius:999px;font-size:13px;color:var(--text-accent,#378add)}" +
    ".aw .aw-call .aw-ic{width:15px;height:15px}" +
    ".aw .aw-calld{display:flex;align-items:center;gap:6px;margin-top:6px;font-size:14px;color:var(--text-accent,#378add)}" +
    ".aw .aw-calld .aw-ic{width:15px;height:15px}" +
    ".aw .aw-paths>.aw-field{flex:1 1 0;min-width:0}" +
    ".aw .aw-dpv[hidden]{display:none}" +
    ".aw .aw-serp.d{max-width:600px;margin:0}" +
    ".aw .aw-serp.m .aw-hl{font-size:18px}" +
    ".aw .one{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".aw .aw-slc{display:flex;gap:8px;overflow-x:auto;margin-top:10px;padding:10px 0 2px;border-top:0.5px solid var(--border,#e4e2dc);scrollbar-width:none}" +
    ".aw .aw-slc::-webkit-scrollbar{display:none}" +
    ".aw .aw-slchip{flex:none;padding:6px 12px;border:0.5px solid var(--border-strong,rgba(127,127,127,.3));border-radius:999px;font-size:13px;color:var(--text-accent,#378add);white-space:nowrap}" +
    ".aw .aw-sld{display:grid;grid-template-columns:1fr 1fr;gap:12px 28px;margin-top:10px;padding-top:10px;border-top:0.5px solid var(--border,#e4e2dc)}" +
    ".aw .aw-sld b{display:block;font-weight:400;font-size:15px;color:var(--text-accent,#378add)}" +
    ".aw .aw-sld span{display:block;font-size:13px;line-height:1.45;color:var(--text-secondary,#6b6a66)}" +
    ".aw .aw-pvnote{font-size:11px;line-height:1.5;color:var(--text-muted,#8f8e88);margin:6px 2px 0}";

  var LIMITS = { headline: 30, description: 90, callout: 25, path: 15, slTitle: 25, slDesc: 35, snippet: 25 };
  /* Google's structured snippet headers; the Hebrew names are ours, for display */
  var HEADERS = [["Amenities", "מתקנים"], ["Brands", "מותגים"], ["Courses", "קורסים"], ["Degree programs", "תוכניות לימוד"],
    ["Destinations", "יעדים"], ["Featured hotels", "מלונות מומלצים"], ["Insurance coverage", "כיסוי ביטוחי"], ["Models", "דגמים"],
    ["Neighborhoods", "שכונות"], ["Service catalog", "שירותים"], ["Shows", "מופעים"], ["Styles", "סגנונות"], ["Types", "סוגים"]];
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
  var ICONS = {
    assets: "M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z",
    mobile: "M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z",
    desktop: "M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z",
    refresh: "M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",
    pencil: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
    eye: "M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z",
    send: "M2.01 21L23 12 2.01 3 2 10l15 2-15 2z",
    "arrow-back-up": "M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z",
    key: "M12.65 10C11.83 7.67 9.61 6 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c2.61 0 4.83-1.67 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z",
    phone: "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
  };
  function icon(name) {
    var ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"), p = document.createElementNS(ns, "path");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "aw-ic");
    p.setAttribute("d", ICONS[name]); s.append(p); return s;
  }
  function pinSvg() {
    var ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"), p = document.createElementNS(ns, "path");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    p.setAttribute("d", "M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z");
    s.append(p); return s;
  }
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function btn(iconName, label) { var b = h("button", "aw-btn"); b.type = "button"; b.append(icon(iconName), " " + label); return b; }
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
  function headerKey(s) {
    s = (s || "").trim();
    for (var i = 0; i < HEADERS.length; i++) if (HEADERS[i][0].toLowerCase() === s.toLowerCase() || HEADERS[i][1] === s) return HEADERS[i][0];
    if (s === "קטלוג שירותים") return "Service catalog";
    return s;
  }
  function headerLabel(k) {
    for (var i = 0; i < HEADERS.length; i++) if (HEADERS[i][0] === k) return HEADERS[i][1];
    return k || "";
  }
  function item(x) {
    if (Array.isArray(x)) return { t: x[0] || "", p: +x[1] || 0 };
    if (x && typeof x === "object") return { t: x.text || "", p: +x.pin || 0 };
    return { t: x || "", p: 0 };
  }
  function slItem(x) {
    if (Array.isArray(x)) return { title: x[0] || "", d1: x[1] || "", d2: x[2] || "", url: x[3] || "" };
    x = x || {};
    return { title: x.title || "", d1: x.desc1 || x.d1 || "", d2: x.desc2 || x.d2 || "", url: x.url || "" };
  }
  function snItem(x) {
    if (!x) return null;
    if (Array.isArray(x)) return { header: headerKey(x[0]), values: (x[1] || []).slice() };
    return { header: headerKey(x.header), values: (x.values || []).slice() };
  }
  function padTo(a, n) { a = a.slice(0, n); while (a.length < n) a.push({ t: "", p: 0 }); return a; }
  /* one shape for every input: campaign assets and a list of ad groups */
  function model(D) {
    var single = !D.groups;
    var groups = single ? [{ name: D.adGroup || D.campaign || "", url: D.finalUrl, paths: D.paths, h: D.headlines, d: D.descriptions, sl: D.sitelinks, sn: D.snippet }] : D.groups;
    return {
      phone: D.phone || "",
      callouts: (D.callouts || []).slice(),
      snippet: single ? null : snItem(D.snippet),
      groups: groups.map(function (g) {
        var paths = (g.paths || []).slice(0, 2);
        while (paths.length < 2) paths.push("");
        return {
          name: g.name || "", url: g.url || "", paths: paths,
          h: padTo((g.h || g.headlines || []).map(item), 15),
          d: padTo((g.d || g.descriptions || []).map(item), 4),
          sl: (g.sl || g.sitelinks || []).map(slItem),
          sn: snItem(g.sn || g.snippet)
        };
      })
    };
  }
  function filled(a) { return a.filter(function (v) { return (v || "").trim(); }).length; }
  function okUrl(v) { return /^https?:\/\/[^\s/]+\.[^\s]+$/i.test((v || "").trim()); }
  function hostOf(v) { var m = /^https?:\/\/([^/]+)/i.exec((v || "").trim()); return m ? m[1] : ""; }

  window.renderAd = function (D, rootId) {
    var host = document.getElementById(rootId || "ad-root");
    if (!host || !D) return;
    var root = host.shadowRoot || host.attachShadow({ mode: "open" });
    var st = h("style"); st.textContent = CSS;

    var O = model(D);
    var S = clone(O);
    var cur = 0, openPop = null, marks = [];

    /* ---------- fields: everything editable, with Google's rules ---------- */
    function dup(list, i, v) {
      var k = (v || "").trim().toLowerCase();
      return !!k && list.some(function (o, j) { return j !== i && (o.t || "").trim().toLowerCase() === k; });
    }
    function snFields(get, origSn, prefix) {
      var f = [], sn = get();
      if (!sn) return f;
      f.push({ sec: "sn", select: true, label: prefix + " – כותרת", get: function () { return get().header; }, orig: origSn ? origSn.header : "", set: function (v) { get().header = v; }, show: headerLabel });
      sn.values.forEach(function (_, i) {
        f.push({ sec: "sn", label: prefix + " – ערך " + (i + 1), max: LIMITS.snippet, ph: "ערך " + (i + 1),
          get: function () { return get().values[i]; }, orig: origSn ? (origSn.values[i] || "") : "", set: function (v) { get().values[i] = v; } });
      });
      return f;
    }
    function snIssue(sn) {
      if (!sn) return "";
      var n = filled(sn.values);
      if (!sn.header && n) return "צריך לבחור כותרת לקטע המידע המובנה.";
      if (sn.header && n < 3) return "קטע מידע מובנה צריך לפחות 3 ערכים.";
      return "";
    }
    function groupFields(gi) {
      var G = S.groups[gi], OG = O.groups[gi], f = [];
      f.push({ sec: "url", ltr: true, label: "כתובת סופית", ph: "https://",
        get: function () { return G.url; }, orig: OG.url, set: function (v) { G.url = v; },
        check: function (v) { return !v.trim() ? "צריך כתובת סופית." : okUrl(v) ? "" : "הכתובת צריכה להתחיל ב-https:// ולהיות כתובת מלאה."; } });
      G.paths.forEach(function (_, i) {
        f.push({ sec: "paths", label: "נתיב " + (i + 1), max: LIMITS.path, ph: "נתיב " + (i + 1),
          get: function () { return G.paths[i]; }, orig: OG.paths[i], set: function (v) { G.paths[i] = v; },
          check: function (v) {
            if (/\s/.test(v)) return "בלי רווחים בנתיב. אפשר מקף.";
            if (i === 1 && v.trim() && !G.paths[0].trim()) return "אי אפשר נתיב 2 בלי נתיב 1.";
            return "";
          } });
      });
      G.h.forEach(function (_, i) {
        f.push({ sec: "h", custom: true, req: i < 3, label: "כותרת " + (i + 1), max: LIMITS.headline, ph: "כותרת",
          get: function () { return G.h[i].t; }, orig: OG.h[i].t, set: function (v) { G.h[i].t = v; },
          pin: { max: 3, get: function () { return G.h[i].p; }, orig: OG.h[i].p, set: function (v) { G.h[i].p = v; } },
          check: function (v) { return dup(G.h, i, v) ? "הכותרת הזו כבר מופיעה. בגוגל כל כותרת צריכה להיות שונה." : ""; } });
      });
      G.d.forEach(function (_, i) {
        f.push({ sec: "d", custom: true, multi: true, req: i < 2, label: "תיאור " + (i + 1), max: LIMITS.description, ph: "תיאור",
          get: function () { return G.d[i].t; }, orig: OG.d[i].t, set: function (v) { G.d[i].t = v; },
          pin: { max: 2, get: function () { return G.d[i].p; }, orig: OG.d[i].p, set: function (v) { G.d[i].p = v; } },
          check: function (v) { return dup(G.d, i, v) ? "התיאור הזה כבר מופיע. בגוגל כל תיאור צריך להיות שונה." : ""; } });
      });
      G.sl.forEach(function (s, i) {
        var o = OG.sl[i] || slItem(null), n = "קישור אתר " + (i + 1);
        function pair() { var a = !!G.sl[i].d1.trim(), b = !!G.sl[i].d2.trim(); return a !== b ? "צריך את שני התיאורים, או אף אחד." : ""; }
        f.push({ sec: "sl", sl: i, tag: "טקסט הקישור", label: n + " – טקסט הקישור", max: LIMITS.slTitle, ph: "טקסט הקישור",
          get: function () { return G.sl[i].title; }, orig: o.title, set: function (v) { G.sl[i].title = v; },
          check: function (v) { return !v.trim() && (G.sl[i].d1.trim() || G.sl[i].d2.trim()) ? "צריך טקסט לקישור." : ""; } });
        f.push({ sec: "sl", sl: i, tag: "תיאור 1", label: n + " – תיאור 1", max: LIMITS.slDesc, ph: "תיאור 1",
          get: function () { return G.sl[i].d1; }, orig: o.d1, set: function (v) { G.sl[i].d1 = v; }, check: pair });
        f.push({ sec: "sl", sl: i, tag: "תיאור 2", label: n + " – תיאור 2", max: LIMITS.slDesc, ph: "תיאור 2",
          get: function () { return G.sl[i].d2; }, orig: o.d2, set: function (v) { G.sl[i].d2 = v; }, check: pair });
        f.push({ sec: "sl", sl: i, ltr: true, tag: "כתובת", label: n + " – כתובת סופית", ph: G.url || "https://",
          get: function () { return G.sl[i].url; }, orig: o.url, set: function (v) { G.sl[i].url = v; },
          check: function (v) { return v.trim() && !okUrl(v) ? "הכתובת צריכה להתחיל ב-https://" : ""; } });
      });
      return f.concat(snFields(function () { return G.sn; }, OG.sn, "קטע מידע מובנה"));
    }
    function campaignFields() {
      var f = [];
      f.push({ sec: "call", ltr: true, label: "נכס שיחה – מספר טלפון", ph: "02-000-0000",
        get: function () { return S.phone; }, orig: O.phone, set: function (v) { S.phone = v; },
        check: function (v) {
          var d = v.replace(/[\s\-()]/g, "");
          if (!d) return "";
          if (!/^(\+972|0)\d{8,9}$/.test(d)) return "מספר ישראלי מלא, למשל 02-123-4567 או 050-123-4567.";
          return "";
        } });
      S.callouts.forEach(function (_, i) {
        f.push({ sec: "co", label: "יתרון " + (i + 1), max: LIMITS.callout, ph: "יתרון",
          get: function () { return S.callouts[i]; }, orig: O.callouts[i] || "", set: function (v) { S.callouts[i] = v; } });
      });
      return f.concat(snFields(function () { return S.snippet; }, O.snippet, "קטע מידע מובנה בקמפיין"));
    }
    function lengthOf(x, v) { return x.custom ? shownLength(v) : len(v); }
    function errorOf(x, v) { return (x.custom ? syntaxError(v) : "") || (x.check ? x.check(v || "") : ""); }
    function textChanged(x) { return (x.get() || "") !== (x.orig || ""); }
    function pinChanged(x) { return !!x.pin && (x.pin.get() || 0) !== (x.pin.orig || 0); }
    function isChanged(x) { return textChanged(x) || pinChanged(x); }
    function isOver(x) { return !!x.max && lengthOf(x, x.get()) > x.max; }
    function groupIssues(gi) {
      var G = S.groups[gi], out = [];
      if (filled(G.h.map(function (o) { return o.t; })) < 3) out.push("צריך לפחות 3 כותרות.");
      if (filled(G.d.map(function (o) { return o.t; })) < 2) out.push("צריך לפחות 2 תיאורים.");
      var sn = snIssue(G.sn); if (sn) out.push(sn);
      return out;
    }
    function stats(list, extra) {
      return { changes: list.filter(isChanged).length, over: list.filter(isOver).length,
        bad: list.filter(function (x) { return errorOf(x, x.get()); }).length, issues: extra };
    }
    function groupStats(gi) { return stats(groupFields(gi), groupIssues(gi)); }
    function campaignStats() { var i = snIssue(S.snippet); return stats(campaignFields(), i ? [i] : []); }
    function allStats() {
      var t = campaignStats();
      S.groups.forEach(function (_, gi) { var g = groupStats(gi); t.changes += g.changes; t.over += g.over; t.bad += g.bad; t.issues = t.issues.concat(g.issues); });
      return t;
    }

    /* ---------- skeleton ---------- */
    var wrap = h("div", "aw");
    var bar = h("div", "aw-bar");
    var gsel = h("select", "aw-ctl aw-gsel"); gsel.setAttribute("aria-label", "קבוצת מודעות");
    if (S.groups.length > 1) bar.append(gsel); else bar.append(h("span", "aw-gname", S.groups[0].name || ""));

    function iconBtn(name, label) { var b = h("button", "aw-ib"); b.type = "button"; b.append(icon(name)); b.title = label; b.setAttribute("aria-label", label); return b; }
    var showDesk = false, showAssets = true;
    var serp = h("div", "aw-serp m"), dserp = h("div", "aw-serp d");
    var pvbar = h("div", "aw-pvbar"), tools = h("div", "aw-tools");
    var deskB = iconBtn("desktop", "תצוגה במחשב"), assetsB = iconBtn("assets", "נכסים: יתרונות, קטעי מידע ושיחה"), shuffleB = iconBtn("refresh", "צירוף אחר");
    tools.append(deskB, assetsB, shuffleB);
    pvbar.append(h("span", "aw-pvlbl", "תצוגה במובייל"), tools);
    var pvnote = h("p", "aw-pvnote", "גוגל מציג נכסים (קישורים, יתרונות, קטעי מידע) רק כשהוא צופה שהם ישפרו את המודעה, ובעיקר במיקומים העליונים. כותרת 3 ותיאור 2 לא תמיד מופיעים.");
    var dpv = h("div", "aw-dpv"); dpv.hidden = true;
    dpv.append(h("p", "aw-pvlbl", "תצוגה במחשב"), dserp);
    dpv.firstChild.style.margin = "0 0 6px";
    var grid = h("div", "aw-fields");
    var pv = h("div", "aw-pv"); pv.append(pvbar, serp, pvnote);
    var main = h("div", "aw-main"); main.append(grid, pv);
    var actions = h("div", "aw-actions");
    var sendB = btn("send", "שלח שינויים לצ'אט ↗");
    var cancelB = btn("arrow-back-up", "בטל שינויים");
    var msg = h("span", "aw-msg");
    actions.append(sendB, cancelB, msg);
    var copyBox = h("div");
    wrap.append(bar, dpv, main, actions, copyBox);
    root.replaceChildren(st, wrap);

    /* ---------- preview: pinned lines take their position, the rest fill the others ---------- */
    var order;
    function resetOrder() { order = { h: range(15), d: range(4), c: range(S.callouts.length) }; }
    function slots(items, n, ord) {
      var used = {}, out = [];
      for (var pos = 1; pos <= n; pos++) {
        var pinned = ord.filter(function (i) { return items[i].p === pos && items[i].t && !used[i]; });
        var cands = pinned.length ? pinned : ord.filter(function (i) { return !items[i].p && items[i].t && !used[i]; });
        if (cands.length) { used[cands[0]] = 1; out.push(cands[0]); }
      }
      return out;
    }
    /* one ad, drawn for a phone or a computer, following Google's per-device display */
    function drawAd(el, mobile) {
      var G = S.groups[cur];
      el.replaceChildren();
      var top = h("div", "aw-top"), fav = h("div", "aw-fav"), who = h("div"), line1 = h("div");
      fav.append(icon("key"));
      var sp = h("b", null, "ממומן"); sp.style.fontWeight = "500";
      line1.append(sp, " · ", S.business || D.business || "");
      var dom = D.domain || hostOf(G.url);
      var url = h("div", "aw-url", [dom].concat(G.paths.filter(function (p) { return p.trim(); })).join(" › "));
      who.append(line1, url); top.append(fav, who); el.append(top);
      var hl = h("div", "aw-hl"), ds = h("div", "aw-ds");
      slots(G.h, 3, order.h).forEach(function (i, k) { if (k) hl.append(" | "); paint(hl, G.h[i].t); });
      slots(G.d, 2, order.d).forEach(function (i, k) { if (k) ds.append(" "); paint(ds, G.d[i].t); });
      el.append(hl, ds);
      /* Google drops whole callouts and snippet values that do not fit; it never cuts one */
      function fit(items, budget, sep, max) {
        var out = [], used = 0;
        items.forEach(function (t) {
          var n = len(t) + (out.length ? sep : 0);
          if (out.length < max && used + n <= budget) { out.push(t); used += n; }
        });
        return out;
      }
      if (showAssets) {
        /* callouts: usually 2 to 6; one line on a computer, run on after the description on a phone */
        var cos = fit(order.c.map(function (i) { return S.callouts[i]; }).filter(function (t) { return (t || "").trim(); }), mobile ? 60 : 80, 3, mobile ? 4 : 6);
        if (cos.length) {
          if (mobile) ds.append(" " + cos.join(" · "));
          else el.append(h("div", "aw-co", cos.join(" · ")));
        }
        /* structured snippet: one line, one header; an ad group's snippet replaces the campaign's */
        var sn = G.sn && G.sn.header && filled(G.sn.values) ? G.sn : S.snippet;
        if (sn && sn.header && filled(sn.values)) {
          var label = headerLabel(sn.header) + ": ";
          var vals = fit(sn.values.filter(function (v) { return (v || "").trim(); }), (mobile ? 46 : 76) - len(label), 2, 10);
          if (vals.length) { var snl = h("div", "aw-snl"); snl.append(h("b", null, label), vals.join(", ")); el.append(snl); }
        }
      }
      /* sitelinks need at least 2: a phone shows up to 8 in a swipeable row; a computer up to 6,
         and when they carry descriptions they usually show as 4 in two columns */
      var links = G.sl.filter(function (s) { return s.title.trim(); });
      if (links.length >= 2) {
        var withDesc = !mobile && links.every(function (s) { return s.d1.trim() && s.d2.trim(); });
        var sls = h("div", mobile ? "aw-slc" : "aw-sld");
        links.slice(0, mobile ? 8 : withDesc ? 4 : 6).forEach(function (s) {
          if (mobile) { sls.append(h("span", "aw-slchip", s.title)); return; }
          var x = h("div"); x.append(h("b", null, s.title));
          if (withDesc) x.append(h("span", null, s.d1), h("span", null, s.d2));
          sls.append(x);
        });
        el.append(sls);
      }
      /* call asset: a call button on a phone, the number on a computer */
      if (showAssets && S.phone.trim()) {
        var num = h("span", null, S.phone.trim()); num.dir = "ltr";
        if (mobile) { var cb = h("div", "aw-call"); cb.append(icon("phone"), "התקשרו"); el.append(cb); }
        else { var cd = h("div", "aw-calld"); cd.append(icon("phone"), num); el.append(cd); }
      }
    }
    function paintPreview() {
      deskB.classList.toggle("on", showDesk); deskB.setAttribute("aria-pressed", String(showDesk));
      assetsB.classList.toggle("on", showAssets); assetsB.setAttribute("aria-pressed", String(showAssets));
      assetsB.title = showAssets ? "הסתרת נכסים (יתרונות, קטעי מידע, שיחה)" : "הצגת נכסים (יתרונות, קטעי מידע, שיחה)";
      assetsB.setAttribute("aria-label", "נכסים: יתרונות, קטעי מידע ושיחה");
      drawAd(serp, true);
      dpv.hidden = !showDesk;
      if (showDesk) drawAd(dserp, false);
    }
    function paintMeta() {
      Array.prototype.forEach.call(gsel.options, function (op, gi) {
        var s = groupStats(gi), extra = [];
        if (s.changes) extra.push(s.changes + " שינויים");
        if (s.over || s.bad || s.issues.length) extra.push("יש שגיאות");
        op.textContent = (S.groups[gi].name || "קבוצה " + (gi + 1)) + (extra.length ? " (" + extra.join(", ") + ")" : "");
      });
    }
    function refresh() { paintPreview(); paintMeta(); marks.forEach(function (m) { m(); }); msg.textContent = ""; }
    S.groups.forEach(function (g, gi) { var op = h("option", null, g.name); op.value = String(gi); gsel.append(op); });

    /* ---------- pop-ups under a field: one open at a time, closed by a click elsewhere or Escape ---------- */
    document.addEventListener("mousedown", function (e) {
      if (openPop && (e.composedPath ? e.composedPath() : [e.target]).indexOf(openPop.field) < 0) closePop();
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
      var inp = h(x.multi ? "textarea" : "input", "aw-in" + (x.ltr ? " ltr" : ""));
      if (x.ph) inp.placeholder = x.ph;
      if (x.multi) inp.rows = 1;
      inp.value = x.get() || "";
      inp.setAttribute("aria-label", x.label);
      var c = h("span", "aw-cnt"), err = h("p", "aw-err");
      function mark() {
        var v = inp.value, n = lengthOf(x, v), e = errorOf(x, v), over = !!x.max && n > x.max;
        if (x.max) c.textContent = n + "/" + x.max;
        err.textContent = e;
        box.classList.toggle("ov", over || !!e);
        box.classList.toggle("ch", isChanged(x) && !over && !e);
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
          if (p) pb.append(String(p));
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
      var endBox = h("span", "aw-end");
      if (x.tag) endBox.append(h("span", "aw-tagl", x.tag));
      if (x.max) endBox.append(c);
      if (pb) endBox.append(pb);
      box.append(inp, endBox);
      field.append(box, err);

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
      marks.push(mark);
      mark();
      return field;
    }
    function editSelect(x) {
      var field = h("div", "aw-field");
      var sel = h("select", "aw-ctl"); sel.setAttribute("aria-label", x.label);
      var none = h("option", null, "בחירת כותרת"); none.value = ""; sel.append(none);
      HEADERS.forEach(function (o) { var op = h("option", null, o[1] + " · " + o[0]); op.value = o[0]; sel.append(op); });
      if (x.get() && !HEADERS.some(function (o) { return o[0] === x.get(); })) { var od = h("option", null, x.get()); od.value = x.get(); sel.append(od); }
      sel.value = x.get() || "";
      sel.onchange = function () { x.set(sel.value); refresh(); };
      field.append(sel);
      return field;
    }
    function rows(list) {
      var box = h("div"), last = null;
      list.forEach(function (x) {
        if (x.sec === "sl" && x.sl !== last) { box.append(h("p", "aw-sub", "קישור אתר " + (x.sl + 1))); last = x.sl; }
        box.append(x.select ? editSelect(x) : editInput(x));
      });
      return box;
    }
    function sectionWithIssue(title, body, issue) {
      var s = section(title, body), e = h("p", "aw-secerr");
      s.append(e);
      marks.push(function () { e.textContent = issue(); });
      return s;
    }
    function snSection(title, getSn, setSn, all) {
      var sn = getSn(), body = h("div");
      if (!sn) {
        var add = h("button", "aw-add", "+ הוספת קטע מידע מובנה"); add.type = "button";
        add.onclick = function () { setSn({ header: "", values: ["", "", ""] }); paintLists(); refresh(); };
        body.append(add);
        return section(title, body);
      }
      body.append(rows(all.filter(function (x) { return x.sec === "sn"; })));
      if (sn.values.length < 10) {
        var more = h("button", "aw-add", "+ הוספת ערך"); more.type = "button";
        more.onclick = function () { getSn().values.push(""); paintLists(); refresh(); };
        body.append(more);
      }
      return sectionWithIssue(title, body, function () { return snIssue(getSn()); });
    }
    function paintLists() {
      closePop();
      marks = [];
      var G = S.groups[cur], gf = groupFields(cur), cf = campaignFields();
      function of(sec, list) { return list.filter(function (x) { return x.sec === sec; }); }
      var list = [];
      list.push(section("כתובת סופית", rows(of("url", gf))));
      var pathsBody = h("div"); var pathRow = rows(of("paths", gf)); pathRow.className = "aw-paths";
      pathsBody.append(h("p", "aw-domain", (D.domain || hostOf(G.url) || "") + " /"), pathRow);
      list.push(section("נתיב תצוגה", pathsBody));
      var hs = sectionWithIssue("כותרות", rows(of("h", gf)), function () {
        return filled(G.h.map(function (o) { return o.t; })) < 3 ? "צריך לפחות 3 כותרות." : "";
      });
      hs.insertBefore(h("p", "aw-hint", "הקלידו { כדי להוסיף מילת מפתח, ספירה לאחור או מיקום."), hs.children[1]);
      list.push(hs);
      list.push(sectionWithIssue("תיאורים", rows(of("d", gf)), function () {
        return filled(G.d.map(function (o) { return o.t; })) < 2 ? "צריך לפחות 2 תיאורים." : "";
      }));
      if (G.sl.length) list.push(section("קישורי אתר של הקבוצה", rows(of("sl", gf))));
      list.push(snSection("קטע מידע מובנה של הקבוצה", function () { return S.groups[cur].sn; }, function (v) { S.groups[cur].sn = v; }, gf));
      var camp = h("div", "aw-camp");
      camp.append(h("p", null, "ברמת הקמפיין, משותף לכל קבוצות המודעות"));
      camp.append(section("נכס שיחה", rows(of("call", cf))));
      if (S.callouts.length) { var cos = section("יתרונות", rows(of("co", cf))); cos.style.marginTop = "1.25rem"; camp.append(cos); }
      var cs = snSection("קטע מידע מובנה של הקמפיין", function () { return S.snippet; }, function (v) { S.snippet = v; }, cf);
      cs.style.marginTop = "1.25rem";
      camp.append(cs);
      list.push(camp);
      grid.replaceChildren.apply(grid, list);
      grid.querySelectorAll("textarea.aw-in").forEach(function (t) { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; });
    }

    /* ---------- message for the chat: only what changed, by ad group ---------- */
    function pinName(p) { return p ? "מיקום " + p : "ללא הצמדה"; }
    function shown(x, v) { return x.show ? x.show(v) : v; }
    function lines(list) {
      var out = [];
      list.filter(isChanged).forEach(function (x) {
        if (textChanged(x)) out.push("- " + x.label + ": \"" + shown(x, x.orig || "") + "\" ← \"" + shown(x, x.get() || "") + "\"");
        if (pinChanged(x)) out.push("- " + x.label + " – הצמדה: \"" + pinName(x.pin.orig) + "\" ← \"" + pinName(x.pin.get()) + "\"");
      });
      return out;
    }
    function buildMessage() {
      var out = ["עדכן קמפיין: " + (D.client || "") + " · " + (D.campaign || "")];
      S.groups.forEach(function (g, gi) {
        var l = lines(groupFields(gi));
        if (l.length) out.push("[" + (g.name || "קבוצה " + (gi + 1)) + "]", l.join("\n"));
      });
      var c = lines(campaignFields());
      if (c.length) out.push("[ברמת הקמפיין]", c.join("\n"));
      return out.join("\n");
    }

    gsel.onchange = function () { cur = +gsel.value; resetOrder(); paintLists(); refresh(); };
    deskB.onclick = function () { showDesk = !showDesk; paintPreview(); };
    assetsB.onclick = function () { showAssets = !showAssets; paintPreview(); };
    shuffleB.onclick = function () {
      order = { h: shuffle(range(15)), d: shuffle(range(4)), c: shuffle(range(S.callouts.length)) };
      paintPreview();
    };
    cancelB.onclick = function () {
      S = clone(O); copyBox.replaceChildren();
      paintLists(); refresh();
    };
    sendB.onclick = function () {
      copyBox.replaceChildren();
      var t = allStats();
      function say(cls, text) { msg.className = "aw-msg " + cls; msg.textContent = text; }
      if (!t.changes) return say("aw-bad", "עדיין לא שיניתם אף שדה.");
      if (t.bad || t.issues.length) return say("aw-bad", "יש שדות שלא עומדים בכללים של גוגל. תקנו אותם לפני השליחה (הקבוצות המסומנות ברשימה).");
      if (t.over) return say("aw-bad", "יש שדות שחורגים מהמגבלה. קצרו אותם לפני השליחה.");
      var text = buildMessage();
      var fn = typeof window.sendPrompt === "function" ? window.sendPrompt : null;
      if (fn) { fn(text); say("aw-ok", t.changes + " שינויים הועברו לתיבת ההודעה. לחצו שלח."); }
      else {
        say("aw-bad", "אין כאן חיבור לצ'אט. העתיקו את הטקסט:");
        var ta = h("textarea", "aw-ctl aw-copy"); ta.value = text; ta.readOnly = true; copyBox.append(ta);
      }
    };

    resetOrder();
    paintLists();
    refresh();
  };
})();
