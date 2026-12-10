# Vault waitlist → Google Sheet

The form at `coastlab.dev/vault/waitlist` posts sign-ups to a Google Apps Script web app,
which appends them to a Google Sheet you own. No server, no cost.

## Setup (about 2 minutes)

1. Create a Google Sheet named **Vault Waitlist** (use the Google account that should own the list).
2. In the Sheet: **Extensions → Apps Script**. Delete the starter code and paste in `Code.gs` from this folder. Save.
3. Click **Deploy → New deployment**. Gear icon → **Web app**.
   - Description: `vault waitlist`
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, approve the permissions prompt (it only needs this one Sheet), and copy the **Web app URL**. It ends in `/exec`.
5. Paste it into `src/config.js`:
   ```js
   export const WAITLIST = { endpoint: 'https://script.google.com/macros/s/XXXX/exec', ... }
   ```
6. Commit and push to `main`. The GitHub Pages workflow deploys it.

Check it works: open the `/exec` URL in a browser. You should see `{"ok":true,"service":"vault-waitlist"}`.
Then sign up on the live page with your own email and look for the new row in the **Waitlist** tab.

## What lands in the Sheet

| Joined (UTC) | Email | utm_source | utm_medium | utm_campaign |
|---|---|---|---|---|

That's all that is stored. The 13+ checkbox is required to join but its answer isn't saved.
The utm_* columns come from the link people used, so tag every bio link:

- TikTok bio: `https://coastlab.dev/vault/waitlist?utm_source=tiktok`
- Instagram bio: `https://coastlab.dev/vault/waitlist?utm_source=instagram`
- X bio: `https://coastlab.dev/vault/waitlist?utm_source=x`
- Ads: `https://coastlab.dev/vault/waitlist?utm_source=tiktok&utm_medium=paid&utm_campaign=launch`

Values are lowercased and cut to letters, digits, `.`, `_` and `-`, at most 40 characters.

## Spam protection

- Hidden honeypot field (`hp_x`, `display:none`, label "Leave this empty", so autofill can't reach it). The page drops filled-in submissions, and `Code.gs` replies
  "ok" without writing a row, so bots don't learn they were caught.
- Server-side checks in `Code.gs`: email format, required 13+ confirmation, de-duplication,
  a size cap (requests over 2 KB are rejected), and a lock so bursts can't double-write.
- New and repeat sign-ups get the same reply (`{ ok: true, already: false }`), so nobody can use
  the form to find out whether an email is on the list.
- Apps Script has no built-in spam filter or CAPTCHA. **Cloudflare Turnstile is the follow-up**
  once coastlab-web PR #4 merges, because it needs a widget in `Waitlist.jsx`. It needs a free
  Cloudflare account.

## Confirmation email limits

The confirmation email is the part someone could abuse (typing other people's addresses to
send them mail from your Google account, or burning your Gmail quota). `Code.gs` caps it.
Every sign-up is still saved to the Sheet; past a cap only the email is skipped.

| Limit | Value | Constant in `Code.gs` |
|---|---|---|
| Emails per rolling hour, all sign-ups | 20 | `MAIL_PER_HOUR` |
| Emails per rolling 24 hours, all sign-ups | 80 | `MAIL_PER_DAY` |
| New sign-ups from one email domain in an hour before that domain's emails stop | 10 | `DOMAIN_PER_HOUR` |

- Exactly these 12 webmail domains (`COMMON_DOMAINS` in `Code.gs`) skip the per-domain rule:
  gmail.com, googlemail.com, icloud.com, me.com, mac.com, outlook.com, hotmail.com, live.com,
  yahoo.com, aol.com, proton.me, protonmail.com. Why: the per-domain cap is there to slow
  bombing through throwaway or custom domains, and real fans sign up from these in bulk during
  a spike. The 20/hour and 80/day caps still limit every send, Gmail included. Keep the list
  fixed; don't add domains without Architect's OK.
- Whatever the caps do, every sign-up row is still saved.
- The send log lives in **Project Settings → Script Properties** as `confirmSends` (a list of
  send times from the last 24 hours). Per-domain counts live in the script cache and expire
  after an hour. To reset the caps, delete the `confirmSends` property.
- Gmail's own limit (about 100 a day on a free account) still applies under these caps.
- If the caps trip during a real launch spike, people still join; they just don't get the
  email. Raise the numbers and redeploy if that happens.

## Notes

- Repeat sign-ups don't create duplicate rows or send a second email. The visitor sees the same "you're in" message as a new sign-up.
- New sign-ups get one plain "you're on the list" email from your Google account (sender name "Vault", replies go to support@coastlab.dev), within the limits above. Repeat sign-ups, honeypot hits and reserved test domains (example.com, .test and so on) get no email.
- The Sheet holds personal data (emails). Keep it private, and delete the list once you've sent the launch email or no longer need it, as the Privacy Policy says.
- Google Sheets has no "send email to everyone" button. For the launch email, export the Email column to a CSV and import it into your email tool, or use a mail-merge add-on.

## Changing Code.gs (redeploy)

Editing `Code.gs` in this repo changes nothing live. The live waitlist runs whatever version is
deployed in Apps Script. Only redeploy with Matt's OK.

1. Open the waitlist Sheet → **Extensions → Apps Script**. Before pasting, copy the current
   code into a note so you can roll back, and note the current version number under
   **Deploy → Manage deployments**.
2. Replace the code with the new `Code.gs` from this folder. Save.
3. If the new code uses a new Google service (this version adds Script Properties and the
   script cache), approve it first: pick **doGet** in the function menu and click **Run**.
   Approve the permissions prompt if one appears.
4. **Deploy → Manage deployments** → select the existing web app deployment → **Edit**
   (pencil) → Version: **New version** → **Deploy**. Don't use "New deployment": that makes a
   new `/exec` URL and the site would keep posting to the old one.
5. Test: open the `/exec` URL in a browser and check you see
   `{"ok":true,"service":"vault-waitlist"}`. Then sign up on the live page with your own email
   and check that the row appears and the confirmation email arrives (replies go to
   support@coastlab.dev). Sign up again with the same email: same "you're in" message, no new
   row, no second email.
6. If anything fails: **Deploy → Manage deployments → Edit** → pick the previous version →
   **Deploy**. The URL stays the same, so the site needs no change.
