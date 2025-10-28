<template>
  <div class="bg-white rounded-2xl shadow-lg p-8 mb-8">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">
      {{ ticket ? "Edit Ticket" : "Create New Ticket" }}
    </h2>

    <form @submit.prevent="handleSubmit" class="space-y-6">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Title <span class="text-red-500">*</span>
        </label>
        <input
          type="text"
          v-model="formData.title"
          @input="errors.title = ''"
          :class="[
            'w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500',
            errors.title ? 'border-red-500' : 'border-gray-300',
          ]"
          placeholder="Brief description of the issue"
        />
        <p v-if="errors.title" class="text-red-500 text-sm mt-1">
          {{ errors.title }}
        </p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2"
          >Description</label
        >
        <textarea
          v-model="formData.description"
          @input="errors.description = ''"
          rows="4"
          :class="[
            'w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500',
            errors.description ? 'border-red-500' : 'border-gray-300',
          ]"
          placeholder="Detailed description of the ticket..."
        />
        <p v-if="errors.description" class="text-red-500 text-sm mt-1">
          {{ errors.description }}
        </p>
        <p class="text-xs text-gray-500 mt-1">
          {{ formData.description.length }}/500 characters
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Status <span class="text-red-500">*</span>
          </label>
          <select
            v-model="formData.status"
            @change="errors.status = ''"
            :class="[
              'w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500',
              errors.status ? 'border-red-500' : 'border-gray-300',
            ]"
          >
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>
          <p v-if="errors.status" class="text-red-500 text-sm mt-1">
            {{ errors.status }}
          </p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2"
            >Priority</label
          >
          <select
            v-model="formData.priority"
            class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div class="flex gap-4">
        <button
          type="submit"
          class="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
        >
          {{ ticket ? "Update Ticket" : "Create Ticket" }}
        </button>
        <button
          type="button"
          @click="$emit('cancel')"
          class="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive, watch } from "vue";

const props = defineProps({
  ticket: Object,
});

const emit = defineEmits(["save", "cancel"]);

const formData = reactive({
  title: props.ticket?.title || "",
  description: props.ticket?.description || "",
  status: props.ticket?.status || "open",
  priority: props.ticket?.priority || "medium",
});

const errors = reactive({});

watch(
  () => props.ticket,
  (newTicket) => {
    if (newTicket) {
      formData.title = newTicket.title || "";
      formData.description = newTicket.description || "";
      formData.status = newTicket.status || "open";
      formData.priority = newTicket.priority || "medium";
    }
  }
);

const validate = () => {
  const newErrors = {};
  if (!formData.title.trim()) {
    newErrors.title = "Title is required";
  }
  if (!["open", "in_progress", "closed"].includes(formData.status)) {
    newErrors.status = "Status must be open, in_progress, or closed";
  }
  if (formData.description && formData.description.length > 500) {
    newErrors.description = "Description must be less than 500 characters";
  }
  return newErrors;
};

const handleSubmit = () => {
  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    Object.assign(errors, validationErrors);
    return;
  }

  emit("save", { ...formData });
};
</script>
