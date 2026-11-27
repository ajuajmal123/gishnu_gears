/**
 * Gishnu Gears – website enquiry receiver (Google Apps Script web app)
 *
 * Bound to the company's enquiry Google Sheet. The website's server (/api/enquiry)
 * POSTs one JSON object per enquiry; this script saves it as a row, then emails an alert.
 *
 * Script Properties (Project Settings → Script Properties):
 *   ENQUIRY_SECRET  (required) same value as ENQUIRY_SHEET_SECRET on the website
 *   ALERT_EMAILS    (optional) comma-separated; defaults to marketing@gishnugears.in
 *   SHEET_NAME      (optional) tab to write to; defaults to the first sheet
 *
 * Deploy: Deploy → New deployment → Web app, Execute as: Me, Who has access: Anyone.
 * "Anyone" only makes the URL reachable; every request must carry the secret.
 * Full steps: docs/forms-setup.md
 *
 * Security notes
 * - Secret compared in constant time; failures return generic errors.
 * - Values written to the sheet are protected against formula injection.
 * - All user input is HTML-escaped in the alert email; only http(s) links are rendered.
 * - No personal data is written to logs.
 */

/**
 * Limits the script's Google permission to THIS spreadsheet only
 * (instead of "all your Google Sheets"). Do not remove.
 * @OnlyCurrentDoc
 */

const HEADERS = [
  "Timestamp (IST)", "Reference", "Form", "Name", "Email", "Phone",
  "Company", "Category", "Model", "Message", "Page URL", "Email Alert Status",
];

/** Maximum length kept for each field (longer values are cut). */
const LIMITS = {
  reference: 40, form: 40, formType: 20, name: 120, email: 200, phone: 30,
  company: 160, category: 80, model: 160, message: 5000, pageUrl: 500,
};

/** Only the message may contain line breaks; other fields are collapsed to one line. */
const MULTILINE_FIELDS = ["message"];

const TIMEZONE = "Asia/Kolkata";
const SENDER_NAME = "Gishnu Gears Website";

/** Enquiry alerts go here unless the ALERT_EMAILS Script Property is set (which replaces it). */
const DEFAULT_ALERT_EMAILS = "marketing@gishnugears.in";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// ---------------------------------------------------------------------------
// Web app entry points
// ---------------------------------------------------------------------------

function doPost(e) {
  let data;
  try {
    data = JSON.parse((e && e.postData && e.postData.contents) || "");
  } catch (err) {
    return json_({ ok: false, error: "invalid_json" });
  }
  return json_(handleEnquiry_(data));
}

/** Opening the web-app URL in a browser shows this; use it to check the deployment. */
function doGet() {
  return json_({ ok: true, message: "Gishnu Gears enquiry endpoint is running" });
}

// ---------------------------------------------------------------------------
// Core logic
// ---------------------------------------------------------------------------

/** Authenticates, validates, saves the row, then sends the alert. Returns { ok, reference } or { ok: false, error }. */
function handleEnquiry_(raw) {
  // 1) Authenticate. Errors are deliberately generic for unauthenticated callers.
  const expectedSecret = PropertiesService.getScriptProperties().getProperty("ENQUIRY_SECRET");
  if (!raw || typeof raw !== "object" || typeof raw.secret !== "string" || !raw.secret) {
    return { ok: false, error: "unauthorized" };
  }
  if (!expectedSecret || !secretsMatch_(raw.secret, expectedSecret)) {
    return { ok: false, error: "unauthorized" };
  }

  // 2) Clean and validate.
  const d = cleanFields_(raw);
  if (!d.reference) return { ok: false, error: "missing_reference" };
  if (!d.name) return { ok: false, error: "missing_name" };
  if (!d.email) return { ok: false, error: "missing_email" };
  if (!EMAIL_RE.test(d.email)) return { ok: false, error: "invalid_email" };
  // Mirrors the website forms: phone is required on the product enquiry (and test submissions).
  if ((d.formType === "enquiry" || d.form === "TEST") && !d.phone) return { ok: false, error: "missing_phone" };

  // 3) Save the row first, under a lock so simultaneous submissions never collide.
  const timestamp = Utilities.formatDate(new Date(), TIMEZONE, "dd-MM-yyyy HH:mm:ss");
  let sheet;
  let rowNumber;
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    sheet = getSheet_();
    rowNumber = sheet.getLastRow() + 1;
    const row = [
      timestamp, d.reference, d.form, d.name, d.email, d.phone,
      d.company, d.category, d.model, d.message, d.pageUrl, "Pending",
    ].map(safeCell_);
    sheet.getRange(rowNumber, 1).setNumberFormat("@"); // keep the IST timestamp as plain text
    sheet.getRange(rowNumber, 1, 1, row.length).setValues([row]);
    SpreadsheetApp.flush();
  } catch (err) {
    console.error("Saving the enquiry row failed: " + errorMessage_(err));
    return { ok: false, error: "save_failed" };
  } finally {
    lock.releaseLock();
  }

  // 4) Email alert: never blocks saving; the outcome is written to the row.
  let status;
  try {
    status = sendAlert_(d, timestamp) ? "Sent" : "Skipped: no alert email address";
  } catch (err) {
    status = "Failed: " + errorMessage_(err);
  }
  try {
    sheet.getRange(rowNumber, HEADERS.length).setValue(safeCell_(status.slice(0, 300)));
  } catch (err) {
    console.error("Writing the email status failed: " + errorMessage_(err));
  }

  return { ok: true, reference: d.reference };
}

/** Trims every known field, caps its length and collapses line breaks in single-line fields. */
function cleanFields_(raw) {
  const d = {};
  Object.keys(LIMITS).forEach((key) => {
    let value = raw[key] == null ? "" : String(raw[key]);
    if (MULTILINE_FIELDS.indexOf(key) === -1) value = value.replace(/[\r\n\t]+/g, " ");
    value = value.trim();
    d[key] = value.length > LIMITS[key] ? value.slice(0, LIMITS[key]) : value;
  });
  return d;
}

/** Sheet from SHEET_NAME (or the first sheet), with a bold, frozen header row created if empty. */
function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const name = PropertiesService.getScriptProperties().getProperty("SHEET_NAME");
  const sheet = (name && ss.getSheetByName(name)) || ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Alert recipients: ALERT_EMAILS Script Property if set, otherwise DEFAULT_ALERT_EMAILS. */
function alertRecipients_() {
  const value = PropertiesService.getScriptProperties().getProperty("ALERT_EMAILS") || DEFAULT_ALERT_EMAILS;
  return value.split(",").map((s) => s.trim()).filter(Boolean).join(",");
}

/** Sends the alert email. Returns false if there is no recipient; throws if sending fails. */
function sendAlert_(d, timestamp) {
  const to = alertRecipients_();
  if (!to) return false;

  const who = d.name + (d.company ? " (" + d.company + ")" : "");
  const subject = ["New Website Enquiry", d.form || "Enquiry", who].filter(Boolean).join(" – ");

  const sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  const pageLink = isHttpUrl_(d.pageUrl) ? d.pageUrl : "";
  const fields = [
    ["Reference", d.reference], ["Received (IST)", timestamp], ["Form", d.form],
    ["Name", d.name], ["Email", d.email], ["Phone", d.phone], ["Company", d.company],
    ["Category", d.category], ["Model", d.model], ["Message", d.message], ["Page URL", d.pageUrl],
  ];

  const cell = "padding:6px 12px;border:1px solid #e2e8f0";
  const rows = fields.map(([label, value]) =>
    '<tr><th align="left" valign="top" style="' + cell + ';background:#f1f3f5;white-space:nowrap">' + escapeHtml_(label) +
    '</th><td style="' + cell + '">' + escapeHtml_(value || "–").replace(/\n/g, "<br>") + "</td></tr>"
  ).join("");

  const htmlBody =
    '<div style="font-family:Arial,sans-serif;font-size:14px;color:#0f1c28">' +
    "<p>A new enquiry was submitted on the Gishnu Gears website.</p>" +
    '<table cellspacing="0" cellpadding="0" style="border-collapse:collapse">' + rows + "</table>" +
    '<p><a href="' + escapeHtml_(sheetUrl) + '">Open the enquiries sheet</a>' +
    (pageLink ? ' · <a href="' + escapeHtml_(pageLink) + '">Page the enquiry came from</a>' : "") + "</p>" +
    '<p style="color:#6b7280;font-size:12px">Reply to this email to answer the customer directly.</p></div>';

  const body =
    "A new enquiry was submitted on the Gishnu Gears website.\n\n" +
    fields.map(([label, value]) => label + ": " + (value || "-")).join("\n") +
    "\n\nEnquiries sheet: " + sheetUrl + "\n";

  const options = { to, subject, body, htmlBody, name: SENDER_NAME };
  if (EMAIL_RE.test(d.email)) options.replyTo = d.email;
  MailApp.sendEmail(options);
  return true;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Constant-time comparison of two secrets (compares SHA-256 digests). */
function secretsMatch_(given, expected) {
  const a = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, given, Utilities.Charset.UTF_8);
  const b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, expected, Utilities.Charset.UTF_8);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

/** Prevents spreadsheet formula injection: values starting with = + - @ tab or CR get a leading apostrophe. */
function safeCell_(value) {
  const s = value == null ? "" : String(value);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function isHttpUrl_(value) {
  return /^https?:\/\/[^\s]+$/i.test(value || "");
}

function escapeHtml_(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function errorMessage_(err) {
  return err && err.message ? err.message : String(err);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ---------------------------------------------------------------------------
// Run these from the Apps Script editor (select the function → Run)
// ---------------------------------------------------------------------------

/** Run once: authorizes permissions, creates the header row and sends a test email to the alert recipients. */
function testSetup() {
  if (!PropertiesService.getScriptProperties().getProperty("ENQUIRY_SECRET")) {
    console.warn("Script Property ENQUIRY_SECRET is not set. The website cannot submit until it is.");
  }
  const sheet = getSheet_();
  console.log("Sheet ready: " + sheet.getName());

  const to = alertRecipients_();
  if (!to) {
    console.warn("No alert email address: rows will be saved but no email alerts will be sent.");
    return;
  }
  MailApp.sendEmail({
    to,
    subject: "Gishnu Gears Website – enquiry alerts are set up",
    body: "This is a test email from the Gishnu Gears enquiry script. Website enquiries will be saved to:\n" +
      SpreadsheetApp.getActiveSpreadsheet().getUrl(),
    name: SENDER_NAME,
  });
  console.log("Test email sent to: " + to + " (remaining daily email quota: " + MailApp.getRemainingDailyQuota() + ")");
}

/** Simulates one full submission (row + email), marked "TEST". */
function testEnquiry() {
  const result = handleEnquiry_({
    secret: PropertiesService.getScriptProperties().getProperty("ENQUIRY_SECRET") || "",
    reference: "GG-RFQ-TEST" + Math.floor(Math.random() * 1000),
    form: "TEST",
    formType: "enquiry",
    name: "TEST – please ignore",
    email: "test@example.com",
    phone: "+91 00000 00000",
    company: "TEST",
    category: "Standard Gearboxes",
    model: "TEST",
    message: "This is a test enquiry created by testEnquiry() in the Apps Script editor.",
    pageUrl: "https://www.example.com/test",
  });
  console.log(JSON.stringify(result));
}
