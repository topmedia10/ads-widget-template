# ads-widget-template

A Google Ads responsive search ad preview, loaded into a chat widget from jsDelivr.
This repository holds only the template code. Campaign data is passed in by the widget.

```html
<div id="ad-root"></div>
<script src="https://cdn.jsdelivr.net/gh/topmedia10/ads-widget-template@v1.3.0/ads-widget.js"></script>
<script>renderAd({ client, campaign, business, domain, finalUrl, paths, phone, headlines, descriptions, callouts, sitelinks })</script>
```

Publish a change with a new tag (v1.0.1, ...) and point the widget at it: jsDelivr caches a tag's files permanently.

## Edit mode (v1.1.0)

"מצב עריכה" turns every field into an input with live character counts. "שלח שינויים לצ'אט" puts only the changed fields into the chat message box through `sendPrompt`; the user presses send. Lines over their limit block sending.

## Pinning and customizers (v1.2.0)

A headline or description is a string, or `{ text, pin }` (pin 1-3 for headlines, 1-2 for descriptions).
In edit mode the pin button opens Google's pin options, and typing `{` opens Google's menu:
`{KeyWord:default}` / `{Keyword:default}` / `{keyword:default}`, `{COUNTDOWN(yyyy-MM-dd HH:mm:ss,days)}` or
`{GLOBAL_COUNTDOWN(...)}`, and `{LOCATION(City|State|Country):default}`. Clicking inside one reopens its dialog.
Business name and phone are not editable, keywords are not shown, and counts appear only in edit mode.

## Google Ads look (v1.3.0)

The widget looks like the Google Ads ad editor and always opens ready to edit: cards for the final URL
(optional `finalUrl`), display path, headlines, descriptions, callouts and sitelinks (`desc2` optional),
and a phone or desktop preview. Icons are inline SVG, so the widget needs no icon font.
