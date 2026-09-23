import { ref, Ref } from "vue";
import { useRouter } from "vue-router";

interface User {
    id: string;
    email: string;
    [key: string]: any;
}

interface LoginResponse {
    user: User;
    token?: string;
    message?: string;
}

interface UseLoginReturn {
    user: Ref<User | null>;
    loading: Ref<boolean>;
    error: Ref<string | null>;
    login: (email: string, password: string) => Promise<LoginResponse>;
}

const useLogin = (): UseLoginReturn => {
    const user = ref<User | null>(null)
    const loading = ref<boolean>(false)
    const error = ref<string | null>(null)

    const router = useRouter()

    const login = async (email: string, password: string): Promise<LoginResponse> => {
       loading.value = true;
       error.value = null;

       try {
        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/api/login`, {
                method: 'POST',
                credentials: 'include',  
                headers: {
                    'Content-Type': 'application/json'    
                },
                body: JSON.stringify({
                    email,
                    password
                })
             }
        );

        const data: LoginResponse = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Error al iniciar sesión');
        }

        user.value = data.user;
        await router.push('/dashboard');

        return data;
       } catch (err) {
        error.value = err instanceof Error ? err.message : 'Error al iniciar sesión';
        throw err;
       } finally {
        loading.value = false;
       }  
    };
    
    return {
       user,
       loading,
       error,
       login,
    }  
}

export { useLogin };