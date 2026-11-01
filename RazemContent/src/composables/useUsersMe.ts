import { ref, type Ref } from "vue";

export interface user {
  name: string;
  id: string | null;
  email: string | null;
}

const currentUser: Ref<user | null> = ref({
  name: 'Cargando...',
  id: null,
  email: null
})

const loading = ref<boolean>(true)
const error = ref<string | null>(null)  

const useUsersMe = () => {
  const fetchCurrentUser = async (forceRefresh: boolean = false) => {
    if (
      loading.value ||
      (!forceRefresh && currentUser.value?.id)
    ) {
      return currentUser.value
    }

    loading.value = true
    error.value = null

    try {
      const url = `${import.meta.env.VITE_API_URL}/users/me`
      
      const response = await fetch(url, {
        method: 'GET',
        credentials: 'include'
      })
      
      const data = await response.json()

      if(!response.ok) {
        throw new Error(
          data.message || 'Error fetching user data'
        )
      }

      currentUser.value = {
        name: data.name,
        id: data.id,
        email: data.email
      }

      return data   
    } catch (err: any) {
      error.value = err.message
      
      currentUser.value = {
        name: 'Invitado',
        id: null,
        email: null
      }
      
      throw err   
    } finally {
      loading.value = false    
    }
  }

  const clearUser = () => {
    currentUser.value = {
      name: 'Invitado',
      id: null,
      email: null
    }
    
    error.value = null
  }

  return {
    currentUser,
    loading,
    error,
    fetchCurrentUser,
    clearUser
  }
}

export { useUsersMe }

