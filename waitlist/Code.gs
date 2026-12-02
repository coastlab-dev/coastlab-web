/**
 * Vault waitlist — Google Apps Script web app that appends sign-ups to this Sheet.
 * Paste into Extensions → Apps Script of the waitlist Google Sheet. Setup: waitlist/README.md
 *
 * Columns: Joined (UTC) | Email | utm_source | utm_medium | utm_campaign
 * - Stores the email and which link it came from (utm_*), nothing else.
 * - Rejects malformed emails and anyone who didn't confirm 13+ (the answer itself isn't stored).
 * - Honeypot: if the hidden "hp_x" field is filled, replies ok and writes nothing.
 * - Dedupes by email (case-insensitive): a repeat sign-up returns { ok: true, already: true }.
 * - Uses a script lock so a TikTok spike can't write two rows at once.
 * - Sends one plain "you're on the list" email to new sign-ups only (MailApp, no tracking).
 *   Skips reserved test domains, and never blocks the sign-up if mail fails or the quota is hit.
 */

const SHEET_NAME = 'Waitlist';
const HEADERS = ['Joined (UTC)', 'Email', 'utm_source', 'utm_medium', 'utm_campaign'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Confirmation email. Plain text, no links that track, no images.
const CONTACT_EMAIL = 'contact@coastlab.dev';
const CONFIRM_SUBJECT = "you're on the Vault list";
const CONFIRM_BODY = [
  'hey!',
  '',
  "you're on the Vault waitlist. we'll email you the second it drops, so you and the group chat can start saving the moments worth replaying.",
  '',
  "that's it, nothing else to do.",
  '',
  '- Vault',
  'coastlab.dev/vault',
  '',
  "didn't sign up, or want off the list? reply \"unsubscribe\" and we'll remove you.",
].join('\n');
// RFC 2606 / 6761 reserved names: never real inboxes, so don't spend quota on them.
const FAKE_DOMAIN_RE = /(^|\.)(example\.(com|net|org)|test|invalid|localhost|example)$/;

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.hp_x) return json_({ ok: true, already: false }); // bot: look fine, save nothing

  const email = String(p.email || '').trim().toLowerCase().slice(0, 254);
  if (!EMAIL_RE.test(email) || /^[=+\-@']/.test(email)) return json_({ ok: false, error: 'invalid_email' });
  if (p.age13 !== 'yes') return json_({ ok: false, error: 'age' });

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(8000)) return json_({ ok: false, error: 'busy' });
  try {
    const sheet = sheet_();
    const last = sheet.getLastRow();
    if (last > 1) {
      const found = sheet.getRange(2, 2, last - 1, 1)
        .createTextFinder(email).matchEntireCell(true).matchCase(false).findNext();
      if (found) return json_({ ok: true, already: true });
    }
    sheet.appendRow([new Date().toISOString(), email, utm_(p.utm_source), utm_(p.utm_medium), utm_(p.utm_campaign)]);
  } finally {
    lock.releaseLock();
  }
  sendConfirmation_(email); // after the row is saved and the lock is released
  return json_({ ok: true, already: false });
}

// One short email to the address they typed. Any failure (quota, bad address, Gmail outage)
// is logged and swallowed so the sign-up still counts.
function sendConfirmation_(email) {
  try {
    const domain = email.split('@')[1] || '';
    if (FAKE_DOMAIN_RE.test(domain)) return;
    if (MailApp.getRemainingDailyQuota() < 1) return;
    MailApp.sendEmail({
      to: email,
      subject: CONFIRM_SUBJECT,
      body: CONFIRM_BODY,
      name: 'Vault',
      replyTo: CONTACT_EMAIL,
    });
  } catch (err) {
    console.warn('waitlist confirmation not sent: ' + err);
  }
}

// Visiting the /exec URL in a browser just confirms it's live.
function doGet() {
  return json_({ ok: true, service: 'vault-waitlist' });
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

// Same rule as cleanUtm in src/lib/waitlist.js: lowercase letters, digits, . _ - only,
// at most 40 characters. That drops = + @ ' and leading dashes, so nothing left can start
// a Sheets formula or break a CSV / Excel export.
function utm_(v) {
  return String(v || '').toLowerCase().replace(/[^a-z0-9._-]/g, '').replace(/^-+/, '').slice(0, 40);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
