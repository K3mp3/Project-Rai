<script setup lang="ts">
import { ChevronLeft, ChevronRight, Play } from 'lucide-vue-next'

const props = defineProps<{
  items: {
    id: string | number
    title: string
    subtitle: string
    image: string
    color?: string
  }[]
}>()

const emit = defineEmits(['play', 'change'])

const activeIndex = ref(0)
const containerRef = ref<HTMLElement | null>(null)

const next = () => {
  if (activeIndex.value < props.items.length - 1) {
    activeIndex.value++
    scrollToActive()
  }
}

const prev = () => {
  if (activeIndex.value > 0) {
    activeIndex.value--
    scrollToActive()
  }
}

const select = (index: number) => {
  activeIndex.value = index
  scrollToActive()
}

const scrollToActive = () => {
  emit('change', props.items[activeIndex.value])
  // Logic to center the active item could be added here if we want precise scroll control
  // For now, the CSS scroll-snap handles basic alignment, but for the "centered" feel:
  if (containerRef.value) {
    const itemWidth = 320 // approximate card width + gap
    // This is a simple calculation; a real implementation might need to be more dynamic
  }
}

// Watch for changes to update parent (e.g. background color)
watch(activeIndex, () => {
  emit('change', props.items[activeIndex.value])
})

onMounted(() => {
  emit('change', props.items[0])
})
</script>

<template>
  <div class="relative w-full py-8 group">
    <!-- Navigation Buttons -->
    <button 
      @click="prev"
      class="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white text-white hover:text-black transition-all disabled:opacity-0"
      :disabled="activeIndex === 0"
    >
      <ChevronLeft class="w-6 h-6" />
    </button>

    <button 
      @click="next"
      class="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white text-white hover:text-black transition-all disabled:opacity-0"
      :disabled="activeIndex === items.length - 1"
    >
      <ChevronRight class="w-6 h-6" />
    </button>

    <!-- Carousel Container -->
    <div 
      ref="containerRef"
      class="flex gap-6 overflow-x-auto px-[10%] md:px-[25%] py-8 no-scrollbar snap-x snap-mandatory scroll-smooth"
    >
      <div 
        v-for="(item, index) in items" 
        :key="item.id"
        class="relative shrink-0 transition-all duration-500 ease-out cursor-pointer snap-center group/card"
        :class="activeIndex === index ? 'w-[280px] md:w-[400px] scale-110 z-10' : 'w-[240px] md:w-[320px] scale-90 opacity-60 hover:opacity-80'"
        @click="select(index)"
      >
        <!-- Card Content -->
        <div 
          class="aspect-square rounded-[2rem] overflow-hidden relative shadow-2xl transition-all duration-500"
          :class="activeIndex === index ? 'ring-4 ring-white shadow-white/10' : ''"
        >
          <img 
            :src="item.image" 
            class="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
          />
          
          <!-- Gradient Overlay -->
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

          <!-- Play Button (Only visible on active) -->
          <div 
            v-if="activeIndex === index"
            class="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 bg-black/20 backdrop-blur-[2px]"
          >
             <button 
               @click.stop="emit('play', item)"
               class="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-white/20"
             >
               <Play class="w-6 h-6 fill-current ml-1" />
             </button>
          </div>
          
          <!-- Text Info -->
          <div class="absolute bottom-0 left-0 w-full p-6 text-center transform transition-transform duration-500"
               :class="activeIndex === index ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'">
            <h3 class="text-2xl font-bold text-white mb-1 drop-shadow-md">{{ item.title }}</h3>
            <p class="text-sm font-medium text-gray-300 uppercase tracking-wider drop-shadow-md">{{ item.subtitle }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
