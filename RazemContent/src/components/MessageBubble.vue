<template>
  <div :class="['flex', isOwn ? 'justify-end' : 'justify-start']">
    <div
     :class="[
      'text-white text-sm px-4 py-2 rounded-2xl max-w-xs',
       isOwn ? 'bg-blue-600' : 'bg-slate-700'
      ]"
     >
       <div class="flex items-center gap-2 flex-wrap">
         <p>{{ message.content}}</p>

         <IonIcon
          v-if="isOwn"
          :icon="checkmarkOutline"
          size="small"
          :class="message.read === true ? 'text-[#DC143C]' : 'text-blue-200'"
         />

        <Transition
          enter-active-class="transition-all duration-300 ease-out"
          enter-from-class="opacity-0 translate-x-2"
          enter-to-class="opacity-100 translate-x-0"
         >
          <span v-if="translated" class="text-emerald-300">
            {{ translated }}
           </span>
         </Transition>
       </div>

       <p v-if="hasError" class="mt-2 text-xs text-red-200">
         No se pudo traducir. Inténtalo de nuevo.
       </p>

       <button
         v-if="!isOwn && !translated && !isTranslating"
         class="mt-1 text-xs text-cyan-300 underline"
         @click="translate"
         >
         Traducir
       </button>
     </div>
  </div>
</template>

<script setup lang="ts">
import { IonIcon  } from '@ionic/vue';
import { checkmarkOutline } from 'ionicons/icons';
import { useMessageTranslation } from '@/composables/useTranslations';


interface ChatMessage {
   _id?: string,
   content: string,
   read?: boolean
}

const props = withDefaults(
  defineProps<{
     message: ChatMessage;
    isOwn?: boolean;
    sourceLang?: string;
    targetLang?: string;
  }>(),
  {
    isOwn: false,
    sourceLang: 'en',
    targetLang: 'es'  
  } 
);

const { translated, isTranslating, hasError, translate } = useMessageTranslation({
  messageId: () => props.message._id,
  text: () => props.message.content,
  sourceLang: () => props.sourceLang,
  targetLang: () => props.targetLang,
  enabled: () => !props.isOwn
});

</script>

