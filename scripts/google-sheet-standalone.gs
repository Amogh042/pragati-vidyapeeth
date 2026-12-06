/**
 * Pragati Vidyapeeth — enquiry collector (STANDALONE version).
 *
 * Use this ONLY if "Extensions -> Apps Script" won't open from inside the Sheet.
 * Instead of being attached to the Sheet, it opens the Sheet by its ID.
 *
 * SETUP
 * 1. Create your Google Sheet and give it a name. Copy its ID from the URL:
 *       https://docs.google.com/spreadsheets/d/THIS_LONG_PART_IS_THE_ID/edit
 * 2. Go to https://script.google.com -> New project.
 * 3. Delete the sample code, paste this whole file, and put your Sheet ID
 *    between the quotes on the SHEET_ID line below.
 * 4. Save, then Deploy -> New deployment -> Web app:
 *       Execute as: Me   |   Who has access: Anyone
 *    Deploy, authorise, and copy the Web app URL (ends in /exec).
 * 5. Paste that URL into src/lib/forms.ts -> SHEET_ENDPOINT, then rebuild the site.
 */

var SHEET_ID = 'PASTE_YOUR_SHEET_ID_HERE';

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
  lock.waitLock(30000);
  try {
    var data = {};
    if (e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (err) { data = e.parameter || {}; }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    var sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];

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

function doGet() {
  return ContentService
    .createTextOutput('Pragati Vidyapeeth enquiry endpoint is running.')
    .setMimeType(ContentService.MimeType.TEXT);
}
