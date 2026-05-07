import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useMaintenanceStore = defineStore('maintenance', () => {
  const tasks = ref([]);
  const loading = ref(false);
  const error = ref(null);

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

  // Forecast the next service date based on mileage and time intervals
  function forecastNextService(bike, serviceLogs) {
    if (!serviceLogs || serviceLogs.length < 2) {
      return { days: null, kilometers: null, status: 'insufficient_data' };
    }

    // Sort logs by date
    const sorted = [...serviceLogs].sort((a, b) => 
      new Date(a.service_date) - new Date(b.service_date)
    );

    const lastLog = sorted[sorted.length - 1];
    const prevLog = sorted[sorted.length - 2];

    const daysBetween = Math.floor(
      (new Date(lastLog.service_date) - new Date(prevLog.service_date)) / (1000 * 60 * 60 * 24)
    );
    const kmBetween = lastLog.mileage_at_service - prevLog.mileage_at_service;

    if (daysBetween === 0) {
      return { days: null, kilometers: null, status: 'insufficient_data' };
    }

    // Average Daily Mileage (ADM)
    const adm = kmBetween / daysBetween;

    // Assume standard maintenance intervals (configurable)
    const intervalKm = 5000; // Oil change every 5000 km
    const intervalDays = 180; // Or every 6 months

    const daysUntilNext = Math.ceil((intervalKm / adm - daysBetween));
    const kmUntilNext = Math.ceil(intervalKm - kmBetween);

    return {
      daysUntilNext: Math.max(0, daysUntilNext),
      kmUntilNext: Math.max(0, kmUntilNext),
      adm: adm.toFixed(2),
      status: 'ok'
    };
  }

  async function list(bikeId = null) {
    const payload = bikeId ? { bike_id: bikeId } : {};
    const data = await apiCall('tasks_list', payload);
    if (data) {
      tasks.value = data;
    }
    return data;
  }

  async function create(formData) {
    return apiCall('tasks_create', formData);
  }

  async function update(id, formData) {
    return apiCall('tasks_update', { id, ...formData });
  }

  async function delete_(id) {
    return apiCall('tasks_delete', { id });
  }

  return {
    tasks,
    loading,
    error,
    list,
    create,
    update,
    delete_,
    forecastNextService,
    apiCall
  };
});