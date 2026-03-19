/**
 * Email Automation for Google Sheets
 * Creates Gmail drafts for partnership outreach
 * 
 * Sheet columns:
 * A: Sender Name
 * B: Full Name (Recipient)
 * C: Recipient Email
 * D: Company
 * E: Personalized Note
 * F: Email Sent (status: blank, Drafted, Sent, Error)
 */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Email Automation')
    .addItem('Create Gmail Drafts', 'createEmailDrafts')
    .addToUi();
}

function createEmailDrafts() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();

  const logsSheet = getOrCreateLogsSheet();

  const SUBJECT = "Partnership Opportunity with EmoryHacks";

  for (let i = 1; i < data.length; i++) {
    const row = data[i];

    const senderName = row[0];
    const recipientName = row[1];
    const recipientEmail = row[2];
    const company = row[3];
    const personalizedNote = row[4];
    const status = row[5];

    // Skip if already processed
    if (status === "Drafted" || status === "Sent") continue;

    try {
      // Build email body
      const body = buildEmailBody(
        senderName,
        recipientName,
        company,
        personalizedNote
      );

      // Create Gmail draft
      GmailApp.createDraft(recipientEmail, SUBJECT, body);

      // Update status
      sheet.getRange(i + 1, 6).setValue("Drafted");
    } catch (error) {
      // Log error
      logsSheet.appendRow([
        new Date(),
        recipientEmail,
        error.toString()
      ]);

      sheet.getRange(i + 1, 6).setValue("Error");
    }
  }

  SpreadsheetApp.getUi().alert("Draft creation complete!");
}

function buildEmailBody(senderName, recipientName, company, personalizedNote) {
  return `Hi ${recipientName},

My name is ${senderName}, and I'm reaching out on behalf of EmoryHacks.

We are currently planning an upcoming event and would love to explore a potential partnership with ${company}.

${personalizedNote}

We would be excited to discuss how we can collaborate and create value together. Please let me know if you would be open to a quick conversation.

Best regards,
${senderName}`;
}

function getOrCreateLogsSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName("Logs");

  if (!sheet) {
    sheet = ss.insertSheet("Logs");
    sheet.appendRow(["Timestamp", "Recipient Email", "Error"]);
  }

  return sheet;
}
