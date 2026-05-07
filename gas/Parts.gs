/**
 * Parts.gs - Parts Library Management Module
 * Handles CRUD operations for spare parts
 */

const Parts = (() => {
  const SHEET_NAME = "parts_library";
  const HEADERS = ["id", "bike_id", "part_category", "part_name", "part_number", "notes"];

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
   * Get all parts for a bike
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

      const parts = data.slice(1)
        .filter(row => row[bikeIdIndex] === bikeId)
        .map(row => {
          const part = {};
          headers.forEach((header, idx) => {
            part[header] = row[idx];
          });
          return part;
        });

      return { success: true, data: parts };
    } catch (error) {
      Logger.log("Parts.list error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get single part by ID
   */
  function get(id) {
    try {
      const sheet = getSheet();
      const data = sheet.getDataRange().getValues();
      const headers = data[0];
      
      const idIndex = headers.indexOf("id");
      
      for (let i = 1; i < data.length; i++) {
        if (data[i][idIndex] === id) {
          const part = {};
          headers.forEach((header, idx) => {
            part[header] = data[i][idx];
          });
          return { success: true, data: part };
        }
      }

      return { success: false, error: `Part with ID ${id} not found` };
    } catch (error) {
      Logger.log("Parts.get error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Create new part
   */
  function create(payload) {
    try {
      const sheet = getSheet();
      const id = Utilities.getUuid();

      const newPart = {
        id: id,
        bike_id: payload.bike_id || "",
        part_category: payload.part_category || "",
        part_name: payload.part_name || "",
        part_number: payload.part_number || "",
        notes: payload.notes || ""
      };

      // Prepare row in header order
      const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      const row = headers.map(header => newPart[header] || "");

      sheet.appendRow(row);
      Logger.log("Part created: " + id);

      return { success: true, data: newPart };
    } catch (error) {
      Logger.log("Parts.create error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update part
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
        return { success: false, error: `Part with ID ${id} not found` };
      }

      // Update fields
      headers.forEach((header, colIndex) => {
        if (payload[header] !== undefined) {
          sheet.getRange(rowIndex + 1, colIndex + 1).setValue(payload[header]);
        }
      });

      Logger.log("Part updated: " + id);
      return { success: true, data: payload };
    } catch (error) {
      Logger.log("Parts.update error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete part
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
          Logger.log("Part deleted: " + id);
          return { success: true, message: `Part ${id} deleted` };
        }
      }

      return { success: false, error: `Part with ID ${id} not found` };
    } catch (error) {
      Logger.log("Parts.delete error: " + error);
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