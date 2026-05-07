// ============================================
// ROUTER
// ============================================
 
/**
 * route(action, payload)
 * Routes API calls to appropriate handler
 */
function route(action, payload) {
  try {
    switch (action) {
      // Bikes
      case "bikes_list":
        return Bikes.list();
      case "bikes_create":
        return Bikes.create(payload);
      case "bikes_update":
        return Bikes.update(payload.id, payload);
      case "bikes_delete":
        return Bikes.delete(payload.id);
      case "bikes_get":
        return Bikes.get(payload.id);
 
      // Service Logs
      case "service_logs_list":
        return ServiceLogs.list(payload.bike_id);
      case "service_logs_create":
        return ServiceLogs.create(payload);
      case "service_logs_update":
        return ServiceLogs.update(payload.id, payload);
      case "service_logs_delete":
        return ServiceLogs.delete(payload.id);
 
      // Tasks
      case "tasks_list":
        return Tasks.list(payload.bike_id);
      case "tasks_create":
        return Tasks.create(payload);
      case "tasks_update":
        return Tasks.update(payload.id, payload);
      case "tasks_delete":
        return Tasks.delete(payload.id);
 
      // Parts
      case "parts_list":
        return Parts.list(payload.bike_id);
      case "parts_create":
        return Parts.create(payload);
      case "parts_update":
        return Parts.update(payload.id, payload);
      case "parts_delete":
        return Parts.delete(payload.id);
 
      // Health
      case "health":
        return { success: true, message: "API is running" };
 
      default:
        return {
          success: false,
          error: `Unknown action: ${action}`
        };
    }
  } catch (error) {
    Logger.log("Router error: " + error);
    return {
      success: false,
      error: error.message
    };
  }
}