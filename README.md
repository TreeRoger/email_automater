# Email Automater

Google Apps Script for automated email outreach via Google Sheets. Creates Gmail drafts for partnership opportunities.

## Setup

### 1. Create a Google Sheet

Add the following columns (row 1 = headers):

| Column | Header          | Description                    |
|--------|-----------------|--------------------------------|
| A      | Sender Name     | Your name                      |
| B      | Full Name       | Recipient's name               |
| C      | Recipient Email | Email address                  |
| D      | Company         | Recipient's company            |
| E      | Personalized Note | Custom message per recipient |
| F      | Email Sent      | Status: Drafted / Sent / Error |

### 2. Add the Script

1. In your Google Sheet: **Extensions → Apps Script**
2. Delete any default code
3. Copy contents of `Code.gs` into the editor
4. Save (Ctrl/Cmd + S)
5. Run `onOpen` once or refresh the sheet to see the menu

### 3. Use It

1. Fill in rows 2+ with your outreach data
2. **Email Automation → Create Gmail Drafts**
3. Drafts are created in Gmail; review and send manually

## Features

- Creates Gmail drafts (no accidental sends)
- Skips rows already marked "Drafted" or "Sent"
- Error logging to a "Logs" sheet
- Custom menu in the spreadsheet

## License

MIT
