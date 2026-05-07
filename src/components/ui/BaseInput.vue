<template>
  <div class="space-y-1.5 w-full">
    <label v-if="label" class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">
      {{ label }}
    </label>
    <input 
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      v-bind="$attrs"
      class="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white placeholder:text-slate-700 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-all"
    >
  </div>
</template>

<script setup>
defineProps(['modelValue', 'label']);
defineEmits(['update:modelValue']);
</script>