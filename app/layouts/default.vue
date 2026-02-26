<script setup lang="ts">
import { Play } from 'lucide-vue-next'
</script>

<template>
  <div class="min-h-screen bg-background text-white font-sans selection:bg-primary selection:text-white">
    <Header />
    <main class="pt-20 pb-24 container mx-auto px-4">
      <slot />
    </main>
    <Player />
  </div>
</template>

<style>
/* Global styles for dark mode */
body {
  @apply bg-background text-white;
}
</style>
