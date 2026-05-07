<template>
  <BaseModal :show="show" title="Add Service Record" @close="$emit('close')">
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <label class="block text-[10px] font-bold text-slate-500 uppercase mb-1">Select Motorcycle</label>
        <select v-model="form.bike_id" required class="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white outline-none focus:border-red-600">
          <option value="" disabled>-- Choose a bike --</option>
          <option v-for="bike in bikes" :key="bike.id" :value="bike.id">
            {{ bike.make }} {{ bike.model }}
          </option>
        </select>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <BaseInput v-model="form.service_date" type="date" label="Date" required />
        <BaseInput v-model.number="form.mileage_at_service" type="number" label="Odometer (km)" required />
      </div>

      <BaseInput v-model.number="form.total_cost" type="number" step="0.01" label="Total Cost ($)" required />

      <div>
        <label class="block text-[10px] font-bold text-slate-500 uppercase mb-1">Service Details</label>
        <textarea v-model="form.notes" class="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white h-24 outline-none focus:border-red-600" placeholder="Describe the work performed..."></textarea>
      </div>

      <button type="submit" class="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-900/20">
        Save Service Log
      </button>
    </form>
  </BaseModal>
</template>

<script setup>
import { reactive } from 'vue';
import BaseModal from './ui/BaseModal.vue';
import BaseInput from './ui/BaseInput.vue';

const props = defineProps(['show', 'bikes']);
const emit = defineEmits(['close', 'save']);

const form = reactive({
  bike_id: '',
  service_date: new Date().toISOString().split('T')[0],
  mileage_at_service: 0,
  total_cost: 0,
  notes: ''
});

const handleSubmit = () => {
  emit('save', { ...form });
  // Reset form after submit
  form.notes = '';
  form.total_cost = 0;
};
</script>