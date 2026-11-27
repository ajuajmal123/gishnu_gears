/**
 * Gishnu Gears – website enquiry receiver (Google Apps Script web app)
 *
 * Appends one row per enquiry to the "Enquiries" tab of the Google Sheet this
 * script is attached to. The website's server (/api/enquiry) POSTs JSON here.
 *
 * Setup: see docs/forms-setup.md. In short:
 *   1. Open the Google Sheet > Extensions > Apps Script, paste this file.
 *   2. Set SHARED_SECRET below to the same value as ENQUIRY_SHEET_SECRET
 *      on the website (or leave both empty to disable the check).
 *   3. Deploy > New deployment > Web app: Execute as "Me", Access "Anyone".
 *   4. Put the Web app URL into ENQUIRY_SHEET_WEBHOOK_URL on the website.
 */

// Must match ENQUIRY_SHEET_SECRET on the website. Leave "" to disable.
var SHARED_SECRET = "";

var SHEET_NAME = "Enquiries";

var COLUMNS = [
  ["timestamp", "Timestamp"],
  ["referenceId", "Reference ID"],
  ["formType", "Form type"],
  ["name", "Name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["company", "Company"],
  ["category", "Category"],
  ["model", "Model"],
  ["message", "Message"],
  ["pageUrl", "Page URL"],
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (SHARED_SECRET && data.secret !== SHARED_SECRET) {
      return json_({ ok: false, error: "unauthorized" });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(COLUMNS.map(function (c) { return c[1]; }));
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold");
    }

    var row = COLUMNS.map(function (c) {
      var value = data[c[0]] == null ? "" : String(data[c[0]]);
      if (c[0] === "timestamp" && value) return new Date(value);
      // Prevent spreadsheet formula injection (=, +, -, @ at the start of a cell).
      return /^[=+\-@]/.test(value) ? "'" + value : value;
    });
    sheet.appendRow(row);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
}

/** Simple health check: opening the web-app URL in a browser shows {"ok":true,...}. */
function doGet() {
  return json_({ ok: true, service: "gishnu-gears-enquiries" });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
