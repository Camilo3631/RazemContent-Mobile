<template>
  <Layout>
    <div class="flex items-center justify-center min-h-screen px-4">
      <form
        @submit.prevent="handleSubmit"
        class="bg-slate-500 p-5 rounded-2xl shadow-2xl max-w-xs w-full border border-slate-600"
        >
        <h1 class="text-xl font-bold text-blue-500 text-center mb-2">
         Nueva contraseña
        </h1>

        <p class="text-slate-200 text-center mb-5 text-xs">
          Mínimo {{ MIN_LONGITUD }} caracteres
        </p>

        <p v-if="errorLocal || error" class="text-red-200 text-center mb-4 text-xs">
          {{ errorLocal || error }}
        </p>

        <PasswordInput
          v-model="password"
          label="Nueva contraseña"
          placeholder="Nueva contraseña"
          autocomplete="new-password"
          :disabled="loading"
        />

        <PasswordInput
         v-model="confirmPassword"
         label="Repetir contraseña"
         placeholder="Repite la contraseña"
         autocomplete="new-password"
         :disabled="loading"
        />

        <button
         type="submit"
         :disabled="loading"
         class="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 rounded-xl transition duration-300 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
        >
         {{ loading ? 'Guardando...' : 'Cambiar contraseña' }}
       </button>

       <RouterLink to="/forgot-password" class="block text-center mt-4 text-xs text-blue-300 hover:underline">
         Pedir un enlace nuevo
       </RouterLink>    
    </form>
    </div>
  </Layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import Layout from '@/components/Layout.vue';
import PasswordInput from '@/components/PasswordInput.vue';
import { usePassword } from '@/composables/usePassword';

const MIN_LONGITUD = 8;

const route = useRoute();
const password = ref('');
const confirmPassword = ref('');
const errorLocal = ref('');

const { cambiarPassword, loading, error } = usePassword();

const handleSubmit = async () => {
  errorLocal.value = '';

  if (password.value.length < MIN_LONGITUD) {
    errorLocal.value = `La contraseña debe tener al menos ${MIN_LONGITUD} caracteres`;
    return;
  }

  if (password.value !== confirmPassword.value) {
    errorLocal.value = 'Las contraseñas no coinciden';
    return;
  }

  try {
     await cambiarPassword(String(route.query.token ?? ''), password.value, confirmPassword.value);
  } catch (err) {
    console.error(err);
  }
};
</script>