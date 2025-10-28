import { ref, onMounted } from "vue";

const user = ref(null);
const loading = ref(true);

export function useAuth() {
  onMounted(() => {
    const token = localStorage.getItem("ticket_session");
    if (token) {
      try {
        const userData = JSON.parse(token);
        user.value = userData;
      } catch (err) {
        console.error(err);
        localStorage.removeItem("ticket_session");
      }
    }
    loading.value = false;
  });

  const login = (userData) => {
    const sessionData = { ...userData, timestamp: Date.now() };
    localStorage.setItem("ticket_session", JSON.stringify(sessionData));
    user.value = sessionData;
  };

  const logout = () => {
    localStorage.removeItem("ticket_session");
    user.value = null;
    window.location.hash = "#/";
  };

  return { user, login, logout, loading };
}
