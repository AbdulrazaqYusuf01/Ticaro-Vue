<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 to-indigo-50">
    <Header />
    <Toast
      v-if="toast"
      :message="toast.message"
      :type="toast.type"
      @close="toast = null"
    />

    <div class="max-w-[1440px] mx-auto px-6 py-20">
      <div class="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h2 class="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h2>
        <p class="text-gray-600 mb-8">Sign in to your account</p>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"
              >Email</label
            >
            <input
              type="email"
              v-model="email"
              @input="errors.email = ''"
              :class="[
                'w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500',
                errors.email ? 'border-red-500' : 'border-gray-300',
              ]"
              placeholder="demo@ticketflow.com"
            />
            <p v-if="errors.email" class="text-red-500 text-sm mt-1">
              {{ errors.email }}
            </p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"
              >Password</label
            >
            <input
              type="password"
              v-model="password"
              @input="errors.password = ''"
              :class="[
                'w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500',
                errors.password ? 'border-red-500' : 'border-gray-300',
              ]"
              placeholder="demo123"
            />
            <p v-if="errors.password" class="text-red-500 text-sm mt-1">
              {{ errors.password }}
            </p>
          </div>

          <button
            type="submit"
            class="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Sign In
          </button>
        </form>

        <div class="mt-6 text-center text-gray-600">
          Don't have an account?
          <a href="#/auth/signup" class="text-indigo-600 hover:underline"
            >Sign up</a
          >
        </div>

        <div class="mt-6 p-4 bg-blue-50 rounded-lg">
          <p class="text-sm text-gray-700">
            <strong>Demo Credentials:</strong>
          </p>
          <p class="text-sm text-gray-600">Email: demo@ticketflow.com</p>
          <p class="text-sm text-gray-600">Password: demo123</p>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import Header from "../components/common/Header.vue";
import Footer from "../components/common/Footer.vue";
import Toast from "../components/common/Toast.vue";
import { useAuth } from "../composables/useAuth";

const email = ref("");
const password = ref("");
const errors = reactive({});
const toast = ref(null);
const { login } = useAuth();

const validate = () => {
  const newErrors = {};
  if (!email.value) newErrors.email = "Email is required";
  if (!password.value) newErrors.password = "Password is required";
  if (email.value && !/\S+@\S+\.\S+/.test(email.value))
    newErrors.email = "Invalid email format";
  return newErrors;
};

const handleSubmit = () => {
  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    Object.assign(errors, validationErrors);
    return;
  }

  if (email.value === "demo@ticketflow.com" && password.value === "demo123") {
    login({ email: email.value, name: "Demo User" });
    toast.value = { message: "Login successful!", type: "success" };
    setTimeout(() => {
      window.location.hash = "#/dashboard";
    }, 1000);
  } else {
    toast.value = {
      message: "Invalid credentials. Try demo@ticketflow.com / demo123",
      type: "error",
    };
  }
};
</script>
