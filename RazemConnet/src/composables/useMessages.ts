import { ref } from 'vue';

export interface Message {
    id: string | number;
    senderId: string | number;
    receiverId: string | number;
    content: string;
    read: boolean;
    createdAt?: string;
    _id?: string;
}

type UserId = string | number;

const useMessages = () => {
  const messages = ref<Message[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null)

  const getErrorMessage = (err: unknown): string => 
    err instanceof Error ? err.message : 'Error desconocido';


  const loadMessages = async (userId1: UserId, userId2: UserId): Promise<Message[]> => {
    loading.value = true;
    error.value = null;

    try {
      const response = await fetch(
       `${import.meta.env.VITE_API_URL}/api/messages/${userId1}/${userId2}`,
       {
        credentials: 'include'
       }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al cargar mensajes');
      }

      messages.value = data;

      return data;  
    } catch (err) {
      error.value = getErrorMessage(err);
      messages.value = [];

      console.error('Error al cargar los mensajes', err);

      throw err;   
    } finally {
      loading.value = false
    }  
  }

  const sendMessage = async (
    senderId: UserId,
    receiverId: UserId,
    content: string
  ): Promise<Message> => {
   try {
     const response = await fetch(`${import.meta.env.VITE_API_URL}/api/messages`, {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json'
       },
        credentials: 'include',
        body: JSON.stringify({
          senderId,
          receiverId,
          content,
            read: false
         }),
        })

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Error al enviar el mensaje')
        }

        messages.value.push(data.data);

        return data.data;
      } catch (err) {
        error.value = getErrorMessage(err);

        console.error('Error al enviar mensaje:', err);

        throw err;
      }
    };

    const clearMessages = async (userId1: UserId, userId2: UserId) => {
      loading.value = true;
      error.value = null;

      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/messages/${userId1}/${userId2}`,
          {
            method: 'DELETE',
            credentials: 'include'
          }
        );

        const data = await response.json();

        if (!response.ok) {
           throw new Error(data.error ||  'Error al vaciar el chat')
        }

        messages.value = [];

        return data;
      } catch (err) {
        error.value = getErrorMessage(err);

        console.error('Error al vaciar chat', err); 
        
        throw err;
      } finally {
        loading.value = false;
      }
    };

   return {
    messages,
    loading,
    error,
    loadMessages,
    sendMessage,
    clearMessages,
   };
};

export { useMessages };


