<template>
  <button 
    :class="[
      'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-bold transition-all active:scale-95 disabled:opacity-50',
      variant === 'primary' ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/20' : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
    ]"
    v-bind="$attrs"
  >
    <slot />
  </button>
</template>

<script setup>
defineProps({
  variant: { type: String, default: 'primary' }
});
</script>