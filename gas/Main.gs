// ============================================
// WEB APP ENTRY POINTS
// ============================================
 
/**
 * doGet(e) - Serves the Vue app HTML
 */
function doGet(e) {
  try {
    const htmlTemplate = HtmlService.createHtmlOutput(getHtmlContent());
    htmlTemplate.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
    return htmlTemplate;
  } catch (error) {
    Logger.log("doGet error: " + error);
    return HtmlService.createHtmlOutput("Error loading app: " + error);
  }
}
 
/**
 * doPost(e) - Handles API requests from frontend
 * Expected payload: { action: "action_name", payload: {...} }
 */
function doPost(e) {
  try {
    // Parse incoming request
    const request = JSON.parse(e.postData.contents);
    const { action, payload } = request;
 
    Logger.log(`API Call: ${action}`);
    Logger.log(`Payload: ${JSON.stringify(payload)}`);
 
    // Route to handler
    const result = route(action, payload);
 
    // Return response
    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
 
  } catch (error) {
    Logger.log("doPost error: " + error);
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: "Server error: " + error.message
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}