<template>
  <div class="fixed top-4 right-4 z-50 animate-slide-in">
    <div
      :class="[
        'flex items-center gap-3 px-6 py-4 rounded-lg shadow-lg text-white min-w-80',
        type === 'success' ? 'bg-green-500' : 'bg-red-500',
      ]"
    >
      <CheckCircle v-if="type === 'success'" :size="20" />
      <AlertCircle v-else :size="20" />
      <span class="flex-1">{{ message }}</span>
      <button @click="$emit('close')" class="hover:opacity-80">
        <X :size="18" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { AlertCircle, CheckCircle, X } from "lucide-vue-next";

defineProps({
  message: String,
  type: String,
});

const emit = defineEmits(["close"]);

onMounted(() => {
  setTimeout(() => emit("close"), 4000);
});
</script>
