<template>
  <div class="p-4 border-t border-slate-700 bg-slate-800 flex items-center gap-2">
    <ion-input
      :value="modelValue"
      type="text"
      placeholder="Escribe un mensaje..."
      class="flex-1 px-4 bg-slate-700 text-sm rounded-full border border-slate-600 focus-within:border-blue-500 [--color:white] [--placeholder-color:var(--color-slate-400)] [--placeholder-opacity:1] [--padding-start:0] [--padding-end:0] min-h-10"
      @ionInput="onInput"
      @keyup.enter="emit('send')"
    />

    <button
      type="button"
      class="bg-red-600 hover:bg-red-700 text-white rounded-full p-2 flex items-center justify-center transition"
      aria-label="Enviar mensaje"
     @click="emit('send')"
     >
    <ion-icon :icon="send" class="text-xl" />
   </button>

   
  </div>
</template>

<script setup lang="ts">
import { IonInput, IonIcon } from '@ionic/vue'
import { send } from 'ionicons/icons'

withDefaults(
  defineProps<{
    modelValue?: string
  }>(),
  {
    modelValue: ''
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  send: []
}>()

function onInput(event: CustomEvent) {
  emit('update:modelValue', (event.detail.value ?? '') as string)
}
</script>