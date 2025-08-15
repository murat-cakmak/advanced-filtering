import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { User } from '../types/user'

export const useUserStore = defineStore('user', () => {
  const users = ref<User[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const favoriteUsers = ref<User[]>([])
  const selectedCountry = ref('')
  const selectedGender = ref('')
  const favorites = ref(new Set<string>())
  const page = ref(1)
  const hasMore = ref(true)
  const ITEMS_PER_PAGE = 20

  const fetchUsers = async (isLoadMore: boolean = false) => {
    if (loading.value || (!isLoadMore && !hasMore.value)) return

    try {
      loading.value = true
      error.value = null
      const response = await fetch(`https://randomuser.me/api/?results=${ITEMS_PER_PAGE}&page=${page.value}`)
      const data = await response.json()
      
      const newUsers = data.results.map((user: any) => ({
        id: user.login.uuid,
        gender: user.gender,
        name: user.name,
        email: user.email,
        phone: user.phone,
        picture: user.picture,
        age: user.dob.age,
        location: user.location
      }))

      if (isLoadMore) {
        users.value = [...users.value, ...newUsers]
      } else {
        users.value = newUsers
      }

      hasMore.value = newUsers.length === ITEMS_PER_PAGE
      page.value++
    } catch (err) {
      error.value = 'Failed to load users'
      console.error('Error fetching users:', err)
    } finally {
      loading.value = false
    }
  }

  const resetPagination = () => {
    page.value = 1
    hasMore.value = true
  }

  const getUserById = (id: string) => {
    return users.value.find(user => user.id === id)
  }

  const isFavorite = (userId: string) => {
    return favorites.value.has(userId)
  }

  const toggleFavorite = (user: User) => {
    if (favorites.value.has(user.id)) {
      favorites.value.delete(user.id)
    } else {
      favorites.value.add(user.id)
    }
  }

  const clearFavorites = () => {
    favorites.value.clear()
  }

  return {
    users,
    loading,
    error,
    favoriteUsers,
    selectedCountry,
    selectedGender,
    favorites,
    hasMore,
    fetchUsers,
    resetPagination,
    getUserById,
    isFavorite,
    toggleFavorite,
    clearFavorites
  }
}) 