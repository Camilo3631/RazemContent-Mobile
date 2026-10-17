<template>
 <div :class="['flex', isOwn ? 'justify-end' : 'justify-start']">
    <div
      :class="[
        'text-white text-sm px-4 py-2 rounded-2xl max-w-xs',
        isOwn ? 'bg-blue-600' : 'bg-slate-700'
      ]"
    >
     <div class="flex items-end gap-2">
       <p>{{ message.content }}</p>

       <IonIcon
         v-if="isOwn"
         :icon="checkmarkOutline"
         size="small"
         :class="message.read === true ? 'text-[#DC143C]' : 'text-blue-200'"
         />
     </div>
  </div>
 </div>
</template>

<script setup lang="ts">
import { IonIcon } from '@ionic/vue';
import {  checkmarkOutline } from 'ionicons/icons'

interface ChatMessage {
  content: string;
  read?: boolean;
}

withDefaults(
   defineProps<{
     message: ChatMessage;
     isOwn?: boolean
}>(),
{
  isOwn: false
}
);
</script>