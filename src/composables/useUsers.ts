import { ref } from 'vue'
import type { User } from '../types/user'

export function useUsers() {
  const users = ref<User[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchUsers = async (count: number = 10) => {
    try {
      loading.value = true
      error.value = null
      const response = await fetch(`https://randomuser.me/api/?results=${count}`)
      const data = await response.json()
      users.value = data.results
    } catch (err) {
      error.value = 'Failed to load users'
      console.error('Error fetching users:', err)
    } finally {
      loading.value = false
    }
  }

  return {
    users,
    loading,
    error,
    fetchUsers
  }
} 