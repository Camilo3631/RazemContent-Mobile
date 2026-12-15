<template>
  <div class="flex gap-2 justify-center">
    <input
      v-for="(digit, index) in 6"
      :key="index"
      :ref="(el) => setRef(el, index)"
      v-model="digits[index]"
      type="text"
      inputmode="numeric"
      maxlength="1"
      :disabled="disabled"
      :class="[
        'w-10 h-12 text-center text-lg font-bold rounded-lg border-2',
        'bg-slate-700 text-white',
        error ? 'border-red-500' : 'border-slate-600 focus:border-blue-500',
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      ]"
      @input="handleInput(index, $event)"
      @keydown="handleKeydown(index, $event)"
      @paste="handlePaste"
      />
  </div>
</template>


<script setup lang="ts">
import { ref, watch } from 'vue';

interface Props {
   modelValue: string;
   error?: boolean;
   disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  error: false,
  disabled: false
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  'complete': [value: string];
}>();

const digits = ref<string[]>(['', '', '', '', '', '']);
const inputRefs = ref<(HTMLInputElement | null)[]>([]);

const setRef = (el: any, index: number) => {
  inputRefs.value[index] = el;
}

const handleInput = (index: number, event: Event) => {
  const target = event.target as HTMLInputElement;
  const value = target.value;

  if (!/^\d*$/.test(value)) {
    digits.value[index] = '';
    return;
  }

  digits.value[index] = value.slice(-1);

  if (value && index < 5) {
    inputRefs.value[index + 1]?.focus();
  }

  updateModelValue();
};

const handleKeydown = (index: number, event: KeyboardEvent) => {
  
  if (event.key === 'Backspace' && !digits.value[index] && index > 0) { 
   inputRefs.value[index -1]?.focus();
  }
}

const handlePaste = (event: ClipboardEvent) => {
  event.preventDefault();
  const pastedData = event.clipboardData?.getData('text') || '';

  const numbers = pastedData.replace(/\D/g, '').slice(0, 6);

  for(let i = 0; i < numbers.length; i++) {
    digits.value[i] = numbers[i];
  }

  const nextIndex = Math.min(numbers.length, 5);
  inputRefs.value[nextIndex]?.focus();

  updateModelValue();  
};

const updateModelValue = () => {
  const value = digits.value.join('');
  emit('update:modelValue', value)

  if (value.length === 6) {
    emit('complete', value)
  }
};

const limpiar = () => {
  digits.value = ['', '', '', '', '', ''];
  inputRefs.value[0]?.focus();
  emit('update:modelValue', '');
};

const enfocar = (index: number) => {
  inputRefs.value[index]?.focus();
};

watch(() => props.modelValue, (newValue) => {
  if (newValue !== digits.value.join('')) {
    for (let i = 0; i < 6; i++) {
       digits.value[i] = newValue[i] || '';
    }
  }
});

defineExpose({
  limpiar,
  enfocar
});
</script>