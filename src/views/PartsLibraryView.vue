<template>
  <div class="space-y-6">
    <header>
      <h2 class="text-3xl font-bold tracking-tight">Parts Library</h2>
      <p class="text-slate-400">Inventory and specifications for your motorcycle components.</p>
    </header>

    <!-- State Checks -->
    <div v-if="store.bikes.length === 0" class="text-center py-20 bg-slate-900/20 border-2 border-dashed border-slate-800 rounded-3xl">
      <div class="text-5xl mb-4">⚙️</div>
      <p class="text-slate-400 text-lg">Your library is empty.</p>
      <p class="text-slate-500 text-sm mt-2">Add a bike to your garage to start tracking its parts.</p>
      <router-link to="/garage" class="inline-block mt-6 px-6 py-2 bg-red-600 rounded-xl font-bold hover:bg-red-700 transition-colors">
        Go to Garage
      </router-link>
    </div>

    <!-- Parts Grid grouped by Bike -->
    <div v-else class="grid grid-cols-1 xl:grid-cols-2 gap-8">
      <div v-for="bike in store.bikes" :key="bike.id" 
           class="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden backdrop-blur-sm flex flex-col shadow-2xl">
        
        <!-- Header with Bike Info -->
        <div class="p-6 bg-gradient-to-r from-red-600/20 to-transparent border-b border-slate-800">
          <h3 class="text-xl font-black uppercase tracking-tighter italic">
            {{ bike.year }} {{ bike.make }} {{ bike.model }}
          </h3>
        </div>

        <div class="p-6 space-y-6 flex-1">
          <!-- Common Maintenance Items Section -->
          <div class="grid grid-cols-2 gap-4">
            <div class="p-4 bg-black/40 rounded-2xl border border-slate-800/50">
              <p class="text-[10px] text-slate-500 uppercase font-bold mb-1">Oil Type</p>
              <p class="text-slate-200 font-medium">10W-40 Synthetic</p>
            </div>
            <div class="p-4 bg-black/40 rounded-2xl border border-slate-800/50">
              <p class="text-[10px] text-slate-500 uppercase font-bold mb-1">Filter ID</p>
              <p class="text-slate-200 font-medium">HF204</p>
            </div>
          </div>

          <!-- Parts Table -->
          <div class="space-y-4">
            <div class="flex justify-between items-center px-2">
              <h4 class="text-xs font-bold text-red-500 uppercase tracking-widest">Component Catalog</h4>
              <button class="text-[10px] bg-slate-800 px-3 py-1 rounded-full text-slate-300 hover:bg-slate-700">+ Add Part</button>
            </div>
            
            <div class="space-y-2">
              <div v-for="i in 3" :key="i" class="flex items-center justify-between p-3 bg-slate-800/30 rounded-xl hover:bg-slate-800/50 transition-colors cursor-pointer">
                <div class="flex items-center gap-3">
                  <span class="text-lg">⛓️</span>
                  <div>
                    <p class="text-sm font-semibold">Drive Chain</p>
                    <p class="text-[10px] text-slate-500 font-mono">525 O-Ring • 112 Links</p>
                  </div>
                </div>
                <div class="text-right">
                  <span class="text-[10px] bg-green-500/10 text-green-500 px-2 py-0.5 rounded-md font-bold">IN STOCK</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Roadmap/Phase 4 Message -->
          <div class="mt-auto p-4 bg-red-600/5 rounded-2xl border border-red-600/20 text-center">
            <p class="text-xs text-red-400 font-medium">Detailed inventory management coming soon.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useBikeStore } from '@/stores/bikeStore';

const store = useBikeStore();
</script>