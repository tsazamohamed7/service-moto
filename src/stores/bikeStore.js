import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useBikeStore = defineStore('bikes', () => {
  const bikes = ref([]);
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

  async function list() {
    const data = await apiCall('bikes_list');
    if (data) {
      bikes.value = data;
    }
    return data;
  }

  async function create(formData) {
    return apiCall('bikes_create', formData);
  }

  async function update(id, formData) {
    return apiCall('bikes_update', { id, ...formData });
  }

  async function delete_(id) {
    return apiCall('bikes_delete', { id });
  }

  async function refreshData() {
    return list();
  }

  return {
    bikes,
    loading,
    error,
    list,
    create,
    update,
    delete_,
    refreshData,
    apiCall
  };
});