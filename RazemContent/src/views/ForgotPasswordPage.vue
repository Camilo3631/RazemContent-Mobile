<template>
 <main class="flex min-h-screen items-centrar justify-center bg-slate-800 p-4">
   <form action="" class="w-full max-w-md rounded-3xl border border-slate-600 bg-slate-500 p-10" @submit.prevent="enviar"
   >
    <h1 class="text-center text-2xl font-bold text-blue-500">
      ¿Olvidaste tu contraseña?
    </h1>

    <p class="mt-4 text-center text-slate-400">
      Te enviaremos un enlace para restablecerla 
    </p>

    <label for="email" class="mt-8 block font-bold text-slate-200">Email</label>
    <input
      id="email"
      v-model="email"
      type="email"
      placeholder="correo@ejemplo.com"
      required
      class="mt-2 w-full rounded-xl bg-slate-600 px-5 py-4 text-white placeholder-salte-400 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
       type="submit"
       :disabled="loading"
       class="mt-8 w-full rounded-2xl bg-blue-600 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-blue-700 disabled:cursor-wait disabled:opacity-60"
       >
       {{ loading ? 'Enviando...' : 'Eviando enlace' }}
      </button>

      <p v-if="mensaje" class="mt-4 text-center text-green-200">{{ mensaje }}</p>
      <p v-if="error" class="mt-4 text-center text-red-200">{{ error }}</p>

      <p class="mt-8 text-center">
       <router-link to="/" class="font-bold text-blue-300 hover:underline">
         Volver al inicio de sesión
       </router-link>
      </p>
   </form>
 </main>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const email = ref('');
const loading = ref(false);
const mensaje = ref('');
const error = ref('');

const enviar = async () => {
  loading.value = true;
  mensaje.value = '';
  error.value = '';

  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/forgot-password`, {
      method: 'POST',
      headers: { 'Content-type': 'application/json' },
      body: JSON.stringify({ email: email.value })
    });

    if (!response.ok) throw new Error();

    mensaje.value = 'Si el correo está registrado, te llegará un enlace'
 } catch {
   error.value = 'No se pudo enviar. Inténtalo de nuevo.';
 } finally {
   loading.value = false;
 }
};
</script>