/**
 * Tasks.gs - Task Management Module
 * Handles CRUD operations for maintenance tasks
 */

const Tasks = (() => {
  const SHEET_NAME = "service_tasks";
  const HEADERS = ["id", "bike_id", "task_name", "mileage_interval", "month_interval"];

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
   * Get all tasks for a bike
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

      const tasks = data.slice(1)
        .filter(row => row[bikeIdIndex] === bikeId)
        .map(row => {
          const task = {};
          headers.forEach((header, idx) => {
            task[header] = row[idx];
          });
          return task;
        });

      return { success: true, data: tasks };
    } catch (error) {
      Logger.log("Tasks.list error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get single task by ID
   */
  function get(id) {
    try {
      const sheet = getSheet();
      const data = sheet.getDataRange().getValues();
      const headers = data[0];
      
      const idIndex = headers.indexOf("id");
      
      for (let i = 1; i < data.length; i++) {
        if (data[i][idIndex] === id) {
          const task = {};
          headers.forEach((header, idx) => {
            task[header] = data[i][idx];
          });
          return { success: true, data: task };
        }
      }

      return { success: false, error: `Task with ID ${id} not found` };
    } catch (error) {
      Logger.log("Tasks.get error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Create new task
   */
  function create(payload) {
    try {
      const sheet = getSheet();
      const id = Utilities.getUuid();

      const newTask = {
        id: id,
        bike_id: payload.bike_id || "",
        task_name: payload.task_name || "",
        mileage_interval: payload.mileage_interval || 0,
        month_interval: payload.month_interval || 0
      };

      // Prepare row in header order
      const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      const row = headers.map(header => newTask[header] || "");

      sheet.appendRow(row);
      Logger.log("Task created: " + id);

      return { success: true, data: newTask };
    } catch (error) {
      Logger.log("Tasks.create error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update task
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
        return { success: false, error: `Task with ID ${id} not found` };
      }

      // Update fields
      headers.forEach((header, colIndex) => {
        if (payload[header] !== undefined) {
          sheet.getRange(rowIndex + 1, colIndex + 1).setValue(payload[header]);
        }
      });

      Logger.log("Task updated: " + id);
      return { success: true, data: payload };
    } catch (error) {
      Logger.log("Tasks.update error: " + error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete task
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
          Logger.log("Task deleted: " + id);
          return { success: true, message: `Task ${id} deleted` };
        }
      }

      return { success: false, error: `Task with ID ${id} not found` };
    } catch (error) {
      Logger.log("Tasks.delete error: " + error);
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