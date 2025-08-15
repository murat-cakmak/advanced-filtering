<template>
  <div>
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
      <div class="p-6">
        <div class="flex items-center space-x-6 mb-6">
          <img 
            :src="user.picture.large" 
            :alt="user.name.first" 
            class="w-32 h-32 rounded-full"
          >
          <div>
            <h1 class="text-2xl font-bold text-gray-800">
              {{ user.name.title }} {{ user.name.first }} {{ user.name.last }}
            </h1>
            <p class="text-gray-600">
              {{ user.email }}
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-4">
            <div class="flex justify-between">
              <span class="text-gray-600">Age</span>
              <span class="font-medium">{{ user.age }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Gender</span>
              <span class="font-medium">{{ user.gender }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Phone</span>
              <span class="font-medium">{{ user.phone }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Cell</span>
              <span class="font-medium">{{ user.cell }}</span>
            </div>
          </div>

          <div class="space-y-4">
            <div class="flex justify-between">
              <span class="text-gray-600">Location</span>
              <span class="font-medium">{{ user.location.city }}, {{ user.location.country }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Street</span>
              <span class="font-medium">{{ user.location.street.name }} {{ user.location.street.number }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Postcode</span>
              <span class="font-medium">{{ user.location.postcode }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Timezone</span>
              <span class="font-medium">{{ user.location.timezone.offset }}</span>
            </div>
          </div>
        </div>

        <div class="mt-8 text-center">
          <button 
            class="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors"
          >
            Back to List
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { User } from '../types/user'

const props = defineProps<{
  userId: string
}>()

const user = ref<User | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

const fetchUserDetails = async () => {
  try {
    loading.value = true
    error.value = null
    const response = await fetch(`https://randomuser.me/api/?id=${props.userId}`)
    const data = await response.json()
    user.value = data.results[0]
  } catch (err) {
    error.value = 'Failed to load user details'
    console.error('Error fetching user details:', err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchUserDetails()
})
</script> 