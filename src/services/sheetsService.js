const { google } = require('googleapis');

async function getAuthClient() {
  const auth = new google.auth.GoogleAuth({
    keyFile: process.env.GOOGLE_SERVICE_ACCOUNT_KEY || 'service-account.json',
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
  return auth.getClient();
}

async function appendInventoryAlert(alert) {
  if (!process.env.GOOGLE_SHEET_ID) return null;
  try {
    const auth = await getAuthClient();
    const sheets = google.sheets({ version: 'v4', auth });
    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: 'Alerts!A:E',
      valueInputOption: 'RAW',
      requestBody: {
        values: [[
          new Date().toISOString(),
          alert.name,
          alert.quantity,
          alert.status,
          alert.reorderQty
        ]]
      }
    });
    return true;
  } catch (err) {
    console.error('Sheets error:', err.message);
    return null;
  }
}

module.exports = { appendInventoryAlert };
