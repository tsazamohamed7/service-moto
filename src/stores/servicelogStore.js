import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useServiceLogsStore = defineStore('serviceLogs', () => {
  const serviceLogs = ref([]);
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

  async function list(bikeId = null) {
    const payload = bikeId ? { bike_id: bikeId } : {};
    const data = await apiCall('service_logs_list', payload);
    if (data) {
      serviceLogs.value = data;
    }
    return data;
  }

  async function create(formData) {
    return apiCall('service_logs_create', formData);
  }

  async function update(id, formData) {
    return apiCall('service_logs_update', { id, ...formData });
  }

  async function delete_(id) {
    return apiCall('service_logs_delete', { id });
  }

  return {
    serviceLogs,
    loading,
    error,
    list,
    create,
    update,
    delete_,
    apiCall
  };
});