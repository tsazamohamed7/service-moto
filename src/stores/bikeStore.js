import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useBikeStore = defineStore('bikes', () => {
  const bikes = ref([]);
  const serviceLogs = ref([]);
  const loading = ref(false);
  const error = ref(null);

  // Use the URL from your standalone file logic
  const GAS_URL = import.meta.env.VITE_GAS_URL || window.location.href;

  async function apiCall(action, payload = {}) {
    try {
      loading.value = true;
      const response = await fetch(GAS_URL, {
        method: 'POST',
        body: JSON.stringify({ action, payload })
      });
      const data = await response.json();
      if (!data.success) throw new Error(data.error || 'API Error');
      return data.data;
    } catch (err) {
      error.value = err.message;
      return null;
    } finally {
      loading.value = false;
    }
  }

  async function refreshData() {
    const bikeData = await apiCall('bikes_list');
    if (bikeData) {
      bikes.value = bikeData;
      // Fetch logs for all bikes
      const allLogs = [];
      for (const bike of bikes.value) {
        const logs = await apiCall('service_logs_list', { bike_id: bike.id });
        if (logs) allLogs.push(...logs);
      }
      serviceLogs.value = allLogs;
    }
  }

  return { bikes, serviceLogs, loading, error, refreshData, apiCall };
});