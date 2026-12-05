/**
 * Vault waitlist — Google Apps Script web app that appends sign-ups to this Sheet.
 * Paste into Extensions → Apps Script of the waitlist Google Sheet. Setup: waitlist/README.md
 *
 * Columns: Joined (UTC) | Email | utm_source | utm_medium | utm_campaign
 * - Stores the email and which link it came from (utm_*), nothing else.
 * - Rejects malformed emails and anyone who didn't confirm 13+ (the answer itself isn't stored).
 * - Honeypot: if the hidden "hp_x" field is filled, replies ok and writes nothing.
 * - Dedupes by email (case-insensitive). New and repeat sign-ups get the same reply,
 *   { ok: true, already: false }, so nobody can use the form to check whether an email signed up.
 * - Uses a script lock so a TikTok spike can't write two rows at once.
 * - Rejects oversized requests before doing any work.
 * - Sends one plain "you're on the list" email to new sign-ups only (MailApp, no tracking).
 *   Skips reserved test domains, and never blocks the sign-up if mail fails or the quota is hit.
 * - Abuse limits on that email (the row is always saved; only the email is skipped):
 *   at most MAIL_PER_HOUR per rolling hour and MAIL_PER_DAY per rolling 24 hours in total,
 *   and none once one email domain has had more than DOMAIN_PER_HOUR sign-ups in the last hour
 *   (big webmail providers are exempt from the domain rule; the totals still cover them).
 */

const SHEET_NAME = 'Waitlist';
const HEADERS = ['Joined (UTC)', 'Email', 'utm_source', 'utm_medium', 'utm_campaign'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// A real sign-up is a few hundred bytes. Anything far bigger is junk.
const MAX_BODY_BYTES = 2048;

// Confirmation email limits. Change these, then redeploy (README: "Changing Code.gs").
const MAIL_PER_HOUR = 20;   // rolling hour, all sign-ups together
const MAIL_PER_DAY = 80;    // rolling 24 hours, all sign-ups together (Gmail allows ~100/day)
const DOMAIN_PER_HOUR = 10; // more new sign-ups than this from one domain in an hour: no email
const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
const MAIL_LOG_KEY = 'confirmSends'; // Script Properties: JSON list of send times (ms), last 24 h
// Big consumer webmail, exempt from the per-domain rule only. Keep this list fixed (Architect
// approved exactly these 12). The per-domain rule is there to slow bombing through throwaway or
// custom domains; real fans sign up from these in bulk. MAIL_PER_HOUR and MAIL_PER_DAY still
// limit every send, Gmail included, and every row is saved whatever the caps do.
const COMMON_DOMAINS = [
  'gmail.com', 'googlemail.com', 'icloud.com', 'me.com', 'mac.com', 'outlook.com',
  'hotmail.com', 'live.com', 'yahoo.com', 'aol.com', 'proton.me', 'protonmail.com',
];

// Confirmation email. Plain text, no links that track, no images.
const CONTACT_EMAIL = 'support@coastlab.dev';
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
  if (e && e.postData && e.postData.length > MAX_BODY_BYTES) return json_({ ok: false, error: 'too_large' });
  const p = (e && e.parameter) || {};
  if (p.hp_x) return json_({ ok: true, already: false }); // bot: look fine, save nothing

  const email = String(p.email || '').trim().toLowerCase().slice(0, 254);
  if (!EMAIL_RE.test(email) || /^[=+\-@']/.test(email)) return json_({ ok: false, error: 'invalid_email' });
  if (p.age13 !== 'yes') return json_({ ok: false, error: 'age' });

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(8000)) return json_({ ok: false, error: 'busy' });
  let sendMail = false;
  try {
    const sheet = sheet_();
    const last = sheet.getLastRow();
    if (last > 1) {
      const found = sheet.getRange(2, 2, last - 1, 1)
        .createTextFinder(email).matchEntireCell(true).matchCase(false).findNext();
      if (found) return json_({ ok: true, already: false }); // same reply as a new sign-up
    }
    sheet.appendRow([new Date().toISOString(), email, utm_(p.utm_source), utm_(p.utm_medium), utm_(p.utm_campaign)]);
    sendMail = reserveConfirmation_(email, Date.now()); // inside the lock, so counts can't race
  } finally {
    lock.releaseLock();
  }
  if (sendMail) sendConfirmation_(email); // after the row is saved and the lock is released
  return json_({ ok: true, already: false });
}

// Decides whether this new sign-up gets the confirmation email, and if so counts it against
// the caps. Called with the script lock held. Never throws: if the counters can't be read,
// it skips the email rather than risk the sign-up.
function reserveConfirmation_(email, now) {
  try {
    const domain = email.split('@')[1] || '';
    if (FAKE_DOMAIN_RE.test(domain)) return false;

    // Per-domain sign-ups in the last hour (CacheService: best effort, expires on its own).
    if (COMMON_DOMAINS.indexOf(domain) === -1) {
      const cache = CacheService.getScriptCache();
      const key = 'dom:' + domain.slice(0, 200);
      const recent = times_(cache.get(key)).filter(function (t) { return now - t < HOUR_MS; });
      recent.push(now);
      cache.put(key, JSON.stringify(recent.slice(-50)), 3600);
      if (recent.length > DOMAIN_PER_HOUR) return false;
    }

    // Total confirmation emails in the last hour and day (Script Properties: survives restarts).
    const props = PropertiesService.getScriptProperties();
    const sent = times_(props.getProperty(MAIL_LOG_KEY)).filter(function (t) { return now - t < DAY_MS; });
    const lastHour = sent.filter(function (t) { return now - t < HOUR_MS; }).length;
    if (sent.length >= MAIL_PER_DAY || lastHour >= MAIL_PER_HOUR) {
      props.setProperty(MAIL_LOG_KEY, JSON.stringify(sent)); // keep the list pruned
      return false;
    }
    sent.push(now);
    props.setProperty(MAIL_LOG_KEY, JSON.stringify(sent));
    return true;
  } catch (err) {
    console.warn('waitlist confirmation limits unavailable: ' + err);
    return false;
  }
}

function times_(raw) {
  try {
    const list = JSON.parse(raw || '[]');
    return Array.isArray(list) ? list.filter(function (t) { return typeof t === 'number'; }) : [];
  } catch (err) {
    return [];
  }
}

// One short email to the address they typed. Any failure (quota, bad address, Gmail outage)
// is logged and swallowed so the sign-up still counts.
function sendConfirmation_(email) {
  try {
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
