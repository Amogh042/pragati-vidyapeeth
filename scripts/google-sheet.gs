/**
 * Pragati Vidyapeeth — enquiry collector.
 *
 * Receives form submissions from the website (pop-up + on-site enquiry/contact
 * forms) and appends each one as a row in this spreadsheet.
 *
 * SETUP
 * 1. Create a Google Sheet (sheets.new). Keep the first/active tab.
 * 2. Extensions -> Apps Script. Delete any sample code, paste this whole file, Save.
 * 3. Deploy -> New deployment -> type "Web app".
 *      - Description: Pragati enquiries
 *      - Execute as:  Me
 *      - Who has access: Anyone
 *    Click Deploy, authorise when prompted, and COPY the Web app URL
 *    (it ends in /exec).
 * 4. Paste that URL into src/lib/forms.ts -> SHEET_ENDPOINT, then rebuild the site.
 *
 * To change what the site sends later, you don't need to touch this file —
 * new keys simply appear; but columns are fixed to the order below.
 */

var HEADERS = [
  'Timestamp',
  'Source',
  'Name',
  'Phone',
  'Email',
  'Interest',
  'Class / Age',
  'Preferred Contact',
  'Message',
];

// Maps spreadsheet columns to the keys the website sends.
var FIELD_BY_HEADER = {
  'Source': 'source',
  'Name': 'name',
  'Phone': 'phone',
  'Email': 'email',
  'Interest': 'interest',
  'Class / Age': 'classAge',
  'Preferred Contact': 'contactMethod',
  'Message': 'message',
};

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000); // avoid two submissions writing at once
  try {
    var data = {};
    if (e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) { data = e.parameter || {}; }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    // Write the header row once.
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    var row = HEADERS.map(function (header) {
      if (header === 'Timestamp') return new Date();
      var key = FIELD_BY_HEADER[header];
      return (data[key] != null ? String(data[key]) : '');
    });

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Lets you open the /exec URL in a browser to confirm the deployment is live.
function doGet() {
  return ContentService
    .createTextOutput('Pragati Vidyapeeth enquiry endpoint is running.')
    .setMimeType(ContentService.MimeType.TEXT);
}
