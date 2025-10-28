<script setup>
import { ref, onMounted } from "vue";
import { Plus, Ticket } from "lucide-vue-next";
import Header from "../components/common/Header.vue";
import Footer from "../components/common/Footer.vue";
import Toast from "../components/common/Toast.vue";
import TicketCard from "../components/tickets/TicketCard.vue";
import TicketForm from "../components/tickets/TicketForm.vue";
import { loadTickets, saveTickets } from "../utils/ticketStorage";

const tickets = ref([]);
const loading = ref(true);
const showForm = ref(false);
const editingTicket = ref(null);
const toast = ref(null);

const fetchTickets = () => {
  try {
    const data = loadTickets();
    tickets.value = data;
  } catch (error) {
    toast.value = {
      message: "Failed to load tickets. Please retry.",
      type: "error",
    };
  } finally {
    loading.value = false;
  }
};

const handleDelete = (id) => {
  if (!window.confirm("Are you sure you want to delete this ticket?")) return;

  try {
    tickets.value = tickets.value.filter((t) => t.id !== id);
    saveTickets(tickets.value);
    toast.value = { message: "Ticket deleted successfully!", type: "success" };
  } catch (error) {
    toast.value = {
      message: "Failed to delete ticket. Please try again.",
      type: "error",
    };
  }
};

const handleSave = (ticketData) => {
  try {
    if (editingTicket.value) {
      // Update existing ticket
      tickets.value = tickets.value.map((t) =>
        t.id === editingTicket.value.id
          ? {
              ...ticketData,
              id: editingTicket.value.id,
              createdAt: editingTicket.value.createdAt,
            }
          : t
      );
      toast.value = {
        message: "Ticket updated successfully!",
        type: "success",
      };
    } else {
      // Create new ticket
      const newTicket = {
        ...ticketData,
        id: Math.max(0, ...tickets.value.map((t) => t.id)) + 1,
        createdAt: new Date().toISOString(),
      };
      tickets.value = [...tickets.value, newTicket];
      toast.value = {
        message: "Ticket created successfully!",
        type: "success",
      };
    }

    saveTickets(tickets.value);
    showForm.value = false;
    editingTicket.value = null;
  } catch (error) {
    toast.value = {
      message: "Failed to save ticket. Please try again.",
      type: "error",
    };
  }
};

const handleEdit = (ticket) => {
  editingTicket.value = ticket;
  showForm.value = true;
};

onMounted(() => {
  fetchTickets();
});
</script>

<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 to-indigo-50">
    <Header />
    <Toast
      v-if="toast"
      :message="toast.message"
      :type="toast.type"
      @close="toast = null"
    />

    <div class="max-w-[1440px] mx-auto px-6 py-12">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-3xl font-bold text-gray-800 mb-2">
            Ticket Management
          </h1>
          <p class="text-gray-600">Create, view, and manage support tickets</p>
        </div>
        <button
          @click="
            showForm = true;
            editingTicket = null;
          "
          class="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus :size="20" />
          New Ticket
        </button>
      </div>

      <TicketForm
        v-if="showForm"
        :ticket="editingTicket"
        @save="handleSave"
        @cancel="
          showForm = false;
          editingTicket = null;
        "
      />

      <div v-if="loading" class="text-center py-12">Loading tickets...</div>

      <div
        v-else-if="tickets.length === 0"
        class="bg-white rounded-2xl shadow-lg p-12 text-center"
      >
        <Ticket class="mx-auto text-gray-400 mb-4" :size="64" />
        <h3 class="text-xl font-semibold text-gray-800 mb-2">No tickets yet</h3>
        <p class="text-gray-600 mb-6">
          Create your first ticket to get started
        </p>
        <button
          @click="showForm = true"
          class="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
        >
          Create First Ticket
        </button>
      </div>

      <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <TicketCard
          v-for="ticket in tickets"
          :key="ticket.id"
          :ticket="ticket"
          @edit="handleEdit"
          @delete="handleDelete"
        />
      </div>
    </div>

    <Footer />
  </div>
</template>
