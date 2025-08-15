<script setup lang="ts">
import { onMounted, ref, computed, onUnmounted } from 'vue'
import { useUserStore } from '../stores/userStore'
import UserCard from '../components/UserCard.vue'

const userStore = useUserStore()

const selectedCountry = ref('')
const selectedGender = ref('')

const countries = computed(() => {
  const uniqueCountries = new Set(userStore.users.map(user => user.location.country))
  return Array.from(uniqueCountries).sort()
})

const genders = computed(() => {
  const uniqueGenders = new Set(userStore.users.map(user => user.gender))
  return Array.from(uniqueGenders).sort()
})

const filteredUsers = computed(() => {
  return userStore.users.filter(user => {
    const countryMatch = !selectedCountry.value || user.location.country === selectedCountry.value
    const genderMatch = !selectedGender.value || user.gender === selectedGender.value
    return countryMatch && genderMatch
  })
})

const resetFilters = () => {
  selectedCountry.value = ''
  selectedGender.value = ''
}

const handleRefresh = async () => {
  userStore.clearFavorites()
  userStore.resetPagination()
  await userStore.fetchUsers()
}

const observerTarget = ref<HTMLElement | null>(null)

const handleIntersection = async (entries: IntersectionObserverEntry[]) => {
  const target = entries[0]
  if (target.isIntersecting && !userStore.loading && userStore.hasMore) {
    await userStore.fetchUsers(true)
  }
}

onMounted(async () => {
  if (userStore.users.length === 0) {
    await userStore.fetchUsers()
  }

  const observer = new IntersectionObserver(handleIntersection, {
    root: null,
    rootMargin: '100px',
    threshold: 0.1
  })

  if (observerTarget.value) {
    observer.observe(observerTarget.value)
  }
})

onUnmounted(() => {
  const observer = new IntersectionObserver(handleIntersection)
  if (observerTarget.value) {
    observer.unobserve(observerTarget.value)
  }
})
</script>

<template>
  <div class="container mx-auto p-4">
    <div class="flex flex-col sm:flex-row justify-between items-center mb-8 space-y-4 sm:space-y-0">
      <h1 class="text-xl sm:text-2xl font-bold text-gray-800">
        User List
      </h1>
      <button 
        class="w-full sm:w-auto bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2" 
        @click="handleRefresh"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path fill-rule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clip-rule="evenodd" />
        </svg>
        <span>Refresh</span>
      </button>
    </div>

    <div class="bg-white p-4 sm:p-6 rounded-lg shadow-md mb-8">
      <div class="flex flex-col sm:flex-row gap-4 items-end">
        <div class="flex-1 grid grid-cols-2 gap-4">
          <div>
            <label for="country" class="block text-sm font-medium text-gray-700 mb-1">Country</label>
            <select
              id="country"
              v-model="selectedCountry"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
            >
              <option value="">
                All Countries
              </option>
              <option v-for="country in countries" :key="country" :value="country">
                {{ country }}
              </option>
            </select>
          </div>

          <div>
            <label for="gender" class="block text-sm font-medium text-gray-700 mb-1">Gender</label>
            <select
              id="gender"
              v-model="selectedGender"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
            >
              <option value="">
                All Genders
              </option>
              <option v-for="gender in genders" :key="gender" :value="gender">
                {{ gender }}
              </option>
            </select>
          </div>
        </div>

        <button
          class="w-full sm:w-auto px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          @click="resetFilters"
        >
          Reset Filters
        </button>
      </div>
    </div>

    <div v-if="userStore.loading && userStore.users.length === 0" class="text-center p-8">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent" />
      <p class="mt-2 text-gray-600">
        Loading users...
      </p>
    </div>
    
    <div v-else-if="userStore.error" class="text-center p-8 text-red-500">
      {{ userStore.error }}
    </div>
    
    <div v-else>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <UserCard 
          v-for="user in filteredUsers" 
          :key="user.id" 
          :user="user"
        />
      </div>

      <div v-if="userStore.loading && userStore.users.length > 0" class="text-center py-4">
        <div class="inline-block animate-spin rounded-full h-6 w-6 border-3 border-blue-500 border-t-transparent" />
      </div>

      <div ref="observerTarget" class="h-4" />
    </div>
  </div>
</template>
