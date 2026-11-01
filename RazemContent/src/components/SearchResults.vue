<template>
  <div class="p-3 border-b border-slate-700">
    <ion-input
      :value="modelValue"
      type="text"
      placeholder="Buscar un chat..."
      class="w-full px-3 bg-slate-700 text-sm rounded-lg border border-slate-600 focus-within:border-blue-500 [--color:white] [--placeholder-color:var(--color-slate-400)] [--placeholder-opacity:1] [--padding-start:0] [--padding-end:0] min-h-10"
      @ionInput="onInput"
    />
  </div>
</template>

<script setup lang="ts">
import { IonInput } from '@ionic/vue'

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
}>()

function onInput(event: CustomEvent) {
  emit('update:modelValue', (event.detail.value ?? '') as string)
}
</script>