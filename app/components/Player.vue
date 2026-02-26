<script setup lang="ts">
import { Heart, Pause, Play, SkipBack, SkipForward } from "lucide-vue-next";
import { usePlayer } from "~/composables/usePlayer";

const { isPlaying, currentSong, togglePlay } = usePlayer();

const progress = ref(30); // Mock progress
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="translate-y-20 opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-20 opacity-0"
  >
    <div
      v-if="currentSong"
      class="fixed z-50 left-4 right-4 bottom-20 md:left-[18rem] md:right-8 md:bottom-6 bg-[#18181b]/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-3 shadow-2xl shadow-black/80"
    >
      <div class="flex items-center gap-3 md:gap-4">
        <!-- Album Art -->
        <div class="relative group cursor-pointer">
          <img
            :src="currentSong.coverUrl || 'https://picsum.photos/200'"
            class="w-12 h-12 md:w-14 md:h-14 rounded-xl object-cover shadow-lg"
          />
          <div
            class="absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
          >
            <div class="w-1 h-1 bg-white rounded-full animate-bounce"></div>
            <div
              class="w-1 h-1 bg-white rounded-full animate-bounce delay-75 ml-0.5"
            ></div>
            <div
              class="w-1 h-1 bg-white rounded-full animate-bounce delay-150 ml-0.5"
            ></div>
          </div>
        </div>

        <!-- Song Info -->
        <div class="flex-1 min-w-0 overflow-hidden">
          <h3 class="font-bold text-white truncate text-sm md:text-base">
            {{ currentSong.title }}
          </h3>
          <p class="text-xs md:text-sm text-gray-400 truncate">
            {{ currentSong.artist }}
          </p>
        </div>

        <!-- Controls -->
        <div class="flex items-center gap-1 md:gap-4">
          <button
            class="p-2 text-gray-400 hover:text-white transition-colors hidden sm:block"
          >
            <Heart class="w-5 h-5" />
          </button>

          <button
            class="p-2 text-gray-400 hover:text-white transition-colors hidden md:block"
          >
            <SkipBack class="w-5 h-5 fill-current" />
          </button>

          <button
            @click="togglePlay"
            class="w-10 h-10 md:w-12 md:h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-white/10"
          >
            <Play
              v-if="!isPlaying"
              class="w-5 h-5 md:w-6 md:h-6 fill-current ml-0.5"
            />
            <Pause v-else class="w-5 h-5 md:w-6 md:h-6 fill-current" />
          </button>

          <button
            class="p-2 text-gray-400 hover:text-white transition-colors hidden md:block"
          >
            <SkipForward class="w-5 h-5 fill-current" />
          </button>
        </div>
      </div>

      <!-- Progress Bar (Integrated at bottom) -->
      <div
        class="absolute bottom-0 left-3 right-3 h-[2px] bg-white/5 overflow-hidden rounded-full translate-y-[1px]"
      >
        <div class="h-full bg-primary w-1/3 relative overflow-hidden">
          <div class="absolute inset-0 bg-white/20 animate-pulse"></div>
        </div>
      </div>
    </div>
  </Transition>
</template>
