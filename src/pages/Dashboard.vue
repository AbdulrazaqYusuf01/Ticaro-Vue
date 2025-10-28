<script setup>
import { ref, reactive, onMounted } from "vue";
import { Ticket, Plus } from "lucide-vue-next";
import Header from "../components/common/Header.vue";
import Footer from "../components/common/Footer.vue";
import DashboardCard from "../components/dashboard/DashboardCard.vue";
import { useAuth } from "../composables/useAuth";
import { loadTickets } from "../utils/ticketStorage";

const stats = reactive({ total: 0, open: 0, in_progress: 0, closed: 0 });
const loading = ref(true);
const { user } = useAuth();

const fetchStats = () => {
  try {
    const tickets = loadTickets();

    stats.total = tickets.length;
    stats.open = tickets.filter((t) => t.status === "open").length;
    stats.in_progress = tickets.filter(
      (t) => t.status === "in_progress"
    ).length;
    stats.closed = tickets.filter((t) => t.status === "closed").length;
  } catch (error) {
    console.error("Failed to fetch stats:", error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchStats();
});
</script>

<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 to-indigo-50">
    <Header />

    <div class="max-w-[1440px] mx-auto px-6 py-12">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
        <p class="text-gray-600">Welcome back, {{ user?.name }}!</p>
      </div>

      <div v-if="loading" class="text-center py-12">Loading statistics...</div>

      <div v-else class="grid md:grid-cols-4 gap-6 mb-12">
        <DashboardCard
          title="Total Tickets"
          :value="stats.total"
          color="indigo"
        />
        <DashboardCard title="Open" :value="stats.open" color="green" />
        <DashboardCard
          title="In Progress"
          :value="stats.in_progress"
          color="amber"
        />
        <DashboardCard title="Closed" :value="stats.closed" color="gray" />
      </div>

      <div class="bg-white rounded-2xl shadow-lg p-8">
        <h2 class="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h2>
        <div class="grid md:grid-cols-2 gap-4">
          <a
            href="#/tickets"
            class="flex items-center gap-4 p-6 bg-linear-to-br from-indigo-50 to-purple-50 rounded-xl hover:shadow-md transition-shadow"
          >
            <Ticket class="text-indigo-600" :size="32" />
            <div>
              <div class="font-semibold text-gray-800">Manage Tickets</div>
              <div class="text-sm text-gray-600">
                View and manage all tickets
              </div>
            </div>
          </a>
          <a
            href="#/tickets"
            class="flex items-center gap-4 p-6 bg-linear-to-br from-green-50 to-emerald-50 rounded-xl hover:shadow-md transition-shadow"
          >
            <Plus class="text-green-600" :size="32" />
            <div>
              <div class="font-semibold text-gray-800">Create New Ticket</div>
              <div class="text-sm text-gray-600">Add a new support ticket</div>
            </div>
          </a>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>
