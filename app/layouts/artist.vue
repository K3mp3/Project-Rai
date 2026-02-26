<script setup lang="ts">
// Artist layout - no header, full width
</script>

<template>
  <div class="min-h-screen bg-background text-white font-sans selection:bg-primary selection:text-white pb-24">
    <slot />
    <Player />
  </div>
</template>

<style>
/* Global styles for dark mode */
body {
  @apply bg-background text-white;
}
</style>
