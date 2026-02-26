<script setup lang="ts">
import { Home, Library, Music, Search, User } from 'lucide-vue-next'

const route = useRoute()
const user = useSupabaseUser()

const links = [
  { name: 'Home', icon: Home, path: '/' },
  { name: 'Search', icon: Search, path: '/search' }, // Placeholder
  { name: 'All Music', icon: Music, path: '/stations' },
  { name: 'Libraries', icon: Library, path: '/library' }, // Placeholder
]
</script>

<template>
  <aside class="hidden md:flex flex-col w-64 h-screen bg-surface border-r border-white/5 fixed left-0 top-0 z-40 p-6">
    <div class="flex items-center gap-3 mb-10">
      <div class="w-8 h-8 rounded bg-primary flex items-center justify-center">
        <div class="w-4 h-0.5 bg-white rounded-full"></div>
        <div class="w-0.5 h-4 bg-white rounded-full absolute"></div>
        <div class="w-1 h-1 bg-white rounded-full absolute ml-2 mb-2"></div>
      </div>
      <span class="text-xl font-bold tracking-tight">True Radio</span>
    </div>

    <nav class="space-y-2 flex-1">
      <NuxtLink 
        v-for="link in links" 
        :key="link.name"
        :to="link.path"
        class="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors group"
        :class="{ 'bg-white/10 text-white font-medium': route.path === link.path }"
      >
        <component :is="link.icon" class="w-5 h-5 group-hover:scale-110 transition-transform" />
        {{ link.name }}
      </NuxtLink>
    </nav>

    <div v-if="user" class="mt-auto pt-6 border-t border-white/5">
      <div class="flex items-center gap-3 px-2">
        <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center font-bold text-white">
          {{ user.email?.charAt(0).toUpperCase() }}
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-white truncate">{{ user.user_metadata.full_name || 'User' }}</p>
          <p class="text-xs text-gray-500 truncate">Premium</p>
        </div>
      </div>
    </div>
    <div v-else class="mt-auto">
       <NuxtLink to="/login" class="block w-full py-3 text-center bg-white/10 rounded-xl hover:bg-white/20 transition-colors text-sm font-medium">
         Sign In
       </NuxtLink>
    </div>
  </aside>
</template>
