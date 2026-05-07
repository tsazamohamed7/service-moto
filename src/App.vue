<template>
  <div class="flex h-screen bg-slate-950 text-slate-100 font-sans">
    <!-- Sidebar -->
    <aside class="w-72 bg-slate-900/50 border-r border-slate-800 backdrop-blur-xl flex flex-col">
      <div class="p-6 border-b border-red-600/30">
        <h1 class="text-xl font-bold tracking-tight">🏍️ MotoTracker</h1>
      </div>
      
      <nav class="flex-1 p-4 space-y-2">
        <router-link 
          v-for="item in navItems" 
          :key="item.view"
          :to="item.path"
          class="flex items-center px-4 py-3 rounded-full transition-all duration-300 hover:bg-red-600/10 hover:text-red-500"
          active-class="bg-red-600/20 text-red-500 font-semibold shadow-[0_0_15px_rgba(220,38,38,0.2)]"
        >
          <span class="mr-3">{{ item.icon }}</span> {{ item.name }}
        </router-link>
      </nav>

      <div class="p-4 border-t border-slate-800">
        <button @click="showAddModal = true" class="w-full py-3 bg-red-600 hover:bg-red-700 rounded-xl font-bold transition-all transform hover:-translate-y-1">
          + Add Bike
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 overflow-y-auto p-8 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
      <router-view />
    </main>
  </div>

  <BikeFormModal 
  :show="showAddModal" 
  :bike="editingBike" 
  @close="closeBikeModal" 
  @save="saveBike" 
  />
</template>

<script setup>
import { ref } from 'vue';
import { useBikeStore } from '@/stores/bikeStore';
import BikeFormModal from '@/components/BikeFormModal.vue';

const store = useBikeStore();
const showAddModal = ref(false);
const editingBike = ref(null);

const closeBikeModal = () => {
  showAddModal.value = false;
  editingBike.value = null;
};

const navItems = [
  { name: 'Dashboard', path: '/', icon: '📊' },
  { name: 'Garage', path: '/garage', icon: '🏘️' },
  { name: 'Service Logs', path: '/logs', icon: '📝' }
];

const saveBike = async (formData) => {
  const action = formData.id ? 'bikes_update' : 'bikes_create';
  const result = await store.apiCall(action, formData);
  if (result) {
    await store.refreshData();
    closeBikeModal();
  }
};
</script>