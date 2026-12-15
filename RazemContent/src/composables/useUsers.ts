import { ref, Ref } from 'vue';

export interface User {
  id: string;
  username: string;
  email: string;
  _id?: string;
  [key: string]: any;
}

interface UseUsersReturn {
   users: Ref<User[]>;
   loading: Ref<boolean>;
   error: Ref<string | null>;
   searchUsers: (searchTerm?: string) => Promise<User[]>; 
}

const useUsers = (): UseUsersReturn => {
   const users = ref<User[]>([]);
   const loading = ref<boolean>(false);
   const error = ref<string | null>(null);

   const searchUsers  = async (searchTerm: string = ''): Promise<User[]> => {
     loading.value = true;
     error.value = null;

     try {
       const url = searchTerm
        ? `${import.meta.env.VITE_API_URL}/api/users?search=${searchTerm}`
        : `${import.meta.env.VITE_API_URL}/api/users`;

        const response = await fetch(url, {
          credentials: 'include',
        });

        const data: User[] = await response.json();

        if (!response.ok) {
          throw new Error('Error al buscar usuarios')
        }

        users.value = data;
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
       users,
       loading,
       error,
       searchUsers,
    };
}

export { useUsers };