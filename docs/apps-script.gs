/**
 * Gishnu Gears – website enquiry receiver (Google Apps Script web app)
 *
 * Bound to the client's Google Sheet. The website's server (/api/enquiry) POSTs
 * one JSON object per enquiry; this script saves it as a row and emails an alert.
 *
 * Script Properties (Project Settings → Script Properties):
 *   ENQUIRY_SECRET  (required) same value as ENQUIRY_SHEET_SECRET on the website
 *   ALERT_EMAILS    (optional) comma-separated; defaults to marketing@gishnugears.in
 *   SHEET_NAME      (optional) tab to write to; defaults to the first sheet
 *
 * Deploy: Deploy → New deployment → Web app, Execute as: Me, Who has access: Anyone.
 * Full steps: docs/forms-setup.md
 */

/**
 * Limits the script's Google permission to THIS spreadsheet only
 * (instead of "all your Google Sheets"). Do not remove.
 * @OnlyCurrentDoc
 */

var HEADERS = [
  "Timestamp (IST)", "Reference", "Form", "Name", "Email", "Phone",
  "Company", "Category", "Model", "Message", "Page URL", "Email Alert Status",
];

// Maximum length kept for each field (longer values are cut).
var LIMITS = {
  reference: 40, form: 40, formType: 20, name: 120, email: 200, phone: 30,
  company: 160, category: 80, model: 160, message: 5000, pageUrl: 500,
};

var TIMEZONE = "Asia/Kolkata";
var SENDER_NAME = "Gishnu Gears Website";

// Enquiry alerts go here unless the ALERT_EMAILS Script Property is set (which replaces it).
var DEFAULT_ALERT_EMAILS = "marketing@gishnugears.in";

/** Alert recipients: ALERT_EMAILS Script Property if set, otherwise DEFAULT_ALERT_EMAILS. */
function alertRecipients_() {
  var value = PropertiesService.getScriptProperties().getProperty("ALERT_EMAILS") || DEFAULT_ALERT_EMAILS;
  return value.split(",").map(function (s) { return s.trim(); }).filter(String).join(",");
}

// ---------------------------------------------------------------------------
// Web app entry points
// ---------------------------------------------------------------------------

function doPost(e) {
  var data;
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

/** Validates, saves the row, then sends the email alert. Returns { ok, reference } or { ok:false, error }. */
function handleEnquiry_(raw) {
  var props = PropertiesService.getScriptProperties();
  var expectedSecret = props.getProperty("ENQUIRY_SECRET");
  if (!expectedSecret) return { ok: false, error: "not_configured: ENQUIRY_SECRET script property is not set" };
  if (!raw || typeof raw.secret !== "string" || raw.secret === "") return { ok: false, error: "missing_secret" };
  if (raw.secret !== expectedSecret) return { ok: false, error: "invalid_secret" };

  // Clean and limit every field.
  var d = {};
  for (var key in LIMITS) {
    var v = raw[key] == null ? "" : String(raw[key]).trim();
    d[key] = v.length > LIMITS[key] ? v.substring(0, LIMITS[key]) : v;
  }

  // Required fields (mirrors the website forms: phone is required only on the product enquiry).
  var isTest = d.form === "TEST";
  if (!d.reference) return { ok: false, error: "missing_reference" };
  if (!d.name) return { ok: false, error: "missing_name" };
  if (!d.email) return { ok: false, error: "missing_email" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return { ok: false, error: "invalid_email" };
  if ((d.formType === "enquiry" || isTest) && !d.phone) return { ok: false, error: "missing_phone" };

  // 1) Save the row (under a lock so simultaneous submissions never collide).
  var sheet, rowNumber;
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    sheet = getSheet_();
    rowNumber = sheet.getLastRow() + 1;
    var timestamp = Utilities.formatDate(new Date(), TIMEZONE, "dd-MM-yyyy HH:mm:ss");
    var row = [
      timestamp, d.reference, d.form, d.name, d.email, d.phone,
      d.company, d.category, d.model, d.message, d.pageUrl, "Pending",
    ].map(safeCell_);
    sheet.getRange(rowNumber, 1).setNumberFormat("@"); // keep the IST timestamp as typed text
    sheet.getRange(rowNumber, 1, 1, row.length).setValues([row]);
    SpreadsheetApp.flush();
  } catch (err) {
    return { ok: false, error: "save_failed: " + err };
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }

  // 2) Email alert: never blocks saving; the outcome is written to the row.
  var status;
  try {
    status = sendAlert_(d, timestamp) ? "Sent" : "Skipped: no alert email address";
  } catch (err) {
    status = "Failed: " + (err && err.message ? err.message : String(err));
  }
  try {
    sheet.getRange(rowNumber, HEADERS.length).setValue(safeCell_(status.substring(0, 300)));
  } catch (ignore) {}

  return { ok: true, reference: d.reference };
}

/** Sheet from SHEET_NAME (or the first sheet), with the header row created if empty. */
function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var name = PropertiesService.getScriptProperties().getProperty("SHEET_NAME");
  var sheet = (name && ss.getSheetByName(name)) || ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Sends the alert email to alertRecipients_(). Returns false if there is no recipient. Throws on failure. */
function sendAlert_(d, timestamp) {
  var to = alertRecipients_();
  if (!to) return false;

  var subjectParts = ["New Website Enquiry", d.form || "Enquiry", d.name + (d.company ? " (" + d.company + ")" : "")];
  var subject = subjectParts.filter(String).join(" – ");

  var sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  var fields = [
    ["Reference", d.reference], ["Received (IST)", timestamp], ["Form", d.form],
    ["Name", d.name], ["Email", d.email], ["Phone", d.phone], ["Company", d.company],
    ["Category", d.category], ["Model", d.model], ["Message", d.message], ["Page URL", d.pageUrl],
  ];

  var rows = fields.map(function (f) {
    return '<tr><th align="left" valign="top" style="padding:6px 12px;background:#f1f3f5;border:1px solid #e2e8f0;white-space:nowrap">' +
      escapeHtml_(f[0]) + '</th><td style="padding:6px 12px;border:1px solid #e2e8f0">' +
      escapeHtml_(f[1] || "–").replace(/\n/g, "<br>") + "</td></tr>";
  }).join("");
  var htmlBody =
    '<div style="font-family:Arial,sans-serif;font-size:14px;color:#0f1c28">' +
    "<p>A new enquiry was submitted on the Gishnu Gears website.</p>" +
    '<table cellspacing="0" cellpadding="0" style="border-collapse:collapse">' + rows + "</table>" +
    '<p><a href="' + escapeHtml_(sheetUrl) + '">Open the enquiries sheet</a>' +
    (d.pageUrl ? ' · <a href="' + escapeHtml_(d.pageUrl) + '">Page the enquiry came from</a>' : "") + "</p>" +
    '<p style="color:#6b7280;font-size:12px">Reply to this email to answer the customer directly.</p></div>';
  var body =
    "A new enquiry was submitted on the Gishnu Gears website.\n\n" +
    fields.map(function (f) { return f[0] + ": " + (f[1] || "-"); }).join("\n") +
    "\n\nEnquiries sheet: " + sheetUrl + "\n";

  var options = { to: to, subject: subject, body: body, htmlBody: htmlBody, name: SENDER_NAME };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) options.replyTo = d.email;
  MailApp.sendEmail(options);
  return true;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Prevents spreadsheet formula injection: values starting with = + - @ tab or CR get a leading apostrophe. */
function safeCell_(value) {
  var s = value == null ? "" : String(value);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function escapeHtml_(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ---------------------------------------------------------------------------
// Run these once from the Apps Script editor (select the function → Run)
// ---------------------------------------------------------------------------

/** Authorizes permissions, creates the header row and sends a test email to the alert recipients. */
function testSetup() {
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty("ENQUIRY_SECRET")) Logger.log("WARNING: Script Property ENQUIRY_SECRET is not set. The website cannot submit until it is.");
  var sheet = getSheet_();
  Logger.log("Sheet ready: " + sheet.getName());
  var to = alertRecipients_();
  if (!to) {
    Logger.log("No alert email address: rows will be saved but no email alerts will be sent.");
    return;
  }
  MailApp.sendEmail({
    to: to,
    subject: "Gishnu Gears Website – enquiry alerts are set up",
    body: "This is a test email from the Gishnu Gears enquiry script. Website enquiries will be saved to:\n" +
      SpreadsheetApp.getActiveSpreadsheet().getUrl(),
    name: SENDER_NAME,
  });
  Logger.log("Test email sent to: " + to + " (remaining daily email quota: " + MailApp.getRemainingDailyQuota() + ")");
}

/** Simulates one full submission (row + email), marked "TEST". */
function testEnquiry() {
  var result = handleEnquiry_({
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
  Logger.log(JSON.stringify(result));
}
