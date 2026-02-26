<script setup lang="ts">
import { Play } from 'lucide-vue-next'

const props = defineProps<{
  station: {
    id: string
    name: string
    description: string
    imageUrl: string
    genre: string
    listeners: number
  }
}>()
</script>

<template>
  <div class="group relative rounded-2xl overflow-hidden bg-surface hover:bg-surface/80 transition-colors shadow-lg hover:shadow-primary/20 cursor-pointer">
    <div class="aspect-square relative overflow-hidden">
      <img :src="props.station.imageUrl" :alt="props.station.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <button class="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-100">
          <Play class="w-6 h-6 ml-1 fill-current" />
        </button>
      </div>
      <div class="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-mono text-white/80">
        {{ props.station.genre }}
      </div>
    </div>
    <div class="p-4">
      <h3 class="font-bold text-lg truncate group-hover:text-primary transition-colors">{{ props.station.name }}</h3>
      <p class="text-sm text-gray-400 line-clamp-2 mt-1">{{ props.station.description }}</p>
      <div class="flex items-center gap-2 mt-3 text-xs text-gray-500">
        <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        {{ props.station.listeners }} listening
      </div>
    </div>
  </div>
</template>
