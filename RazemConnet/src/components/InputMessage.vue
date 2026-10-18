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

    <ion-button
      shape="round"
      color="danger"
      class="m-0"
      @click="emit('send')"
    >
      <ion-icon slot="icon-only" :icon="send" />
    </ion-button>
  </div>
</template>

<script setup lang="ts">
import { IonInput, IonButton, IonIcon } from '@ionic/vue'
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