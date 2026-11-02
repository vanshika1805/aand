# Google Sheets form backend (Apps Script)

The four website forms send JSON to a Google Apps Script web app, which writes a row to a Google
Sheet. The new site keeps the **same environment variables and field names** as the old one, so the
existing scripts keep working:

| Form | Env variable | `formType` |
|---|---|---|
| Contact | `GOOGLE_SCRIPT_CONTACT_URL` | `contact` |
| Start a project | `GOOGLE_SCRIPT_SERVICE_URL` | `service` |
| Join as creator | `GOOGLE_SCRIPT_CREATOR_URL` | `creator` |
| Careers | `GOOGLE_SCRIPT_CAREER_URL` | `career` |

The old site silently dropped several fields (see [01-AUDIT](01-AUDIT.md) §7). The new site sends
**all** of them, plus `timestamp`, `formType`, `source` and `page`. If your current script only writes
known columns, new fields are ignored — use the script below to capture everything.

## Recommended script (adds new columns automatically)

1. Open the Google Sheet → **Extensions → Apps Script**.
2. Replace the code with:

```javascript
/**
 * Writes every field of the posted JSON into the first sheet.
 * Missing column headers are created automatically, so new form fields never get lost.
 * Optional: set NOTIFY_EMAIL to receive an email for every submission.
 */
const NOTIFY_EMAIL = ''; // e.g. 'support@arcadealliancenetwork.com'

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    // Header row: create if empty, extend with any new keys.
    let headers = sheet.getLastRow() > 0
      ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
      : [];
    const keys = Object.keys(data);
    const missing = keys.filter((k) => headers.indexOf(k) === -1);
    if (missing.length) {
      headers = headers.concat(missing);
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    }

    const row = headers.map((h) => {
      const v = data[h];
      return Array.isArray(v) ? v.join(', ') : v === undefined ? '' : v;
    });
    sheet.appendRow(row);

    if (NOTIFY_EMAIL) {
      const lines = keys.map((k) => k + ': ' + (Array.isArray(data[k]) ? data[k].join(', ') : data[k]));
      MailApp.sendEmail(NOTIFY_EMAIL, 'New website ' + (data.formType || 'form') + ' submission', lines.join('\n'));
    }

    return ContentService.createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
```

3. **Deploy → New deployment → Web app.** Execute as: *Me*. Who has access: *Anyone*.
4. Copy the web-app URL into the matching environment variable (locally in `.env.local`, and in
   Vercel → Settings → Environment Variables), then redeploy the website.

Use one sheet (and one script deployment) per form, as before.

## Testing

- In development, if a variable is empty the form logs the payload to the terminal and still shows the
  thank-you page, so you can test the UI without touching the sheet.
- In production, if a variable is empty the visitor sees a friendly error with your WhatsApp number and
  email — a lead is never lost silently.
- Bot protection runs before delivery: a hidden honeypot field, a minimum fill time and (optionally)
  Upstash rate limiting. Bots are shown the thank-you page but nothing is written to the sheet.
