import { ref, Ref } from "vue";
import { useRouter } from "vue-router";

interface User {
    id: string;
    email: string;
    [key: string]: any;
}

interface LoginResponse {
    requireCodigo?: boolean;
    message?: string;
}

interface VerifyResponse {
    user: User;
    message?: string;
}

interface UseLoginReturn {
    user: Ref<User | null>;
    loading: Ref<boolean>;
    error: Ref<string | null>;
    requiereCodigo: Ref<boolean>;
    mensaje: Ref<string | null>;
    login: (email: string, password: string) => Promise<LoginResponse>;
    verificarCodigo: (email: string, codigo: string) => Promise<VerifyResponse>;
    reiniciar: () => void;
}

const useLogin = (): UseLoginReturn => {
    const user = ref<User | null>(null)
    const loading = ref<boolean>(false)
    const error = ref<string | null>(null)
    const requiereCodigo = ref<boolean>(false)
    const mensaje = ref<string | null>(null)

    const router = useRouter()

    const post = async <T>(path: string, body: object): Promise<T> => {
        const response = await fetch(
            `${import.meta.env.VITE_API_URL}${path}`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body)
            }
        );

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
           throw new Error(data.message || 'Error del servidor');
        }

        return data as T;
    };

    const login = async (email: string, password: string): Promise<LoginResponse> => {
        loading.value = true;
        error.value = null;
        mensaje.value = null;

        try {
            const data = await post<LoginResponse>('/api/login', { email, password });

            requiereCodigo.value = Boolean(data.requireCodigo);
            mensaje.value = data.message ?? null;

            return data;
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Error al inciar sesión';
            throw err;     
        } finally {
            loading.value = false;
        }  
    };

    const verificarCodigo = async (email: string, codigo: string): Promise<VerifyResponse> => {
        loading.value = true;
        error.value = null;
        mensaje.value = null;

        try {
            const data = await post<VerifyResponse>('/api/login/verify', { email, codigo });
            

            user.value = data.user;
            requiereCodigo.value = false;
            await router.push('/dashboard');

            return data;
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Código incorrecto o caducado';
            throw err;
        } finally {
            loading.value = false
        }
    };

    const reiniciar = (): void => {
        requiereCodigo.value = false;
        error.value = null;
        mensaje.value = null;
    };

    return {
        user,
        loading,
        error,
        requiereCodigo,
        mensaje,
        login,
        verificarCodigo,
        reiniciar,
    }

};

export { useLogin };
        
        





    

    
