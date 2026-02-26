<script setup lang="ts"></script>

<template>
  <div
    class="min-h-screen bg-background text-white font-sans selection:bg-primary selection:text-white flex"
  >
    <!-- Desktop Sidebar -->
    <AppSidebar />

    <!-- Main Content Area -->
    <div class="flex-1 w-full md:ml-64 relative min-h-screen pb-24 md:pb-0">
      <!-- Mobile Header (Optional, or handled in pages) -->

      <main class="w-full h-full px-4 md:px-8 py-6 md:py-8 overflow-y-auto">
        <slot />
      </main>

      <!-- Mobile Bottom Navigation -->
      <BottomNav />

      <!-- Player Component (Floating) -->
      <Player />
    </div>
  </div>
</template>

<style>
/* Global styles for dark mode */
body {
  @apply bg-background text-white;
}

/* Hide scrollbar for Chrome, Safari and Opera */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

/* Hide scrollbar for IE, Edge and Firefox */
.no-scrollbar {
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}
</style>
