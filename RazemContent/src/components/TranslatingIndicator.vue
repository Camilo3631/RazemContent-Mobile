<template>
  <div
   class="inline-flex items-center gap-2 rounded-full bg-[var(--ion-color-light)] px-3.5 py-1.5 text-[13px] font-medium"
   role="status"
   aria-live="polite"
   >
   <span class="animate-pulse text-[var(--ion-color-medium)] motion-reduce:animate-none">
    {{ label }}
   </span>

   <span class="flex gap-[3px]" aria-hidden="true">
    <i class="h-1 w-1 animate-bounce rounded-full bg-[var(--ion-color-primary)]
    motion-reduce:animate-none"></i>
    <i class="h-1 w-1 animate-bounce rounded-full bg-[var(--ion-color-primary)]
     [animation-delay:150ms] motion-reduce:animate-none"></i>
     <i class="h-1 w-1 animate-bounce rounded-full bg-[var(--ion-color-primary)]
     [animation-delay:300ms] motion-reduce:animate-none"></i>
   </span>
 </div>
</template>


<script setup lang="ts">
withDefaults(defineProps<{label?: string}>(), {
   label: 'Traduciendo'
})
</script>