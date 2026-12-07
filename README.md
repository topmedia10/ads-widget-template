# ads-widget-template

A Google Ads responsive search ad editor, loaded into a chat widget from jsDelivr.
This repository holds only the template code. Campaign data is passed in by the widget.

```html
<div id="ad-root"></div>
<script src="https://cdn.jsdelivr.net/gh/topmedia10/ads-widget-template@v2.5.1/ads-widget.js"></script>
<script>renderAd({ client, campaign, business, domain, phone, callouts, snippet, groups: [
  { name, url, paths: [p1, p2], h: [...], d: [...], sl: [[title, desc1, desc2, url?]], sn: [header, [values]] }
] })</script>
```

Publish a change with a new tag and point the widget at it: jsDelivr caches a tag's files permanently.

## What it does (v2.5.0)

- One widget per campaign. A select switches ad groups; edits are kept per group.
- Always editable, beside a mobile preview. Its icons: desktop (opens a desktop preview above the editor,
  under the ad group select), assets (hides or shows callouts and snippets; sitelinks and the call asset stay), shuffle.
- The preview follows Google's per-device display: up to 3 headlines and 2 descriptions on both; sitelinks
  (at least 2) up to 8 in a swipeable row on a phone and up to 6 with descriptions on a computer; up to 10
  callouts as fit (usually 2 to 6), on their own line on a computer and run on after the description on a
  phone; one structured snippet line with the values that fit; Google drops whole items rather than cutting
  them. On a computer, sitelinks with descriptions show as 4 in two columns. An ad group's snippet replaces
  the campaign's.
- `phone` is a campaign call asset, editable in the fields. It shows on a phone only, as a button with the
  number, and stays when the assets icon hides callouts and snippets.
- Google's limits and rules: headlines 3-15 of 30 characters, descriptions 2-4 of 90, unique headlines and
  descriptions, two display paths of 15 without spaces, sitelink text 25 with both or neither of two
  35-character descriptions, structured snippets with a header from Google's 13 and 3-10 values of 25,
  callouts of 25, valid final URLs.
- Pinning, and Google's `{` menu for keyword insertion, countdown and location.
- Callouts and a campaign snippet are campaign level; sitelinks and `sn` belong to the ad group.
- "שלח שינויים לצ'אט" puts only the changes, grouped by ad group, into the chat's message box through `sendPrompt`.
- Renders in a shadow root, so the host page's input and button styles cannot reach it.
