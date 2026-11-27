# Website enquiry forms: setup

Both website forms send enquiries through the website's own server, which then saves each one in a Google Sheet:

- the **Contact Us** form on the homepage
- the **Submit Technical Enquiry** pop-up on the product pages

Each enquiry is one new row in the Sheet. If you set it up, the server also sends a WhatsApp alert.

> **Until steps 1–3 are done, the forms do not work.** Visitors see:
> "Couldn't send. Please call +91-9943917774 or email marketing@gishnugears.in."
> The forms never show a fake "success" message.

---

## 1. Create the Google Sheet and script (about 10 minutes)

1. Create a new Google Sheet, e.g. **"Gishnu Gears – Website Enquiries"**, in the Google account that should own the enquiries.
2. In the Sheet, open **Extensions → Apps Script**.
3. Delete the sample code and paste in the whole of [`apps-script.gs`](./apps-script.gs).
4. Optional, but recommended: in the script, set a secret password:
   ```js
   var SHARED_SECRET = "choose-a-long-random-string";
   ```
   Use the same value for `ENQUIRY_SHEET_SECRET` on the website (step 2). This stops anyone who finds the script URL from adding rows.
5. Click **Save**.
6. Click **Deploy → New deployment**:
   - Select type: **Web app**
   - Description: `Website enquiries`
   - Execute as: **Me**
   - Who has access: **Anyone**. The website server must be able to reach the script. Nobody can read the Sheet through this URL.
7. Click **Deploy**, then approve the permissions Google asks for (the script needs to edit this Sheet).
8. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/AKfy…/exec`.

**Check:** open the Web app URL in a browser. You should see `{"ok":true,"service":"gishnu-gears-enquiries"}`.

The first enquiry automatically creates an **Enquiries** tab with these columns:

| Timestamp | Reference ID | Form type | Name | Email | Phone | Company | Category | Model | Message | Page URL |
|---|---|---|---|---|---|---|---|---|---|---|

- **Form type** is either "Contact form" or "Product enquiry".
- **Reference ID** (e.g. `GG-RFQ-482913`) is the same ID the visitor sees after sending a product enquiry.

> If you change the script later, use **Deploy → Manage deployments → Edit → Version: New version**. This keeps the same URL.

## 2. Set the website environment variables

Set these in your hosting provider (e.g. Vercel → Project → Settings → Environment Variables), then **redeploy**:

| Variable | Value |
|---|---|
| `ENQUIRY_SHEET_WEBHOOK_URL` | The Web app URL from step 1.8 |
| `ENQUIRY_SHEET_SECRET` | The same value as `SHARED_SECRET` in the script (or leave empty if you left it empty there) |

These are **server-only** settings. Visitors' browsers never see them.

## 3. Test

1. Submit the Contact form on the homepage with test details.
2. Open a product (e.g. Products → G-SERIES → GU - 162 - 337) and submit an enquiry.
3. Both should show the normal success message, and both should appear as new rows in the Sheet.

If you see the "Couldn't send" message instead, check:
- the URL ends in `/exec`, not `/dev`;
- the deployment access is **Anyone**;
- the secret matches on both sides;
- the hosting logs, which include a line starting with `[enquiry]` that explains the problem.

## 4. Optional: WhatsApp alert for each enquiry

If these variables are not set, the WhatsApp alert is skipped. If the alert fails, the enquiry is **still saved** to the Sheet and the visitor still sees success.

### Option A: CallMeBot (free, quick, for alerts to your own number)
1. From the WhatsApp number that should receive alerts, follow the instructions at callmebot.com to get an API key. You send their number a fixed activation message.
2. Set:

| Variable | Value |
|---|---|
| `WHATSAPP_PROVIDER` | `callmebot` |
| `WHATSAPP_API_KEY` | the apikey CallMeBot sends you |
| `WHATSAPP_TO` | the receiving number in international format, e.g. `919943917774` |

### Option B: WhatsApp Cloud API (Meta Business, official)
1. Set up a WhatsApp Business app in Meta for Developers and get a **permanent access token** and the **phone number ID** of the sending number.
2. Set:

| Variable | Value |
|---|---|
| `WHATSAPP_PROVIDER` | `meta` |
| `WHATSAPP_API_KEY` | the access token |
| `WHATSAPP_PHONE_NUMBER_ID` | the sender's phone number ID |
| `WHATSAPP_TO` | the recipient number, e.g. `919943917774` |

> Meta only delivers free-form text to a number that has messaged the business in the last 24 hours. For guaranteed alerts, an approved message template is needed. CallMeBot doesn't have this limit for your own number.

Redeploy after changing any variable.

## Spam protection (built in)

- **Hidden "website" field (honeypot):** people can't see it, but bots fill it in. Those submissions are quietly dropped.
- **Rate limit:** at most 5 enquiries per 10 minutes from one IP address. Extra attempts show the "Couldn't send" message. The limit is kept per server instance, so it is a basic guard, not a guarantee.
- **Server-side checks:** name, a valid email and a message are required, plus phone for the product enquiry. Category must be one of the four divisions. Field lengths are capped.
