/**
 * Bikes.gs - Bike Management Module
 * Handles CRUD operations for motorcycles
 */

const Bikes = (() => {
  const SHEET_NAME = "bikes";
  const HEADERS = ["id", "make", "model", "year", "vin", "current_odometer", "oil_capacity", "torque_specs", "last_updated"];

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
   * Get header index
   */
  function getHeaderIndex(headerName) {
    const sheet = getSheet();
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    return headers.indexOf(headerName);
  }

  /**
   * Get all bikes
   */
  function list() {
    try {
      const sheet = getSheet();
      const data = sheet.getDataRange().getValues();
      
      if (data.length < 2) {
        return { success: true, data: [] };
      }

      const headers = data[0];
      const bikes = data.slice(1).map(row => {
        const bike = {};
        headers.forEach((header, idx) => {
          bike[header] = row[idx];
        });
        return bike;
      });

      return { success: true, data: bikes };
    } catch (error) {
      Logger.log("Bikes.list error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get single bike by ID
   */
  function get(id) {
    try {
      const sheet = getSheet();
      const data = sheet.getDataRange().getValues();
      const headers = data[0];
      
      const idIndex = headers.indexOf("id");
      
      for (let i = 1; i < data.length; i++) {
        if (data[i][idIndex] === id) {
          const bike = {};
          headers.forEach((header, idx) => {
            bike[header] = data[i][idx];
          });
          return { success: true, data: bike };
        }
      }

      return { success: false, error: `Bike with ID ${id} not found` };
    } catch (error) {
      Logger.log("Bikes.get error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Create new bike
   */
  function create(payload) {
    try {
      const sheet = getSheet();
      const id = Utilities.getUuid();
      const timestamp = new Date().toISOString();

      const newBike = {
        id: id,
        make: payload.make || "",
        model: payload.model || "",
        year: payload.year || "",
        vin: payload.vin || "",
        current_odometer: payload.current_odometer || 0,
        oil_capacity: payload.oil_capacity || "",
        torque_specs: payload.torque_specs || "",
        last_updated: timestamp
      };

      // Prepare row in header order
      const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      const row = headers.map(header => newBike[header] || "");

      sheet.appendRow(row);
      Logger.log("Bike created: " + id);

      return { success: true, data: newBike };
    } catch (error) {
      Logger.log("Bikes.create error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update bike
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
        return { success: false, error: `Bike with ID ${id} not found` };
      }

      // Update last_updated
      const lastUpdatedIndex = headers.indexOf("last_updated");
      
      // Update fields
      headers.forEach((header, colIndex) => {
        if (payload[header] !== undefined) {
          sheet.getRange(rowIndex + 1, colIndex + 1).setValue(payload[header]);
        }
      });

      // Update timestamp
      sheet.getRange(rowIndex + 1, lastUpdatedIndex + 1).setValue(new Date().toISOString());

      Logger.log("Bike updated: " + id);
      return { success: true, data: payload };
    } catch (error) {
      Logger.log("Bikes.update error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete bike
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
          Logger.log("Bike deleted: " + id);
          return { success: true, message: `Bike ${id} deleted` };
        }
      }

      return { success: false, error: `Bike with ID ${id} not found` };
    } catch (error) {
      Logger.log("Bikes.delete error: " + error);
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