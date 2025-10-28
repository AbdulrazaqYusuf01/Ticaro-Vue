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
        <h2 class="text-3xl font-bold text-gray-800 mb-2">Create Account</h2>
        <p class="text-gray-600 mb-8">Join TicketFlow today</p>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"
              >Name</label
            >
            <input
              type="text"
              v-model="formData.name"
              @input="errors.name = ''"
              :class="[
                'w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500',
                errors.name ? 'border-red-500' : 'border-gray-300',
              ]"
            />
            <p v-if="errors.name" class="text-red-500 text-sm mt-1">
              {{ errors.name }}
            </p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"
              >Email</label
            >
            <input
              type="email"
              v-model="formData.email"
              @input="errors.email = ''"
              :class="[
                'w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500',
                errors.email ? 'border-red-500' : 'border-gray-300',
              ]"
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
              v-model="formData.password"
              @input="errors.password = ''"
              :class="[
                'w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500',
                errors.password ? 'border-red-500' : 'border-gray-300',
              ]"
            />
            <p v-if="errors.password" class="text-red-500 text-sm mt-1">
              {{ errors.password }}
            </p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"
              >Confirm Password</label
            >
            <input
              type="password"
              v-model="formData.confirmPassword"
              @input="errors.confirmPassword = ''"
              :class="[
                'w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500',
                errors.confirmPassword ? 'border-red-500' : 'border-gray-300',
              ]"
            />
            <p v-if="errors.confirmPassword" class="text-red-500 text-sm mt-1">
              {{ errors.confirmPassword }}
            </p>
          </div>

          <button
            type="submit"
            class="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Create Account
          </button>
        </form>

        <div class="mt-6 text-center text-gray-600">
          Already have an account?
          <a href="#/auth/login" class="text-indigo-600 hover:underline"
            >Sign in</a
          >
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import Header from "../components/common/Header.vue";
import Footer from "../components/common/Footer.vue";
import Toast from "../components/common/Toast.vue";
import { useAuth } from "../composables/useAuth";

const formData = reactive({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
});

const errors = reactive({});
const toast = ref(null);
const { login } = useAuth();

const validate = () => {
  const newErrors = {};
  if (!formData.name) newErrors.name = "Name is required";
  if (!formData.email) newErrors.email = "Email is required";
  if (formData.email && !/\S+@\S+\.\S+/.test(formData.email))
    newErrors.email = "Invalid email format";
  if (!formData.password) newErrors.password = "Password is required";
  if (formData.password && formData.password.length < 6)
    newErrors.password = "Password must be at least 6 characters";
  if (formData.password !== formData.confirmPassword)
    newErrors.confirmPassword = "Passwords do not match";
  return newErrors;
};

const handleSubmit = () => {
  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    Object.assign(errors, validationErrors);
    return;
  }

  login({ email: formData.email, name: formData.name });
  toast.value = { message: "Account created successfully!", type: "success" };
  setTimeout(() => {
    window.location.hash = "#/dashboard";
  }, 1000);
};
</script>
