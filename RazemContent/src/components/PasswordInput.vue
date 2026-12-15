<template>
  <div class="mb-3">
    <label v-if="label" class="block text-slate-300 text-xs font-semibold mb-1">
      {{ label }}
    </label>
    <div class="relative">
      <input
        :value="modelValue"
        :type="showPassword ? 'text' : 'password'"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :disabled="disabled"
        class="w-full px-3 py-2 text-xs bg-slate-600 text-white placeholder-slate-400 rounded-lg border border-slate-500 focus:outline-none focus:border-blue-500 pr-9 disabled:opacity-60"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
      <button
        type="button"
        @click="showPassword = !showPassword"
        class="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
        :aria-label="showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'"
      >
        <OhVueIcon :name="showPassword ? 'fa-eye-slash' : 'fa-eye'" scale="1" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { OhVueIcon, addIcons } from 'oh-vue-icons';
import { FaEye, FaEyeSlash } from 'oh-vue-icons/icons';

addIcons(FaEye, FaEyeSlash);

withDefaults(defineProps<{
  modelValue: string;
  label?: string;
  placeholder?: string;
  autocomplete?: string;
  disabled?: boolean;
}>(), {
  label: '',
  placeholder: 'Tu contraseña',
  autocomplete: 'current-password',
  disabled: false,
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
}>();

const showPassword = ref<boolean>(false);
</script>