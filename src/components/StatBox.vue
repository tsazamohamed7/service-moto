<template>
  <div class="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl backdrop-blur-sm group hover:border-red-600/30 transition-colors">
    <p class="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{{ label }}</p>
    <div class="flex items-baseline gap-2 mt-2">
      <p class="text-3xl font-black text-red-500">{{ value }}</p>
      <p v-if="unit" class="text-xs text-slate-500">{{ unit }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps(['label', 'value', 'unit']);
</script>