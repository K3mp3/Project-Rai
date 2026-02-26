<script setup lang="ts">
import { ArrowLeft, Menu } from 'lucide-vue-next'

const { data: artistsResponse } = await useFetch('/api/artists')
const artists = computed(() => artistsResponse.value?.data || [])
</script>

<template>
  <div class="space-y-8">
    <div class="flex items-center justify-between mb-8">
      <div class="flex items-center gap-4">
        <NuxtLink to="/" class="p-2 hover:bg-white/10 rounded-full transition-colors md:hidden">
          <ArrowLeft class="w-6 h-6 text-white" />
        </NuxtLink>
        <h1 class="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Artists</h1>
      </div>
      <!-- Hamburger for mobile is already in Header -->
    </div>

    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      <ArtistCard v-for="artist in artists" :key="artist._id" :artist="artist" />
    </div>
  </div>
</template>
