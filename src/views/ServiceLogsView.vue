<template>
  <div class="space-y-6">
    <div class="flex justify-between items-end">
      <div>
        <h2 class="text-3xl font-bold tracking-tight">Service Logs</h2>
        <p class="text-slate-400">Track maintenance history and upcoming service intervals.</p>
      </div>
      <button @click="showLogModal = true" class="btn-primary px-6 py-2 rounded-xl bg-red-600 hover:bg-red-700 font-bold transition-all shadow-lg shadow-red-900/20">
        + Add Log
      </button>
    </div>

    <!-- Filters/Tabs -->
    <div class="flex gap-2 p-1 bg-slate-900/60 rounded-2xl w-fit border border-slate-800">
      <button 
        @click="selectedBikeFilter = null"
        :class="[!selectedBikeFilter ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-slate-200']"
        class="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
      >
        All Bikes
      </button>
      <button 
        v-for="bike in store.bikes" 
        :key="bike.id"
        @click="selectedBikeFilter = bike.id"
        :class="[selectedBikeFilter === bike.id ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-slate-200']"
        class="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
      >
        {{ bike.model }}
      </button>
    </div>

    <!-- Logs Content -->
    <div v-if="filteredLogs.length === 0" class="text-center py-20 bg-slate-900/20 border-2 border-dashed border-slate-800 rounded-3xl">
      <div class="text-5xl mb-4">📝</div>
      <p class="text-slate-400">No service records found for this selection.</p>
    </div>

    <div v-else class="space-y-8">
      <div v-for="bikeGroup in groupedLogs" :key="bikeGroup.bikeId" class="bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-sm">
        <div class="p-4 bg-slate-800/30 border-b border-slate-800 flex justify-between items-center">
          <h3 class="font-bold text-red-500">{{ bikeGroup.bikeName }}</h3>
          <span class="text-xs font-mono text-slate-500 uppercase tracking-widest">
            {{ bikeGroup.logs.length }} Records
          </span>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead class="bg-black/20 text-slate-500 text-[10px] uppercase tracking-wider">
              <tr>
                <th class="p-4">Date</th>
                <th class="p-4">Odometer</th>
                <th class="p-4">Cost</th>
                <th class="p-4">Notes</th>
                <th class="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800/50">
              <tr v-for="log in bikeGroup.logs" :key="log.id" class="hover:bg-red-600/5 transition-colors group">
                <td class="p-4 font-medium">{{ formatDate(log.service_date) }}</td>
                <td class="p-4 font-mono text-slate-300">{{ log.mileage_at_service.toLocaleString() }} km</td>
                <td class="p-4 text-red-400 font-bold">${{ log.total_cost.toFixed(2) }}</td>
                <td class="p-4 text-sm text-slate-400 max-w-xs truncate">{{ log.notes }}</td>
                <td class="p-4 text-right">
                  <button @click="deleteLog(log.id)" class="opacity-0 group-hover:opacity-100 transition-opacity text-slate-500 hover:text-red-500">
                    🗑️
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal for adding new service log -->
  <LogFormModal 
    :show="showLogModal"
    :bikes="store.bikes"
    @close="showLogModal = false"
    @save="saveServiceLog"
  />
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useBikeStore } from '@/stores/bikeStore';
import LogFormModal from '@/components/LogFormModal.vue';

const store = useBikeStore();
const route = useRoute();
const selectedBikeFilter = ref(null);
const showLogModal = ref(false);

onMounted(() => {
  if (route.query.bikeId) {
    selectedBikeFilter.value = route.query.bikeId;
  }
  // Load data on mount
  if (store.bikes.length === 0) {
    store.refreshData();
  }
});

const filteredLogs = computed(() => {
  if (!selectedBikeFilter.value) return store.serviceLogs;
  return store.serviceLogs.filter(log => log.bike_id === selectedBikeFilter.value);
});

const groupedLogs = computed(() => {
  const groups = {};
  filteredLogs.value.forEach(log => {
    if (!groups[log.bike_id]) {
      const bike = store.bikes.find(b => b.id === log.bike_id);
      groups[log.bike_id] = {
        bikeId: log.bike_id,
        bikeName: bike ? `${bike.make} ${bike.model}` : 'Unknown Bike',
        logs: []
      };
    }
    groups[log.bike_id].logs.push(log);
  });
  
  // Sort logs by date descending within groups
  Object.values(groups).forEach(group => {
    group.logs.sort((a, b) => new Date(b.service_date) - new Date(a.service_date));
  });
  
  return Object.values(groups);
});

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

const saveServiceLog = async (formData) => {
  const result = await store.apiCall('service_logs_create', formData);
  if (result) {
    await store.refreshData();
    showLogModal.value = false;
  }
};

const deleteLog = async (id) => {
  if (confirm('Delete this service record?')) {
    await store.apiCall('service_logs_delete', { id });
    await store.refreshData();
  }
};
</script>