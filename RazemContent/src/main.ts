import { createApp } from 'vue'
import { createPinia } from 'pinia';
import App from './App.vue'
import router from './router/index.js';

import './assets/main.css';
import { IonicVue } from '@ionic/vue';


const app = createApp(App)
  .use(IonicVue)
  .use(createPinia())
  .use(router);

app.mount('#app');
