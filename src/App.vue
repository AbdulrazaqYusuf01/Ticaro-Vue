<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import LandingPage from "./pages/LandingPage.vue";
import LoginPage from "./pages/LoginPage.vue";
import SignupPage from "./pages/SignupPage.vue";
import Dashboard from "./pages/Dashboard.vue";
import TicketManagement from "./pages/TicketManagement.vue";
import { useAuth } from "./composables/useAuth";

const route = ref(window.location.hash.slice(1) || "/");
const { user, loading } = useAuth();

const currentComponent = computed(() => {
  if (loading.value) return null;

  const protectedRoutes = ["/dashboard", "/tickets"];
  const isProtected = protectedRoutes.some((r) => route.value.startsWith(r));

  if (isProtected && !user.value) {
    window.location.hash = "#/auth/login";
    return LoginPage;
  }

  switch (route.value) {
    case "/":
    case "":
      return LandingPage;
    case "/auth/login":
      return LoginPage;
    case "/auth/signup":
      return SignupPage;
    case "/dashboard":
      return Dashboard;
    case "/tickets":
      return TicketManagement;
    default:
      return LandingPage;
  }
});

const handleHashChange = () => {
  route.value = window.location.hash.slice(1) || "/";
};

onMounted(() => {
  window.addEventListener("hashchange", handleHashChange);
});

onUnmounted(() => {
  window.removeEventListener("hashchange", handleHashChange);
});
</script>

<template>
  <div id="app">
    <component :is="currentComponent" />
  </div>
</template>

<style>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap");

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Poppins", sans-serif;
}

@keyframes slide-in {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.animate-slide-in {
  animation: slide-in 0.3s ease-out;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
