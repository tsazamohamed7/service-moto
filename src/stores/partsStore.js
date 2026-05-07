import { defineStore } from 'pinia';
import { ref } from 'vue';

export const usePartsStore = defineStore('parts', () => {
  const parts = ref([]);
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
    const data = await apiCall('parts_list', payload);
    if (data) {
      parts.value = data;
    }
    return data;
  }

  async function create(formData) {
    return apiCall('parts_create', formData);
  }

  async function update(id, formData) {
    return apiCall('parts_update', { id, ...formData });
  }

  async function delete_(id) {
    return apiCall('parts_delete', { id });
  }

  return {
    parts,
    loading,
    error,
    list,
    create,
    update,
    delete_,
    apiCall
  };
});