<script setup lang="ts">
const props = defineProps<{
  artist: {
    _id: string
    name: string
    imageUrl: string
    bio?: string
    genres?: string[]
  }
}>()
</script>

<template>
  <NuxtLink :to="`/artists/${props.artist._id}`" class="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all duration-300">
    <img :src="props.artist.imageUrl" :alt="props.artist.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
    <div class="absolute bottom-0 left-0 p-4 w-full">
      <h3 class="text-white font-bold text-lg truncate">{{ props.artist.name }}</h3>
      <p v-if="props.artist.genres" class="text-gray-300 text-xs mt-1 truncate opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
        {{ props.artist.genres.join(', ') }}
      </p>
    </div>
  </NuxtLink>
</template>
