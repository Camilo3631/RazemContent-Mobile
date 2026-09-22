<template>
  <ion-app>
     <SplashScreen v-if="loading" />
     <RouterView v-else />
  </ion-app>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import SplashScreen from '@/Components/SplashScreen.vue';
import { RouterView } from 'vue-router';
import { IonApp} from '@ionic/vue';

const loading = ref(true);

onMounted(() => {
  setTimeout(() => {
    loading.value = false;
  }, 2500);
});
</script>
