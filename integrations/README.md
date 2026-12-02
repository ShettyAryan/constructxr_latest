# Website leads → Google Sheet

Every enquiry from the website (the main form and the quick quote form on service pages) is added as a row to a Google Sheet. You can also get an email for each new lead. It's free and needs no extra accounts.

## One-time setup (about 10 minutes)

1. **Create the sheet.** In Google Drive, signed in as the account that should own the leads, create a blank Google Sheet (e.g. "ConstructXR — Website leads").
2. **Add the script.** In the sheet, go to **Extensions → Apps Script**. Delete what's in `Code.gs` and paste in everything from [`google-sheets-leads.gs`](google-sheets-leads.gs).
3. **Set the secret.** In the script, replace the `SECRET` value with the `LEAD_WEBHOOK_SECRET` from the website's `.env.local`. Both must match exactly. If you don't want an email per lead, set `NOTIFY_EMAIL` to `''`. Save.
4. **Test it.** Pick `testLead` in the function menu at the top and press **Run**. Google asks for permission the first time: choose your account, then **Advanced → Go to project (unsafe) → Allow**. This screen appears because the script is your own and isn't verified by Google. A **Leads** tab should appear with a test row, and you should get a test email. Delete the row afterwards.
5. **Publish it.** Go to **Deploy → New deployment**. Click the gear and choose **Web app**, then set:
   - Execute as: **Me**
   - Who has access: **Anyone**

   Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
6. **Connect the website.** Paste that URL as `LEAD_WEBHOOK_URL` in `.env.local` and restart the site. When the site goes live, add both `LEAD_WEBHOOK_URL` and `LEAD_WEBHOOK_SECRET` in your host's environment variables (e.g. Vercel → Settings → Environment Variables).

"Anyone" only means the website can reach the script without a Google login. Rows are only added when the request includes your secret, and only you can open the sheet.

## The sheet

| Received | Name | Phone | Email | Company | Project location | Interested in | About the project | Page | Status |
|---|---|---|---|---|---|---|---|---|---|

- **Page** shows where the lead came from, e.g. `/services/propxr`.
- **Status** starts as `New`. Use it to track follow-up (Called, Quoted, Won, Lost).

## If you change the script later

Use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. This keeps the same URL. A *new* deployment would give you a new URL, which you'd then have to update in the website settings.

## If something goes wrong

If the sheet can't be reached or the secret doesn't match, the website still opens WhatsApp with the enquiry filled in, so the visitor can still reach you.
