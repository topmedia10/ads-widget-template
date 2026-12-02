# ads-widget-template

A Google Ads responsive search ad preview, loaded into a chat widget from jsDelivr.
This repository holds only the template code. Campaign data is passed in by the widget.

```html
<div id="ad-root"></div>
<script src="https://cdn.jsdelivr.net/gh/topmedia10/ads-widget-template@v1.1.0/ads-widget.js"></script>
<script>renderAd({ client, campaign, business, domain, paths, phone, headlines, descriptions, callouts, sitelinks, keywords })</script>
```

Publish a change with a new tag (v1.0.1, ...) and point the widget at it: jsDelivr caches a tag's files permanently.

## Edit mode (v1.1.0)

"מצב עריכה" turns every field into an input with live character counts. "שלח שינויים לצ'אט" puts only the changed fields into the chat message box through `sendPrompt`; the user presses send. Lines over their limit block sending.
