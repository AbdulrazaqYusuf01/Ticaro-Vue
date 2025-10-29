<template>
  <div
    class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
  >
    <div
      :class="[
        `w-16 h-16 rounded-xl bg-linear-to-br mb-6 flex items-center justify-center`,
        gradient,
      ]"
    >
      <Ticket class="text-white" :size="32" />
    </div>
    <h3 class="text-xl font-bold mb-3 text-gray-800">{{ title }}</h3>
    <p class="text-gray-600">{{ description }}</p>
  </div>
</template>

<script setup>
import { Ticket } from "lucide-vue-next";

defineProps({
  title: String,
  description: String,
  gradient: String,
});
</script>
