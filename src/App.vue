<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="flex flex-col items-center justify-center p-4 lg:flex-row lg:items-center lg:justify-start lg:p-8">
    <div class="flex flex-col items-center w-full lg:items-start">
      <h1 class="text-3xl font-bold text-[var(--color-text)] mb-8 flex items-center gap-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-8 h-8 text-gray-500"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
        </svg>
        User List and Advanced Filtering
      </h1>

      <nav class="w-full text-center mt-8 lg:text-left">
        <div class="flex justify-center lg:justify-start items-center space-x-2 text-sm lg:text-base border-b border-gray-200 pb-2">
          <router-link 
            to="/" 
            class="text-blue-500 hover:text-blue-600 transition-colors"
          >
            Home
          </router-link>
          <span v-if="$route.name !== 'home'" class="text-gray-400">/</span>
          <span v-if="$route.name !== 'home'" class="text-gray-600">
            {{ $route.name === 'user' ? 'User Details' : $route.name }}
          </span>
        </div>
      </nav>
    </div>
  </header>

  <main class="container mx-auto px-8 py-8 max-w-[1200px]">
    <RouterView />
  </main>
</template>
