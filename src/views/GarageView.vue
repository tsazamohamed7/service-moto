<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center">
      <div>
        <h2 class="text-3xl font-bold tracking-tight">Your Garage</h2>
        <p class="text-slate-400">Manage your fleet and technical specifications.</p>
      </div>
      <div class="flex gap-3">
        <button @click="store.refreshData()" class="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
          🔄
        </button>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="store.bikes.length === 0 && !store.loading" class="text-center py-20 bg-slate-900/20 border-2 border-dashed border-slate-800 rounded-3xl">
      <div class="text-5xl mb-4">🏘️</div>
      <p class="text-slate-400">Your garage is empty. Add a bike to get started.</p>
    </div>

    <!-- Loading State -->
    <div v-if="store.loading" class="flex justify-center py-20">
      <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
    </div>

    <!-- Bike Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="bike in store.bikes" :key="bike.id" 
           class="group bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm hover:border-red-600/50 transition-all duration-300 hover:-translate-y-1 shadow-xl">
        
        <div class="flex justify-between items-start mb-4">
          <div>
            <h3 class="text-xl font-bold">{{ bike.make }} {{ bike.model }}</h3>
            <span class="text-sm text-slate-500 font-mono">{{ bike.year }} • {{ bike.vin || 'NO VIN' }}</span>
          </div>
          <div class="bg-red-600/10 text-red-500 p-2 rounded-lg text-xs font-bold">
            ACTIVE
          </div>
        </div>

        <!-- Odometer Display -->
        <div class="bg-black/40 rounded-xl p-4 mb-6 border border-slate-800 group-hover:border-red-900/30 transition-colors">
          <p class="text-[10px] uppercase tracking-widest text-slate-500 mb-1">Current Odometer</p>
          <p class="text-3xl font-black text-red-600 font-mono">
            {{ bike.current_odometer.toLocaleString() }} <span class="text-sm text-slate-400 font-normal">km</span>
          </p>
        </div>

        <!-- Specs List -->
        <div class="space-y-2 mb-6">
          <div v-if="bike.oil_capacity" class="flex justify-between text-sm">
            <span class="text-slate-500">Oil Capacity</span>
            <span class="font-medium">{{ bike.oil_capacity }}</span>
          </div>
          <div v-if="bike.torque_specs" class="text-sm">
            <span class="text-slate-500 block mb-1">Maintenance Notes:</span>
            <p class="text-slate-300 bg-slate-800/50 p-2 rounded-md italic">{{ bike.torque_specs }}</p>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex gap-2 pt-4 border-t border-slate-800">
          <button @click="handleEdit(bike)" class="flex-1 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-semibold transition-colors">
            Edit
          </button>
          <router-link :to="{ name: 'logs', query: { bikeId: bike.id }}" class="flex-1 py-2 rounded-lg bg-red-600/10 hover:bg-red-600/20 text-red-500 text-sm font-semibold text-center transition-colors">
            Logs
          </router-link>
          <button @click="handleDelete(bike.id)" class="px-3 py-2 rounded-lg bg-slate-800 hover:bg-red-900/40 hover:text-red-500 transition-all">
            🗑️
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useBikeStore } from '@/stores/bikeStore';

const store = useBikeStore();

onMounted(() => {
  if (store.bikes.length === 0) {
    store.refreshData();
  }
});

const handleEdit = (bike) => {
  // We will implement the Modal logic in the next step
  console.log('Edit bike:', bike.id);
};

const handleDelete = async (id) => {
  if (confirm('Permanently remove this bike from your garage?')) {
    await store.apiCall('bikes_delete', { id });
    await store.refreshData();
  }
};
</script>