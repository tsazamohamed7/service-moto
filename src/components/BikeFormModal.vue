<template>
  <BaseModal :show="show" :title="bike ? 'Edit Motorcycle' : 'Add New Motorcycle'" @close="$emit('close')">
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-bold text-slate-500 uppercase mb-1">Make</label>
          <input v-model="form.make" required class="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:border-red-600 outline-none" placeholder="Honda">
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-500 uppercase mb-1">Model</label>
          <input v-model="form.model" required class="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:border-red-600 outline-none" placeholder="CB500X">
        </div>
      </div>
      
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-bold text-slate-500 uppercase mb-1">Year</label>
          <input v-model.number="form.year" type="number" required class="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white">
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-500 uppercase mb-1">Odometer (km)</label>
          <input v-model.number="form.current_odometer" type="number" required class="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white text-red-500 font-mono font-bold">
        </div>
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-500 uppercase mb-1">Maintenance Specs</label>
        <textarea v-model="form.torque_specs" class="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white h-24" placeholder="Oil capacity, torque settings, etc."></textarea>
      </div>

      <button type="submit" class="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-900/20">
        {{ bike ? 'Update Machine' : 'Register Bike' }}
      </button>
    </form>
  </BaseModal>
</template>

<script setup>
import { reactive, watch } from 'vue';
import BaseModal from './ui/BaseModal.vue';

const props = defineProps(['show', 'bike']);
const emit = defineEmits(['close', 'save']);

const form = reactive({
  make: '', model: '', year: new Date().getFullYear(),
  current_odometer: 0, torque_specs: '', vin: '', oil_capacity: ''
});

// 1. Define resetForm FIRST so it exists in memory
const resetForm = () => {
  form.make = ''; 
  form.model = ''; 
  form.year = new Date().getFullYear();
  form.current_odometer = 0;
  form.torque_specs = '';
  form.vin = '';
  form.oil_capacity = '';
};

// 2. NOW we can safely use it inside the watcher
watch(() => props.bike, (newBike) => {
  if (newBike) {
    Object.assign(form, newBike);
  } else {
    resetForm();
  }
}, { immediate: true });

const handleSubmit = () => {
  emit('save', { ...form });
};
</script>