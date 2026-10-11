import { ref, computed, Ref, ComputedRef} from 'vue';
 
interface Contact {
  contactId: string;
  username: string;
  [key: string]: any;
}

interface ContactResponse {
  message?: string;
  data?: Contact[] | Contact;
}

interface UseContactsReturn {
  contacts: Ref<Contact[]>;
  filteredContacts: ComputedRef<Contact[]>;
  searchQuery: Ref<string>;
  loading: Ref<boolean>;
  error: Ref<string | null>;
  addContact: (userId: string, contactId: string) => Promise<ContactResponse>;
  fetchContacts: (userId: string) => Promise<Contact[]>;
  removeContact: (userId: string, contactId: string) => Promise<ContactResponse>;  
}

const useContacts = (): UseContactsReturn => {
  const contacts = ref<Contact[]>([]);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);
  const searchQuery = ref<string>('');

  const filteredContacts = computed<Contact[]>(() => {
    if (!searchQuery.value) return contacts.value;

  return contacts.value.filter((contact) => {
    return contact.username?.toLowerCase().includes(searchQuery.value.toLowerCase())
      });
   });


  const addContact = async (
    userId: string,
    contactId: string,
  ): Promise<ContactResponse> => {
    loading.value = true;
    error.value = null;

    try {
       const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/contacts`,
        {
            method: 'POST',
            credentials: 'include',
            headers: {
               'Content-Type': 'application/json',
            },
             body: JSON.stringify({
            userId,
            contactId,
           }),
          }
        );

        const data: ContactResponse = await response.json();

         if (!response.ok) {
           throw new Error(data.message || 'Error al cargar contacto');
         }

         return data;
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
          error.value = errorMessage;
          throw err;
        } finally {
          loading.value = false;
        }    
      };

      const fetchContacts = async (userId: string): Promise<Contact[]> => {
         loading.value = true;
         error.value = null;


      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/contacts/${userId}`,
          {
            credentials: 'include',
          }
        );

        const data: Contact[] = await response.json();

        if (!response.ok) {
          throw new Error('Error al obtener contactos');
        }

        contacts.value = data;

        return data;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Error desconocido'; 
        error.value = errorMessage;
        throw err;
      } finally {
        loading.value = false;
      }
    };

    const removeContact = async (
      userId: string,
      contactId: string
    ): Promise<ContactResponse> => {
       loading.value = true;
       error.value = null;

       try {
        const response = await fetch(
         `${import.meta.env.VITE_API_URL}/api/contacts/${userId}/${contactId}`,
        {
           method: 'DELETE',
           credentials: 'include',
         }
       );

       const data: ContactResponse = await response.json();



      if (!response.ok) {
      throw new Error(data.message || 'Error al eliminar contacto');
      }

      contacts.value = contacts.value.filter(
        (contact) => String(contact.contactId) !== String(contactId)
      );

      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
      error.value = errorMessage;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    contacts,
    filteredContacts,
    searchQuery,
    loading,
    error,
    addContact,
    fetchContacts,
    removeContact,
  };
};

export { useContacts }
       
       

       
         
 
 
  
