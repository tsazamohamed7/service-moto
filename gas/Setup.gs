function setupSpreadsheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // Helper to create sheet with headers
  function createSheet(name, headers) {
    let sheet = ss.getSheetByName(name);

    if (sheet) {
      ss.deleteSheet(sheet); // reset if exists
    }

    sheet = ss.insertSheet(name);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }

  // 1. bikes
  createSheet("bikes", [
    "id",
    "make",
    "model",
    "year",
    "vin",
    "current_odometer",
    "oil_capacity",
    "torque_specs",
    "last_updated"
  ]);

  // 2. service_tasks
  createSheet("service_tasks", [
    "id",
    "bike_id",
    "task_name",
    "mileage_interval",
    "month_interval"
  ]);

  // 3. service_logs
  createSheet("service_logs", [
    "id",
    "bike_id",
    "task_id",
    "service_date",
    "mileage_at_service",
    "total_cost",
    "notes",
    "receipt_image_url"
  ]);

  // 4. parts_library
  createSheet("parts_library", [
    "id",
    "bike_id",
    "part_category",
    "part_name",
    "part_number",
    "notes"
  ]);

  // 5. config
  createSheet("config", [
    "key",
    "value"
  ]);

  // Insert default config values
  const configSheet = ss.getSheetByName("config");
  configSheet.getRange(2, 1, 3, 2).setValues([
    ["app_name", "Motorcycle Service Tracker"],
    ["app_version", "1.0"],
    ["currency", "USD"]
  ]);

  Logger.log("✅ Spreadsheet setup complete!");
}