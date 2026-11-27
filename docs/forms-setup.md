# Website enquiry forms: setup guide

This guide connects the two website forms to your Google Sheet and email:
- the **Contact Us** form on the homepage
- the **Submit Technical Enquiry** pop-up on the product pages

When it's done, every enquiry:
1. is saved as a new row in your Google Sheet, and
2. sends an email alert to your team. You can reply to that email to answer the customer directly.

No coding is needed. Allow about 15 minutes.

> **Until these steps are done, the forms will not send.** Visitors see:
> "Couldn't send. Please call +91-9943917774 or email marketing@gishnugears.in."

---

## Step 1: Add the script to your Google Sheet

1. Open (or create) the Google Sheet that should collect the enquiries, in the Google account that should own them.
2. In the menu, click **Extensions → Apps Script**. A new tab opens.
3. Delete all the code you see there.
4. Open the file **`apps-script.gs`** (it is in the same folder as this guide), copy **everything** in it, and paste it into the Apps Script editor.
5. Click the **Save** icon (💾).

## Step 2: Add the settings (Script Properties)

1. In the Apps Script tab, click the **gear icon (Project Settings)** on the left.
2. Scroll down to **Script Properties** and click **Add script property**.
3. Add these, one per row:

| Property | Value | Required? |
|---|---|---|
| `ENQUIRY_SECRET` | A long random password you make up, e.g. `gg-7Hq2-Xm9p-41Lz-Rt8c`. You will enter the **same** value on the website in Step 5. | **Required** |
| `ALERT_EMAILS` | Who receives the email alerts: `marketing@gishnugears.in`. For several people, separate addresses with commas: `marketing@gishnugears.in, sales@gishnugears.in` | **Required** for email alerts (without it, rows are still saved but no emails are sent) |
| `SHEET_NAME` | The name of the tab to write to, e.g. `Enquiries`. Leave it out to use the first tab. | Optional |

4. Click **Save script properties**.

## Step 3: Run the test once and approve the permissions

1. Click the **Editor** icon (`< >`) on the left to go back to the code.
2. At the top, choose **`testSetup`** from the function drop-down, then click **Run**.
3. Google asks for permission. Click **Review permissions** and choose your Google account.
4. You may see **"Google hasn't verified this app"**. This is normal, because the script belongs to you and isn't a public app:
   - Click **Advanced**.
   - Click **Go to [your project name] (unsafe)**.
   - Click **Allow**.
5. When it finishes:
   - The Sheet has a bold header row: *Timestamp (IST), Reference, Form, Name, Email, Phone, Company, Category, Model, Message, Page URL, Email Alert Status*.
   - The `ALERT_EMAILS` addresses (e.g. marketing@gishnugears.in) receive a test email, "Gishnu Gears Website – enquiry alerts are set up". If the log says `ALERT_EMAILS is not set`, add it (Step 2) and run `testSetup` again.

## Step 4: Publish the script as a web app

1. Click **Deploy → New deployment** (top right).
2. Click the gear next to **Select type** and choose **Web app**.
3. Fill in:
   - **Description:** `Website enquiries`
   - **Execute as:** **Me**
   - **Who has access:** **Anyone**. This lets the website send enquiries in; nobody can read your Sheet through it.
4. Click **Deploy**. If asked, approve permissions again (as in Step 3).
5. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/AKfy…/exec`.

## Step 5: Connect the website

In the website hosting dashboard (e.g. Vercel → Project → Settings → Environment Variables), add:

| Variable | Value |
|---|---|
| `ENQUIRY_SHEET_WEBHOOK_URL` | The Web app URL from Step 4 (ending in `/exec`) |
| `ENQUIRY_SHEET_SECRET` | Exactly the same value as `ENQUIRY_SECRET` from Step 2 |

Then **redeploy** the website so the new settings take effect.

## Step 6: Check that everything works

1. **Is the script online?** Open the Web app URL in a browser. You should see:
   `{"ok":true,"message":"Gishnu Gears enquiry endpoint is running"}`
2. **Does the script save and email?** In the Apps Script editor, choose **`testEnquiry`** and click **Run**. A row marked **TEST** appears in the Sheet, an alert email arrives, and the last column says **Sent**.
3. **Do the website forms work?**
   - Homepage → **Contact Us** → submit with the name **TEST**.
   - **Products** → open any product → **Submit Enquiry** → submit with the name **TEST**.

   Both should show the normal success message, add a row to the Sheet and send an alert email. You can delete the TEST rows afterwards.

If a form shows **"Couldn't send…"**, check:
- `ENQUIRY_SHEET_SECRET` on the website matches `ENQUIRY_SECRET` in the script **exactly**;
- the URL ends in `/exec`;
- **Who has access** is **Anyone**;
- you redeployed the website after adding the variables.

## Updating the script later (keeping the same URL)

If you change the code or need a new version of `apps-script.gs`:
1. Paste the new code and click **Save**.
2. Click **Deploy → Manage deployments**.
3. Click the **pencil (Edit)** icon on the existing deployment.
4. Under **Version**, choose **New version**, then click **Deploy**.

The Web app URL stays the same, so nothing needs to change on the website.

> Don't use **New deployment** for updates: it creates a **new URL**, and the website would still be sending to the old one.

Changing a Script Property (e.g. adding another alert email) takes effect immediately. No redeploy is needed.

---

## Good to know

- **Email limit:** a normal Gmail account can send about **100 emails a day** through Apps Script (Google Workspace accounts get more). If the limit is reached, enquiries are **still saved** to the Sheet, and the *Email Alert Status* column shows `Failed: …`.
- **Who gets the alerts:** the addresses in the `ALERT_EMAILS` Script Property. Changes take effect immediately; no redeploy is needed.
- **Email alert status:** each row's last column shows `Sent`, `Failed: <reason>`, or `Skipped: ALERT_EMAILS not set`.
- **Replying:** alert emails come from "Gishnu Gears Website", with the reply address set to the customer's email.
- **Timestamps** are Indian Standard Time, in the format `dd-MM-yyyy HH:mm:ss`.
- **Reference:** each enquiry gets a reference such as `GG-RFQ-482913`. Product-enquiry visitors see the same reference on screen.
- **Spam protection:** the website drops submissions that fill in a hidden trap field, limits each visitor to 5 enquiries per 10 minutes, and checks required fields. The script checks the secret and required fields again, and stops spreadsheet formulas from being injected.
- **WhatsApp alerts:** not enabled. The website has optional support, but it stays off unless `WHATSAPP_PROVIDER`, `WHATSAPP_API_KEY` and `WHATSAPP_TO` are set.
