// ============================================
// ENVIRONMENT & CONFIG
// ============================================
 
const SPREADSHEET_ID = "[YOUR_ID]";
const GAS_SCRIPT_URL = "https://script.google.com/macros/d/[YOUR_ID]/userweb";

 
// Cache duration for sheets (in seconds)
const CACHE_DURATION = 300;
 
// Get the spreadsheet
function getSpreadsheet() {
  try {
    return SpreadsheetApp.openById(SPREADSHEET_ID);
  } catch (error) {
    Logger.log("Error opening spreadsheet: " + error);
    throw new Error("Failed to access spreadsheet. Check SPREADSHEET_ID.");
  }
}