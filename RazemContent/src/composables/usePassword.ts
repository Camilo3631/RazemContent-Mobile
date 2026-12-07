import { ref, Ref } from 'vue'
import { useRouter } from 'vue-router'

interface User {
    id: string;
    email: string;
    [key: string]: any;
}

interface ForgotPasswordResponse {
    message?: string;
}

interface VerifyLinkResponse {
    valid: boolean;
}


interface ResetPasswordResponse {
    user: User;
    message?: string;
}

interface UsePasswordReturn {
    user: Ref<User | null>;
    loading: Ref<boolean>;
    error: Ref<string | null>;
    mensaje: Ref<string | null>;
    enlaceValido: Ref<boolean | null>;
    solicitarEnlace: (email: string) => Promise<ForgotPasswordResponse>;
    verificarEnlace: (token: string | null | undefined) =>
    Promise<boolean>;
    cambiarPassword: (token: string, password: string, confirmPassword:
    string) => Promise<ResetPasswordResponse>;
}

const usePassword = (): UsePasswordReturn => {
    const user = ref<User | null>(null)
    const loading = ref<boolean>(false)
    const error = ref<string | null>(null)
    const mensaje = ref<string | null>(null)
    const enlaceValido = ref<boolean | null>(null)

    const router = useRouter()

    const request = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
        const response = await fetch(
            `${import.meta.env.VITE_API_URL}${path}`, {
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                ...options
            }
        );

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(data.message || 'Error del servidor');
        }

        return data as T;

    };

    const solicitarEnlace = async (email: string): Promise<ForgotPasswordResponse>=> {
        loading.value = true;
        error.value = null;
        mensaje.value = null;

        try {
           const data = await request<ForgotPasswordResponse>('/api/forgot-password', {
                method: 'POST',
                body: JSON.stringify({ email })
            });

            mensaje.value = data.message ?? null;
            
            return data;
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'No se pudo enviar el enlace';
            throw err;
        } finally {
            loading.value = false;
        }     
    };

    const verificarEnlace = async (token: string | null | undefined): Promise<boolean> => {
        loading.value = true;
        error.value = null;

        try {
            if (!token) {
                enlaceValido.value = false;
                return false;
            }

            const data = await request<VerifyLinkResponse>(
                `/api/reset-password/verify?token=${encodeURIComponent(token)}`,
                { method: 'GET' }
            );

            enlaceValido.value = Boolean(data.valid);

            return enlaceValido.value;
        } catch {
            enlaceValido.value = false;
            return false;
        } finally {
            loading.value = false;
        }
    };

    const cambiarPassword = async (
        token: string,
        password: string,
        confirmPassword: string,
    ): Promise<ResetPasswordResponse> => {
        loading.value = true;
        error.value = null;
        mensaje.value = null;

       try {
          const data = await request<ResetPasswordResponse>('/api/reset-password', {
               method: 'POST',
               body: JSON.stringify({ token, password, confirmPassword })
           });

           user.value = data.user;
           mensaje.value = data.message ?? null;
           await router.push('/dashboard');

           return data;
        } catch (err) {
             error.value = err instanceof Error ? err.message : 'No se pudo cambiar la contraseña';
             throw err;    
        } finally {
            loading.value = false;
        }
     };

     return {
        user,
        loading,
        error,
        mensaje,
        enlaceValido,
        solicitarEnlace,
        verificarEnlace,
        cambiarPassword,
     }
}

export { usePassword };

