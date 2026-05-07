/**
 * Utils.gs - Utility Functions & Helpers
 */

const Utils = (() => {
  /**
   * Generate UUID (already used by Utilities.getUuid() from GAS)
   * This is a backup if needed
   */
  function generateId() {
    return Utilities.getUuid();
  }

  /**
   * Get current timestamp in ISO format
   */
  function getCurrentTimestamp() {
    return new Date().toISOString();
  }

  /**
   * Get current date in YYYY-MM-DD format
   */
  function getCurrentDate() {
    return getCurrentTimestamp().split('T')[0];
  }

  /**
   * Format date to readable string
   */
  function formatDate(dateString) {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return dateString;
    }
  }

  /**
   * Parse JSON safely
   */
  function parseJSON(jsonString) {
    try {
      return JSON.parse(jsonString);
    } catch (error) {
      Logger.log("JSON parse error: " + error);
      return null;
    }
  }

  /**
   * Convert JSON to string
   */
  function stringify(obj) {
    try {
      return JSON.stringify(obj);
    } catch (error) {
      Logger.log("JSON stringify error: " + error);
      return "";
    }
  }

  /**
   * Send email notification
   */
  function sendEmail(recipient, subject, body) {
    try {
      GmailApp.sendEmail(recipient, subject, body);
      Logger.log("Email sent to: " + recipient);
      return true;
    } catch (error) {
      Logger.log("Email send error: " + error);
      return false;
    }
  }

  /**
   * Calculate days between two dates
   */
  function daysBetween(date1, date2) {
    try {
      const d1 = new Date(date1);
      const d2 = new Date(date2);
      const diffTime = Math.abs(d2 - d1);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    } catch (error) {
      Logger.log("Date calculation error: " + error);
      return 0;
    }
  }

  /**
   * Calculate average daily mileage between two readings
   */
  function calculateAverageDailyMileage(odometer1, odometer2, daysApart) {
    try {
      if (daysApart === 0) return 0;
      const mileageDiff = Math.abs(odometer2 - odometer1);
      return (mileageDiff / daysApart).toFixed(2);
    } catch (error) {
      Logger.log("ADM calculation error: " + error);
      return 0;
    }
  }

  /**
   * Estimate next service date based on mileage
   */
  function estimateNextService(currentMileage, currentDate, interval, adm) {
    try {
      if (adm === 0) return null;
      
      const mileageRemaining = interval - (currentMileage % interval);
      const daysUntilService = Math.ceil(mileageRemaining / adm);
      
      const nextDate = new Date(currentDate);
      nextDate.setDate(nextDate.getDate() + daysUntilService);
      
      return nextDate.toISOString().split('T')[0];
    } catch (error) {
      Logger.log("Service estimation error: " + error);
      return null;
    }
  }

  /**
   * Log to Apps Script console
   */
  function log(message) {
    Logger.log(message);
  }

  /**
   * Get configuration value
   */
  function getConfig(key) {
    try {
      const ss = getSpreadsheet();
      const configSheet = ss.getSheetByName("config");
      
      if (!configSheet) {
        return null;
      }

      const data = configSheet.getDataRange().getValues();
      const keyIndex = 0;
      const valueIndex = 1;

      for (let i = 1; i < data.length; i++) {
        if (data[i][keyIndex] === key) {
          return data[i][valueIndex];
        }
      }

      return null;
    } catch (error) {
      Logger.log("Config retrieval error: " + error);
      return null;
    }
  }

  /**
   * Set configuration value
   */
  function setConfig(key, value) {
    try {
      const ss = getSpreadsheet();
      let configSheet = ss.getSheetByName("config");

      if (!configSheet) {
        configSheet = ss.insertSheet("config");
        configSheet.appendRow(["key", "value"]);
      }

      const data = configSheet.getDataRange().getValues();
      const keyIndex = 0;

      // Check if key exists
      for (let i = 1; i < data.length; i++) {
        if (data[i][keyIndex] === key) {
          configSheet.getRange(i + 1, 2).setValue(value);
          return true;
        }
      }

      // Key not found, add new row
      configSheet.appendRow([key, value]);
      return true;
    } catch (error) {
      Logger.log("Config update error: " + error);
      return false;
    }
  }

  // Public API
  return {
    generateId: generateId,
    getCurrentTimestamp: getCurrentTimestamp,
    getCurrentDate: getCurrentDate,
    formatDate: formatDate,
    parseJSON: parseJSON,
    stringify: stringify,
    sendEmail: sendEmail,
    daysBetween: daysBetween,
    calculateAverageDailyMileage: calculateAverageDailyMileage,
    estimateNextService: estimateNextService,
    log: log,
    getConfig: getConfig,
    setConfig: setConfig
  };
})();