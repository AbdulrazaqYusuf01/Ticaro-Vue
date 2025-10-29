<template>
  <div class="bg-white rounded-2xl shadow-lg p-6">
    <div
      :class="[
        'w-12 h-12 rounded-xl bg-linear-to-br mb-4 flex items-center justify-center',
        colors[color],
      ]"
    >
      <LayoutDashboard class="text-white" :size="24" />
    </div>
    <div class="text-3xl font-bold text-gray-800 mb-1">{{ value }}</div>
    <div class="text-gray-600">{{ title }}</div>
  </div>
</template>

<script setup>
import { LayoutDashboard } from "lucide-vue-next";

defineProps({
  title: String,
  value: Number,
  color: String,
});

const colors = {
  indigo: "from-indigo-500 to-indigo-500",
  green: "from-emerald-500 to-emerald-500",
  amber: "from-amber-500 to-amber-500",
  gray: "from-slate-500 to-slate-500",
};
</script>
