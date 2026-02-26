<script setup lang="ts">
import { Home, Library, Music } from 'lucide-vue-next'

const route = useRoute()
const links = [
  { name: 'Home', icon: Home, path: '/' },
  { name: 'All Music', icon: Music, path: '/stations' },
  { name: 'Libraries', icon: Library, path: '/library' },
]
</script>

<template>
  <nav class="md:hidden fixed bottom-0 left-0 w-full bg-background/80 backdrop-blur-xl border-t border-white/5 z-50 flex justify-around items-center h-16 px-4 pb-2 pt-2">
    <NuxtLink 
      v-for="link in links" 
      :key="link.name"
      :to="link.path"
      class="flex flex-col items-center gap-1 p-2 rounded-lg transition-colors relative"
      :class="route.path === link.path ? 'text-primary' : 'text-gray-500 hover:text-gray-300'"
    >
      <component :is="link.icon" class="w-6 h-6" :stroke-width="route.path === link.path ? 2.5 : 2" />
      <span class="text-[10px] font-medium">{{ link.name }}</span>
      <div v-if="route.path === link.path" class="absolute -bottom-2 w-1 h-1 rounded-full bg-primary"></div>
    </NuxtLink>
  </nav>
</template>
