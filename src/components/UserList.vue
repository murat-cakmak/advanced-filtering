<template>
  <div class="container mx-auto p-4">
    <div v-if="loading" class="text-center p-8 text-xl">
      Loading users...
    </div>
    
    <div v-else-if="error" class="text-center p-8 text-xl text-red-500">
      {{ error }}
    </div>
    
    <div v-else class="flex flex-wrap gap-4 justify-center">
      <div v-for="user in users" :key="user.id" class="w-[300px] border border-gray-200 rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-200 hover:border-blue-500">
        <div class="bg-white p-4">
          <div class="flex items-center space-x-4">
            <img 
              :src="user.picture.medium" 
              :alt="user.name.first" 
              class="w-16 h-16 rounded-full"
            >
            <div>
              <h3 class="font-semibold text-gray-800">
                {{ user.name.title }} {{ user.name.first }} {{ user.name.last }}
              </h3>
              <p class="text-sm text-gray-500">
                {{ user.email }}
              </p>
            </div>
          </div>
          
          <div class="mt-4 space-y-2">
            <div class="flex justify-between text-sm">
              <span class="text-gray-500">Age</span>
              <span class="font-medium">{{ user.age }}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-gray-500">Gender</span>
              <span class="font-medium">{{ user.gender }}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-gray-500">Location</span>
              <span class="font-medium">{{ user.location.city }}, {{ user.location.country }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="text-center mt-8">
      <button 
        class="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors" 
        @click="() => fetchUsers()"
      >
        Fetch New Users
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUsers } from '../composables/useUsers'

const { users, loading, error, fetchUsers } = useUsers()

onMounted(() => {
  fetchUsers()
})
</script>