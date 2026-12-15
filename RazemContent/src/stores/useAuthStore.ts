import { defineStore } from "pinia";
import { ref } from "vue";

interface CurrentUser { 
  name: string;
  id: string | null;
  email?: string;
}

interface UserResponse {
  _id: string;
  username: string;
  email: string;
  error?: string;
}

const useAuthStore = defineStore("auth", () => {
  const currentUser = ref<CurrentUser | null>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const fetchCurrentUser = async (): Promise<void> => {
    loading.value = true;
    error.value = null;

    try {
      const url = `${import.meta.env.VITE_API_URL}/api/users/me`

      const response = await fetch(url, {
        method: "GET",
        credentials: "include",
      });

      const data: UserResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No autorizado")
      }

      currentUser.value = {
        name: data.username,
        id: data._id,
        email: data.email
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error desconocido';
      currentUser.value = { name: 'Invitado', id: null }
     } finally {
       loading.value = false;
     }
    }

    return {
      currentUser,
      loading,
      error,
      fetchCurrentUser
    }
})

export { useAuthStore }

