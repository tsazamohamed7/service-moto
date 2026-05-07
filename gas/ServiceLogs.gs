/**
 * ServiceLogs.gs - Service Log Management Module
 * Handles CRUD operations for service records
 */

const ServiceLogs = (() => {
  const SHEET_NAME = "service_logs";
  const HEADERS = ["id", "bike_id", "task_id", "service_date", "mileage_at_service", "total_cost", "notes", "receipt_image_url"];

  /**
   * Initialize sheet if it doesn't exist
   */
  function initSheet() {
    const ss = getSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(HEADERS);
      Logger.log(`Created sheet: ${SHEET_NAME}`);
    }
    
    return sheet;
  }

  /**
   * Get sheet reference
   */
  function getSheet() {
    const ss = getSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      sheet = initSheet();
    }
    
    return sheet;
  }

  /**
   * Get all service logs for a bike
   */
  function list(bikeId) {
    try {
      const sheet = getSheet();
      const data = sheet.getDataRange().getValues();
      
      if (data.length < 2) {
        return { success: true, data: [] };
      }

      const headers = data[0];
      const bikeIdIndex = headers.indexOf("bike_id");

      const logs = data.slice(1)
        .filter(row => row[bikeIdIndex] === bikeId)
        .map(row => {
          const log = {};
          headers.forEach((header, idx) => {
            log[header] = row[idx];
          });
          return log;
        })
        .sort((a, b) => new Date(b.service_date) - new Date(a.service_date));

      return { success: true, data: logs };
    } catch (error) {
      Logger.log("ServiceLogs.list error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get single service log by ID
   */
  function get(id) {
    try {
      const sheet = getSheet();
      const data = sheet.getDataRange().getValues();
      const headers = data[0];
      
      const idIndex = headers.indexOf("id");
      
      for (let i = 1; i < data.length; i++) {
        if (data[i][idIndex] === id) {
          const log = {};
          headers.forEach((header, idx) => {
            log[header] = data[i][idx];
          });
          return { success: true, data: log };
        }
      }

      return { success: false, error: `Service log with ID ${id} not found` };
    } catch (error) {
      Logger.log("ServiceLogs.get error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Create new service log
   */
  function create(payload) {
    try {
      const sheet = getSheet();
      const id = Utilities.getUuid();

      const newLog = {
        id: id,
        bike_id: payload.bike_id || "",
        task_id: payload.task_id || "",
        service_date: payload.service_date || new Date().toISOString().split('T')[0],
        mileage_at_service: payload.mileage_at_service || 0,
        total_cost: payload.total_cost || 0,
        notes: payload.notes || "",
        receipt_image_url: payload.receipt_image_url || ""
      };

      // Prepare row in header order
      const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      const row = headers.map(header => newLog[header] || "");

      sheet.appendRow(row);
      Logger.log("Service log created: " + id);

      return { success: true, data: newLog };
    } catch (error) {
      Logger.log("ServiceLogs.create error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update service log
   */
  function update(id, payload) {
    try {
      const sheet = getSheet();
      const data = sheet.getDataRange().getValues();
      const headers = data[0];
      const idIndex = headers.indexOf("id");

      let rowIndex = -1;
      for (let i = 1; i < data.length; i++) {
        if (data[i][idIndex] === id) {
          rowIndex = i;
          break;
        }
      }

      if (rowIndex === -1) {
        return { success: false, error: `Service log with ID ${id} not found` };
      }

      // Update fields
      headers.forEach((header, colIndex) => {
        if (payload[header] !== undefined) {
          sheet.getRange(rowIndex + 1, colIndex + 1).setValue(payload[header]);
        }
      });

      Logger.log("Service log updated: " + id);
      return { success: true, data: payload };
    } catch (error) {
      Logger.log("ServiceLogs.update error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete service log
   */
  function delete_(id) {
    try {
      const sheet = getSheet();
      const data = sheet.getDataRange().getValues();
      const headers = data[0];
      const idIndex = headers.indexOf("id");

      for (let i = 1; i < data.length; i++) {
        if (data[i][idIndex] === id) {
          sheet.deleteRow(i + 1);
          Logger.log("Service log deleted: " + id);
          return { success: true, message: `Service log ${id} deleted` };
        }
      }

      return { success: false, error: `Service log with ID ${id} not found` };
    } catch (error) {
      Logger.log("ServiceLogs.delete error: " + error);
      return { success: false, error: error.message };
    }
  }

  // Public API
  return {
    list: list,
    get: get,
    create: create,
    update: update,
    delete: delete_
  };
})();