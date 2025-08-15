<template>
  <div class="container mx-auto p-4">
    <div class="max-w-2xl mx-auto">
      <div v-if="loading" class="text-center p-8">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent" />
        <p class="mt-2 text-gray-600">
          Loading user details...
        </p>
      </div>
      
      <div v-else-if="error" class="text-center p-8 text-red-500">
        {{ error }}
      </div>
      
      <div v-else-if="user" class="bg-white rounded-lg shadow-lg overflow-hidden">
        <div class="p-4 sm:p-6">
          <div class="flex flex-col sm:flex-row gap-6 justify-between">
            <div class="flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <img 
                :src="user.picture.large" 
                :alt="user.name.first"
                class="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4"
              >
              <div class="text-center sm:text-left">
                <h1 class="text-xl sm:text-2xl font-bold text-gray-800">
                  {{ user.name.first }} {{ user.name.last }}
                </h1>
                <p class="text-sm sm:text-base text-gray-600">
                  {{ user.email }}
                </p>
              </div>
            </div>

            <div class="flex justify-center sm:justify-end items-center">
              <button
                class="px-3 py-2 text-sm rounded-full transition-colors flex items-center space-x-1.5"
                :class="isFavorite ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'"
                @click="toggleFavorite"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                </svg>
                <span>{{ isFavorite ? 'Remove from Favorites' : 'Add to Favorites' }}</span>
              </button>
            </div>
          </div>

          <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div class="bg-white p-4 sm:p-6 rounded-lg shadow-md">
              <h2 class="text-lg font-semibold text-gray-800 mb-4">
                Personal Information
              </h2>
              <div class="space-y-3">
                <div>
                  <span class="text-sm font-medium text-gray-500">Gender:</span>
                  <span class="ml-2 text-gray-700">{{ user.gender }}</span>
                </div>
                <div>
                  <span class="text-sm font-medium text-gray-500">Age:</span>
                  <span class="ml-2 text-gray-700">{{ user.age }}</span>
                </div>
                <div>
                  <span class="text-sm font-medium text-gray-500">Phone:</span>
                  <span class="ml-2 text-gray-700">{{ user.phone }}</span>
                </div>
              </div>
            </div>

            <div class="bg-white p-4 sm:p-6 rounded-lg shadow-md">
              <h2 class="text-lg font-semibold text-gray-800 mb-4">
                Location
              </h2>
              <div class="space-y-3">
                <div>
                  <span class="text-sm font-medium text-gray-500">Street:</span>
                  <span class="ml-2 text-gray-700">{{ user.location.street.number }} {{ user.location.street.name }}</span>
                </div>
                <div>
                  <span class="text-sm font-medium text-gray-500">City:</span>
                  <span class="ml-2 text-gray-700">{{ user.location.city }}</span>
                </div>
                <div>
                  <span class="text-sm font-medium text-gray-500">State:</span>
                  <span class="ml-2 text-gray-700">{{ user.location.state }}</span>
                </div>
                <div>
                  <span class="text-sm font-medium text-gray-500">Country:</span>
                  <span class="ml-2 text-gray-700">{{ user.location.country }}</span>
                </div>
                <div>
                  <span class="text-sm font-medium text-gray-500">Postcode:</span>
                  <span class="ml-2 text-gray-700">{{ user.location.postcode }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-8">
            <button
              class="w-full sm:w-auto px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors flex items-center justify-center space-x-2"
              @click="router.push('/')"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
              </svg>
              <span>Back to List</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const user = computed(() => userStore.getUserById(route.params.id as string))
const loading = computed(() => userStore.loading)
const error = computed(() => userStore.error)
const isFavorite = computed(() => {
  if (!user.value) return false
  return userStore.isFavorite(user.value.id)
})

const toggleFavorite = () => {
  if (!user.value) return
  userStore.toggleFavorite(user.value)
}

onMounted(async () => {
  if (userStore.users.length === 0) {
    await userStore.fetchUsers()
  }
  
  if (!user.value) {
    router.push({ name: 'home' })
  }
})
</script>
