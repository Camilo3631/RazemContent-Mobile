import { ref } from 'vue';
import { useRouter } from 'vue-router';

const useRegister = () => {
    const loading = ref<boolean>(false);
    const error = ref<string | null>(null);
    const success = ref<boolean>(false);

    const router = useRouter();

    const register = async (
        username: string,
        email: string,
        password: string
    ) => {
        loading.value = true;
        error.value = null;
        success.value = false;

        try {
         const response = await fetch(`${import.meta.env.VITE_API_URL}/api/register`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              username,
              email,
              password
             })
            }
          );

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.message || 'Failed to register');
          }

          success.value = data.message,
          router.push('/login');

          return data;
        } catch (err) {
          error.value = err instanceof Error ? err.message : 'Error desconocido';
          throw err;  
        } finally {
          loading.value = false;
         } 
        }
   return {   
    loading,
    error,
    success,
    register
   }
}
export { useRegister };