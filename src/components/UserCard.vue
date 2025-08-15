<template>
  <div 
    class="w-full sm:w-[300px] border border-gray-200 rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-200 hover:border-blue-500"
    @click="navigateToUser"
  >
    <div class="bg-white p-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-4 min-w-0">
          <img 
            :src="user.picture.medium" 
            :alt="user.name.first" 
            class="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex-shrink-0"
          >
          <div class="min-w-0 max-w-[180px]">
            <h3 class="font-semibold text-gray-800 text-sm sm:text-base truncate">
              {{ user.name.title }} {{ user.name.first }} {{ user.name.last }}
            </h3>
            <p class="text-xs sm:text-sm text-gray-500 truncate">
              {{ user.email }}
            </p>
          </div>
        </div>
        <button 
          class="p-2 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
          :class="{ 'text-yellow-500': isFavorite }"
          @click.stop="toggleFavorite"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            class="h-5 w-5 sm:h-6 sm:w-6" 
            :fill="isFavorite ? 'currentColor' : 'none'" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
            />
          </svg>
        </button>
      </div>
      
      <div class="mt-4 space-y-2">
        <div class="flex justify-between text-xs sm:text-sm">
          <span class="text-gray-500">Age</span>
          <span class="font-medium">{{ user.age }}</span>
        </div>
        <div class="flex justify-between text-xs sm:text-sm">
          <span class="text-gray-500">Gender</span>
          <span class="font-medium">{{ user.gender }}</span>
        </div>
        <div class="flex justify-between text-xs sm:text-sm">
          <span class="text-gray-500">Location</span>
          <span class="font-medium">{{ user.location.city }}, {{ user.location.country }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'
import type { User } from '../types/user'

const props = defineProps<{
  user: User
}>()

const router = useRouter()
const userStore = useUserStore()

const navigateToUser = () => {
  router.push({ name: 'user', params: { id: props.user.id } })
}

const isFavorite = computed(() => userStore.isFavorite(props.user.id))

const toggleFavorite = () => {
  userStore.toggleFavorite(props.user)
}
</script> 