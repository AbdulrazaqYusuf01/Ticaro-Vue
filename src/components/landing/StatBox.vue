<template>
  <div class="bg-white rounded-2xl p-8 shadow-lg text-center">
    <div class="text-4xl font-bold text-indigo-600 mb-2">{{ number }}</div>
    <div class="text-gray-600">{{ label }}</div>
  </div>
</template>

<script setup>
defineProps({
  number: String,
  label: String,
});
</script>
