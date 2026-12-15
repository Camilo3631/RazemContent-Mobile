<template>
  <Layout>
    <div class="flex items-center justify-center min-h-screen px-4">
      <form @submit.prevent="handleSubmit" class="bg-slate-500 p-5 rounded-2xl shadow-2xl max-w-xs w-full border border-slate-600">
        <h1 class="text-xl font-bold text-blue-500 text-center mb-2">
           Login User
        </h1>

        <p class="text-slate-200 text-center mb-5 text-xs">
          Iniciar sesión con tu cuenta
        </p>

        <p v-if="error" class="text-red-500 text-center mb-4">
          {{ error }}
        </p>
        
        <div class="mb-3">
          <label class="block text-slate-300 text-xs font-semibold mb-1">
            Email
          </label>
          <input
           v-model="email"
           type="email"
           placeholder="correo@ejemplo.com"
           autocomplete="email"
           class="w-full px-3 py-2 text-xs bg-slate-600 text-white placeholder-slate-400 rounded-lg border border-slate-500 focus:outline-none focus:border-blue-500"
           />
        </div>

        <PasswordInput
         v-model="password"
         label="Contraseña"
         autocomplete="current-password"
        />

        <div class="text-center mb-4 -mt-1">
          <RouterLink to="/forgot-password" class="text-blue-400 hover:text-blue-300 text-xs font-semibold">
             ¿Olvidaste tu contraseña?
          </RouterLink>
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 rounded-xl transition duration-300 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
         >
          {{ loading ? 'Ingresando...' : 'Entrar' }}
        </button>

        <p class="text-center text-slate-300 text-xs mt-4">
         ¿No tienes cuenta?
         <RouterLink to="/register" class="text-blue-400 hover:text-blue-300 font-semibold">
           Regístrate aquí
         </RouterLink>
        </p>
      </form>
    </div>
  </Layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import Layout from '@/components/Layout.vue';
import PasswordInput from '@/components/PasswordInput.vue';
import { useLogin } from '@/composables/useLogin';

const email = ref<string>('');
const password = ref<string>('');

const router = useRouter();
const { login, loading, error } = useLogin();

const handleSubmit = async (): Promise<void> => {
  if (!email.value || !password.value) {
    return;
  }

  try {
    await login(email.value, password.value);

    await router.push({ path: '/verify-code', query: { email: email.value }});
  } catch (err) {
    console.error(err);
  }
};
</script>