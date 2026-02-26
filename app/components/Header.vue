<script setup lang="ts">
import { Menu, Search, User } from "lucide-vue-next";
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10"
  >
    <div class="container mx-auto px-4 h-16 flex items-center justify-between">
      <div class="flex items-center gap-4">
        <button class="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Menu class="w-6 h-6 text-white" />
        </button>
        <NuxtLink
          to="/"
          class="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
        >
          AI Radio
        </NuxtLink>
        <nav class="hidden md:flex items-center gap-6 ml-8">
          <NuxtLink
            to="/"
            class="text-gray-300 hover:text-white transition-colors"
            active-class="text-primary font-medium"
            >Home</NuxtLink
          >
          <NuxtLink
            to="/artists"
            class="text-gray-300 hover:text-white transition-colors"
            active-class="text-primary font-medium"
            >Artists</NuxtLink
          >
        </nav>
      </div>

      <div class="flex items-center gap-4">
        <button class="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Search class="w-6 h-6 text-white" />
        </button>
        <button class="p-2 hover:bg-white/10 rounded-full transition-colors">
          <User class="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  </header>
</template>
