<template>
  <div
    ref="containerRef"
    class="relative flex items-center gap-3 p-4 cursor-pointer border-b border-slate-700 transition"
    :class="isSelected ? 'bg-slate-700' : 'hover:bg-slate-700/50'"
    @click="emit('select', chat)"
  >
    <div
      class="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold shrink-0"
    >
      {{ chat.name.charAt(0) }}
    </div>

    <div class="flex-1 min-w-0">
      <div class="flex justify-between items-center">
        <p class="text-white text-sm font-semibold truncate">
          {{ chat.name }}
        </p>

        <span class="text-slate-400 text-xs shrink-0 ml-2">
          {{ chat.date }} {{ chat.time }}
        </span>
      </div>

      <p class="text-xs truncate text-slate-400">
        {{ chat.lastMessage || 'Sin mensajes aún' }}
      </p>
    </div>

    <button
      class="text-slate-400 hover:text-white p-1 shrink-0"
      @click.stop="showMenu = !showMenu"
    >
      <ion-icon :icon="chevronDown" />
    </button>

    <div
      v-if="showMenu"
      class="absolute right-2 top-14 bg-slate-900 rounded-lg shadow-xl z-20 py-1 w-44 border border-slate-700"
      @click.stop
    >
      <button
        class="w-full text-left px-4 py-2 text-sm text-white hover:bg-slate-800 transition"
        @click="handleClearChat"
      >
        Vaciar chat
      </button>
      <button
        class="w-full text-left px-4 py-2 text-sm text-white hover:bg-slate-800 transition"
        @click="handleDeleteContact"
      >
        Eliminar contacto
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { IonIcon } from '@ionic/vue'
import { chevronDown } from 'ionicons/icons'
import { useContacts } from '@/composables/useContacts'
import { useMessages } from '@/composables/useMessages'
import type { Chat } from '@/stores/ChatStore'

interface Props {
  chat: Chat
  currentUserId: string | null
  isSelected?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isSelected: false
})

const emit = defineEmits<{
  select: [chat: Chat]
  delete: [chatId: string]
  clear: [chatId: string]
}>()

const showMenu = ref<boolean>(false)
const containerRef = ref<HTMLElement | null>(null)

const { removeContact } = useContacts()
const { clearMessages } = useMessages()

const handleClearChat = async (): Promise<void> => {
  showMenu.value = false
  if (!props.currentUserId) return

  try {
    await clearMessages(props.currentUserId, props.chat.id)
    emit('clear', props.chat.id)
  } catch (error) {
    console.error('Error al vaciar chat:', error)
  }
}

const handleDeleteContact = async (): Promise<void> => {
  showMenu.value = false
  if (!props.currentUserId) return

  try {
    await removeContact(props.currentUserId, props.chat.id)
    emit('delete', props.chat.id)
  } catch (error) {
    console.error('Error al eliminar contacto:', error)
  }
}

const handleClickOutside = (event: MouseEvent): void => {
  const target = event.target as Node
  if (showMenu.value && !containerRef.value?.contains(target)) {
    showMenu.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>