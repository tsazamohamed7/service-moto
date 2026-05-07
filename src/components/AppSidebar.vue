<template>
  <aside class="w-72 bg-slate-900/50 border-r border-slate-800 backdrop-blur-xl flex flex-col h-full">
    <div class="p-8">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center italic font-black">M</div>
        <h1 class="text-xl font-black tracking-tighter uppercase italic">MotoTracker</h1>
      </div>
    </div>
    
    <nav class="flex-1 p-4 space-y-2">
      <router-link 
        v-for="item in navItems" 
        :key="item.path"
        :to="item.path"
        class="flex items-center px-4 py-3 rounded-xl transition-all duration-300 hover:bg-slate-800 group"
        active-class="bg-red-600/10 text-red-500 shadow-[inset_4px_0_0_0_#dc2626]"
      >
        <span class="mr-3 text-lg">{{ item.icon }}</span> 
        <span class="font-bold text-sm tracking-tight">{{ item.name }}</span>
      </router-link>
    </nav>
  </aside>
</template>

<script setup>
const navItems = [
  { name: 'DASHBOARD', path: '/', icon: '📊' },
  { name: 'GARAGE', path: '/garage', icon: '🏘️' },
  { name: 'SERVICE LOGS', path: '/logs', icon: '📝' },
  { name: 'PARTS LIBRARY', path: '/parts', icon: '⚙️' }
];
</script>