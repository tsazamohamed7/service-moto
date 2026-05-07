<template>
  <div class="space-y-8">
    <header>
      <h2 class="text-3xl font-bold">Dashboard</h2>
      <p class="text-slate-400">Overview of your fleet maintenance</p>
    </header>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div v-for="stat in stats" :key="stat.label" class="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl backdrop-blur-sm">
        <p class="text-sm text-slate-400 uppercase tracking-wider">{{ stat.label }}</p>
        <p class="text-3xl font-bold text-red-500 mt-2">{{ stat.value }}</p>
      </div>
    </div>

    <!-- Recent Activity Table -->
    <div class="bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-sm">
      <div class="p-6 border-b border-slate-800">
        <h3 class="font-bold">Recent Service Activity</h3>
      </div>
      <table class="w-full text-left">
        <thead class="bg-slate-800/50 text-slate-400 text-xs uppercase">
          <tr>
            <th class="p-4">Bike</th>
            <th class="p-4">Date</th>
            <th class="p-4">Cost</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-800">
          <tr v-for="log in recentLogs" :key="log.id" class="hover:bg-red-600/5 transition-colors">
            <td class="p-4 font-medium">{{ getBikeName(log.bike_id) }}</td>
            <td class="p-4 text-slate-400">{{ log.service_date }}</td>
            <td class="p-4 text-red-400">${{ log.total_cost }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useBikeStore } from '@/stores/bikeStore';

const store = useBikeStore();

const stats = computed(() => [
  { label: 'Total Bikes', value: store.bikes.length },
  { label: 'Total Records', value: store.serviceLogs.length },
  { label: 'Total Spent', value: `$${store.serviceLogs.reduce((a, b) => a + b.total_cost, 0)}` }
]);

const recentLogs = computed(() => [...store.serviceLogs].reverse().slice(0, 5));
const getBikeName = (id) => {
  const b = store.bikes.find(x => x.id === id);
  return b ? `${b.make} ${b.model}` : 'Unknown';
};
</script>