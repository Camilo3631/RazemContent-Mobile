import { defineStore } from "pinia";
import { ref, Ref } from 'vue';

export interface Chat {
  id: string;
  name: string;
  lastMessage: string;
  date: string;
  time: string;
  read: boolean;
  unread?: number;
}
interface Contact {
  contactId: string;
  [key: string]: any;
}

interface User { 
  _id: string;
  username: string;
  [key: string]: any;
}

interface Message {
  _id: string;
  content: string;  
  createdAt: string;
  [key: string]: any;
}

interface UseChatStoreReturn {
   chats: Ref<Chat[]>;
   loading: Ref<boolean>;
   loadContactsAsChats: (userId: string) => Promise<void>;
   updateLastMessage: (chatId: string, message: string) => void;
   markAsRead: (chatId: string) => void;
}

const useChatStore = defineStore('chat', ():  UseChatStoreReturn => {
  const chats = ref<Chat[]>([]);
  const loading = ref<boolean>(false);

  const loadContactsAsChats = async (userId: string): Promise<void> => {
    loading.value = true;

    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      
      const response = await fetch(
        `${apiUrl}/api/contacts/${userId}`,
        {
            credentials: 'include',
        }
      );

      if (!response.ok) {
        throw new Error('No se pudieron cargar usuarios');
      }

      const contactsData: Contact[] = await response.json();

      const userResponse = await fetch(
        `${apiUrl}/api/users`,
        {
          credentials: 'include'
        }
      );

      if (!userResponse.ok) {
        throw new Error('No se pudieron cargar los usuarios');
      }

      const allUsers: User[] = await userResponse.json();

      chats.value = await Promise.all(
        contactsData.map(async (contact: Contact): Promise<Chat> => {
         const contactUser = allUsers.find(
          (user) => user._id === contact.contactId
         );

         let lastMessage = '';
         let date = '';
         let time = '';

         try {
           const messagesResponse = await fetch(
            `${apiUrl}/api/messages/${userId}/${contact.contactId}`,
            {
              credentials: 'include'
            }
           );

           if (messagesResponse.ok) {
             const message: Message[] = await messagesResponse.json();

             if (message.length > 0) {
               const last = message.reduce(
                (latest: Message | null, message: Message) => {
                  if (!latest) return message;

                  return new Date(message.createdAt) >
                   new Date(latest.createdAt)
                   ? message
                   : latest;

                  },
                  null
                 );

                 lastMessage = last?.content || '';

                 if (last?.createdAt) {
                  const messagesData = new Date(last.createdAt);

                  date = messagesData.toLocaleDateString('es-Es', {
                    day: '2-digit',
                    month: '2-digit'
                 });

                 time = messagesData.toLocaleTimeString('es-Es', {
                   hour: '2-digit',
                   minute: '2-digit',
                   hour12: false,
                 });
               }
             }
           }
         } catch (error) {
           console.error('Error al obtener último mensaje:', error);
         }

         return {
          id: contact.contactId,
          name: contactUser?.username || 'usuario desconocido',
          lastMessage,
          date,
          time,
          read: true,
         };
        })
       );
      } catch (error) {
        console.log('Error al cargar chats:', error);
         chats.value = [];
       } finally {
        loading.value = false;
       }
      };
        
      const updateLastMessage = (chatId: string, message: string): void => {
        const chat = chats.value.find((c) => c.id === chatId);

        if (!chat) return;

        chat.lastMessage = message;

        const now = new Date();

        chat.date = now.toLocaleDateString('es-ES', {
          day: '2-digit',
          month: '2-digit'
        });

        chat.time = now.toLocaleTimeString('es-ES', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        });
      };

      const markAsRead = (chatId: string): void => {
        const chat = chats.value.find((c) => c.id === chatId);

      if (chat) {
        chat.read = true;
       }
    };

    return {
     chats,
     loading,
     loadContactsAsChats,
     updateLastMessage,
     markAsRead,
    };
 });

 export { useChatStore };



    































 