<template>
  <header class="bg-white shadow-sm sticky top-0 z-40">
    <div class="max-w-[1440px] mx-auto px-6 py-4">
      <div class="flex items-center justify-between">
        <a href="#/" class="text-2xl font-bold text-indigo-600">Ticaro</a>

        <nav class="md:flex items-center sm:hidden gap-6">
          <template v-if="user">
            <a href="#/dashboard" class="text-gray-700 hover:text-indigo-600"
              >Dashboard</a
            >
            <a href="#/tickets" class="text-gray-700 hover:text-indigo-600"
              >Tickets</a
            >
            <button
              @click="logout"
              class="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
            >
              <LogOut :size="18" />
              Logout
            </button>
          </template>
          <template v-else>
            <a href="#/auth/login" class="text-gray-700 hover:text-indigo-600"
              >Login</a
            >
            <a
              href="#/auth/signup"
              class="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
            >
              Sign Up
            </a>
          </template>
        </nav>

        <button @click="mobileMenuOpen = !mobileMenuOpen" class="md:hidden">
          <Menu />
        </button>
      </div>

      <nav
        v-if="mobileMenuOpen"
        class="md:hidden mt-4 flex flex-col gap-3 pb-4"
      >
        <template v-if="user">
          <a href="#/dashboard" class="text-gray-700 hover:text-indigo-600 py-2"
            >Dashboard</a
          >
          <a href="#/tickets" class="text-gray-700 hover:text-indigo-600 py-2"
            >Tickets</a
          >
          <button
            @click="logout"
            class="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 w-full justify-center"
          >
            <LogOut :size="18" />
            Logout
          </button>
        </template>
        <template v-else>
          <a
            href="#/auth/login"
            class="text-gray-700 hover:text-indigo-600 py-2"
            >Login</a
          >
          <a
            href="#/auth/signup"
            class="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 text-center"
          >
            Sign Up
          </a>
        </template>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from "vue";
import { Menu, LogOut } from "lucide-vue-next";
import { useAuth } from "../../composables/useAuth";

const mobileMenuOpen = ref(false);
const { user, logout } = useAuth();
</script>
