<script setup lang="ts">
import { Play, Pause, SkipForward, SkipBack, Volume2, Heart, Share2 } from 'lucide-vue-next'

const { isPlaying, currentSong, togglePlay, volume } = usePlayer()

const progress = ref(0)
const currentTime = ref('0:00')
const duration = ref('3:45')

// Simulated progress
onMounted(() => {
  setInterval(() => {
    if (isPlaying.value) {
      progress.value = (progress.value + 1) % 100
      // Update time string based on progress (simulated)
    }
  }, 1000)
})
</script>

<template>
  <div v-if="currentSong" class="fixed bottom-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-lg border-t border-white/10 p-4 transition-transform duration-300"
       :class="currentSong ? 'translate-y-0' : 'translate-y-full'">
    <div class="container mx-auto flex items-center justify-between gap-4">
      <!-- Song Info -->
      <div class="flex items-center gap-4 min-w-[200px]">
        <img :src="currentSong.coverUrl || 'https://picsum.photos/200'" alt="Album Art" 
             class="w-14 h-14 rounded-xl object-cover shadow-lg shadow-black/20" />
        <div class="hidden sm:block">
          <h3 class="font-bold text-white truncate max-w-[150px]">{{ currentSong.title }}</h3>
          <p class="text-sm text-gray-400 truncate max-w-[150px]">{{ currentSong.artist }}</p>
        </div>
      </div>

      <!-- Controls -->
      <div class="flex flex-col items-center gap-2 flex-1 max-w-xl">
        <div class="flex items-center gap-6">
          <button class="p-2 text-gray-400 hover:text-white transition-colors">
            <SkipBack class="w-5 h-5" />
          </button>
          
          <button @click="togglePlay" 
                  class="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
            <Play v-if="!isPlaying" class="w-6 h-6 text-white fill-current ml-1" />
            <Pause v-else class="w-6 h-6 text-white fill-current" />
          </button>
          
          <button class="p-2 text-gray-400 hover:text-white transition-colors">
            <SkipForward class="w-5 h-5" />
          </button>
        </div>
        
        <!-- Progress Bar -->
        <div class="w-full flex items-center gap-3 text-xs text-gray-400 font-mono">
          <span>{{ currentTime }}</span>
          <div class="h-1 flex-1 bg-white/10 rounded-full overflow-hidden cursor-pointer group">
            <div class="h-full bg-gradient-to-r from-primary to-secondary relative" :style="{ width: `${progress}%` }">
              <div class="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"></div>
            </div>
          </div>
          <span>{{ duration }}</span>
        </div>
      </div>

      <!-- Volume & Actions -->
      <div class="flex items-center gap-4 min-w-[200px] justify-end">
        <button class="text-gray-400 hover:text-pink-500 transition-colors">
          <Heart class="w-5 h-5" />
        </button>
        <button class="text-gray-400 hover:text-white transition-colors">
          <Share2 class="w-5 h-5" />
        </button>
        <div class="flex items-center gap-2 group">
          <Volume2 class="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
          <div class="w-24 h-1 bg-white/10 rounded-full overflow-hidden cursor-pointer">
            <div class="h-full bg-white w-1/2 group-hover:bg-primary transition-colors"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
