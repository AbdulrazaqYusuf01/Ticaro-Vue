<template>
  <div
    class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
  >
    <div class="flex items-start justify-between mb-4">
      <h3 class="text-xl font-bold text-gray-800 flex-1 mr-2">
        {{ ticket.title }}
      </h3>
      <span
        :class="[
          'px-3 py-1 rounded-full text-xs font-semibold',
          statusColors[ticket.status],
        ]"
      >
        {{ statusLabels[ticket.status] }}
      </span>
    </div>

    <p v-if="ticket.description" class="text-gray-600 mb-4 line-clamp-3">
      {{ ticket.description }}
    </p>

    <div v-if="ticket.priority" class="mb-4">
      <span class="text-sm text-gray-500">Priority: </span>
      <span class="text-sm font-semibold text-gray-700 capitalize">{{
        ticket.priority
      }}</span>
    </div>

    <div class="text-xs text-gray-500 mb-4">
      Created: {{ new Date(ticket.createdAt).toLocaleDateString() }}
    </div>

    <div class="flex gap-2">
      <button
        @click="$emit('edit', ticket)"
        class="flex-1 flex items-center justify-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-100 transition-colors"
      >
        <Edit2 :size="16" />
        Edit
      </button>
      <button
        @click="$emit('delete', ticket.id)"
        class="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors"
      >
        <Trash2 :size="16" />
        Delete
      </button>
    </div>
  </div>
</template>

<script setup>
import { Edit2, Trash2 } from "lucide-vue-next";

defineProps({
  ticket: Object,
});

defineEmits(["edit", "delete"]);

const statusColors = {
  open: "bg-green-100 text-green-800",
  in_progress: "bg-amber-100 text-amber-800",
  closed: "bg-gray-100 text-gray-800",
};

const statusLabels = {
  open: "Open",
  in_progress: "In Progress",
  closed: "Closed",
};
</script>
