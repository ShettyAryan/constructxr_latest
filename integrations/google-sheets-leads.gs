/**
 * ConstructXR — website leads → Google Sheet
 *
 * Paste this into the sheet's Extensions → Apps Script, set SECRET (and NOTIFY_EMAIL if you
 * want an email per lead), then Deploy → New deployment → Web app:
 *   Execute as: Me · Who has access: Anyone
 * Put the web app URL in LEAD_WEBHOOK_URL and the same SECRET in LEAD_WEBHOOK_SECRET.
 * Full steps: integrations/README.md
 */

const SECRET = 'paste-the-same-long-random-text-as-LEAD_WEBHOOK_SECRET';
const NOTIFY_EMAIL = 'constructxr@gmail.com'; // '' to turn off the email per lead
const SHEET_NAME = 'Leads';

const COLUMNS = [
  ['Received', null],
  ['Name', 'name'],
  ['Phone', 'phone'],
  ['Email', 'email'],
  ['Company', 'company'],
  ['Project location', 'location'],
  ['Interested in', 'interests'],
  ['About the project', 'message'],
  ['Page', 'page'],
  ['Status', null], // for your team: New / Called / Quoted / Won / Lost
];

function doPost(e) {
  let lead;
  try {
    lead = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: 'bad-json' });
  }
  if (!SECRET || lead.secret !== SECRET) return reply({ ok: false, error: 'unauthorised' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet();
    const row = COLUMNS.map(([, key], i) => {
      if (i === 0) return new Date();
      if (key === null) return 'New';
      return safe(lead[key]);
    });
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }

  if (NOTIFY_EMAIL) {
    try {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: 'New website enquiry: ' + (lead.name || '') + (lead.interests ? ' — ' + lead.interests : ''),
        body: [
          'Name: ' + (lead.name || ''),
          'Phone: ' + (lead.phone || ''),
          'Email: ' + (lead.email || '—'),
          'Company: ' + (lead.company || '—'),
          'Project location: ' + (lead.location || '—'),
          'Interested in: ' + (lead.interests || '—'),
          '',
          lead.message || '(no message)',
          '',
          'Sent from ' + (lead.page || '/'),
          SpreadsheetApp.getActiveSpreadsheet().getUrl(),
        ].join('\n'),
        replyTo: lead.email || undefined,
      });
    } catch (err) {
      // the row is saved; a mail quota or permission problem shouldn't lose the lead
      console.error(err);
    }
  }

  return reply({ ok: true });
}

/** Creates the Leads tab with headers the first time. */
function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.appendRow(COLUMNS.map(([h]) => h));
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold').setBackground('#1f3a31').setFontColor('#f6f2ea');
    sheet.setFrozenRows(1);
    sheet.getRange('A:A').setNumberFormat('dd mmm yyyy, hh:mm');
    sheet.setColumnWidth(8, 360);
  }
  return sheet;
}

/** Text from the website is stored as plain text, never as a formula ("+91…" or "=…"). */
function safe(v) {
  const s = typeof v === 'string' ? v.slice(0, 2000) : '';
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Run this once from the editor to check the sheet and the email work. */
function testLead() {
  const res = doPost({
    postData: {
      contents: JSON.stringify({
        secret: SECRET,
        name: 'Test lead',
        phone: '+91 90000 00000',
        email: '',
        company: 'Test',
        location: 'Mumbai',
        interests: 'PropXR',
        message: 'Test from Apps Script — delete this row',
        page: '/test',
      }),
    },
  });
  console.log(res.getContent());
}
