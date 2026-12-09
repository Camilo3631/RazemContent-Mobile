<template>
  <Layout>
    <div class="flex items-center justify-center min-h-screen px-4">
      <form @submit.prevent="enviarCodigo()" class="bg-slate-500 p-5 rounded-2xl shadow-2xl max-w-xs w-full border border-slate-600">
        <h1 class="text-xl font-bold text-blue-500 text-center mb-2">
          Verifica tu identidad
        </h1>

        <p class="text-slate-200 text-center mb-5 text-xs break-words">
         Hemos enviado un código de 6 dígitos a
         <span class="font-semibold text-white">{{ email }}</span>.
          Caduca en 6 minutos.
        </p>

        <p v-if="error" class="text-red-500 text-center mb-4 text-xs" role="alert">
          {{ error }}
        </p>

        <div class="mb-4">
          <VerifyCode
           ref="verifyCodeRef"
           v-model="codigo"
           :error="!!error"
           :disabled="loading"
           @complete="enviarCodigo"
           />
        </div>

        <button
         type="submit"
         :disabled="loading || codigo.length !== 6"
         class="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 rounded-xl transition duration-300 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
         >
          {{ loading ? 'Verificando...' : 'Verificar' }}
        </button>

        <p class="text-center text-slate-300 text-xs mt-4">
         ¿No te ha llegado? Revisa la carpeta de spam o
         <RouterLink to="/login" class="text-blue-400 hover:text-blue-300 font-semibold">
          vuelve a iniciar sesión
         </RouterLink>
          cuando caduque.
        </p>
      </form>
    </div>
  </Layout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router';
import Layout from '@/components/Layout.vue';
import VerifyCode from '@/components/VerifyCode.vue';
import { useLogin } from '@/composables/useLogin';

const route = useRoute();
const router = useRouter()

const { verificarCodigo, loading, error } = useLogin();

const codigo = ref<string>('');
const verifyCodeRef = ref<InstanceType<typeof VerifyCode> | null>(null);

const email = computed<string>(() => String(route.query.email ?? ''));

onMounted(() => {
   if (!email.value) {
    router.replace('/login');
   }
});

const enviarCodigo = async (valor: string = codigo.value): Promise<void> => {
  if (valor.length !== 6 || loading.value) {
    return;
  }

  try {

    await verificarCodigo(email.value, valor);
} catch (err) {
  console.error(err);
  verifyCodeRef.value?.limpiar();
 }
};
</script>