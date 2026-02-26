<script setup lang="ts">
import { Music, Play, Search } from "lucide-vue-next";
import { usePlayer } from "~/composables/usePlayer";

const { isPlaying, togglePlay, setSong } = usePlayer();

// Mock Data
const heroItems = [
  {
    id: 1,
    title: "Out West",
    subtitle: "Travis Scott",
    image:
      "https://images.unsplash.com/photo-1619983081563-430f63602796?q=80&w=1974&auto=format&fit=crop",
    color: "#4ade80", // Green
  },
  {
    id: 2,
    title: "After Hours",
    subtitle: "The Weeknd",
    image:
      "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop",
    color: "#ef4444", // Red
  },
  {
    id: 3,
    title: "Neon Nights",
    subtitle: "Synthwave Mix",
    image:
      "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2070&auto=format&fit=crop",
    color: "#a855f7", // Purple
  },
  {
    id: 4,
    title: "Midnight City",
    subtitle: "M83",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
    color: "#3b82f6", // Blue
  },
];

const topLists = [
  {
    id: 1,
    title: "Pop Hits",
    image:
      "https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Hip Hop",
    image:
      "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Rock Classics",
    image:
      "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Jazz Vibes",
    image:
      "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=2032&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Electronic",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
  },
];

const trendingSongs = [
  {
    id: "1",
    title: "S&M",
    artist: "Rihanna",
    coverUrl:
      "https://images.unsplash.com/photo-1621360841013-c768371e93cf?q=80&w=1974&auto=format&fit=crop",
    duration: 243,
  },
  {
    id: "2",
    title: "Stay",
    artist: "The Kid LAROI",
    coverUrl:
      "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2070&auto=format&fit=crop",
    duration: 230,
  },
  {
    id: "3",
    title: "Loveeeeee Song",
    artist: "Rihanna",
    coverUrl:
      "https://images.unsplash.com/photo-1619983081563-430f63602796?q=80&w=1974&auto=format&fit=crop",
    duration: 200,
  },
  {
    id: "4",
    title: "Right Now",
    artist: "Rihanna",
    coverUrl:
      "https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=1974&auto=format&fit=crop",
    duration: 200,
  },
  {
    id: "5",
    title: "Diamonds",
    artist: "Rihanna",
    coverUrl:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
    duration: 200,
  },
];

const activeHeroColor = ref(heroItems[0].color);

const handleHeroChange = (item: any) => {
  activeHeroColor.value = item.color || "#ef4444";
};

const playHero = (item: any) => {
  setSong({
    title: item.title,
    artist: item.subtitle,
    coverUrl: item.image,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  });
};

const playSong = (song: any) => {
  setSong({
    ...song,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  });
};
</script>

<template>
  <div
    class="space-y-8 max-w-[1600px] mx-auto relative transition-colors duration-1000"
  >
    <!-- Ambient Background -->
    <div
      class="fixed inset-0 pointer-events-none opacity-20 transition-colors duration-1000 z-0"
      :style="{
        background: `radial-gradient(circle at 50% 0%, ${activeHeroColor}, transparent 70%)`,
      }"
    ></div>

    <!-- Header -->
    <header
      class="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10 mb-8"
    >
      <div>
        <h1 class="text-2xl md:text-3xl font-bold leading-tight">
          Welcome to <br class="md:hidden" />
          <span class="text-white">True Radio</span>
        </h1>
      </div>

      <div class="flex items-center gap-4 w-full md:w-auto">
        <!-- Search Bar -->
        <div class="relative flex-1 md:flex-none">
          <Search
            class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search Lists"
            class="w-full md:w-80 bg-surface-light border border-white/5 rounded-full pl-11 pr-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
          />
        </div>

        <!-- User Avatar (Mobile) -->
        <div
          class="w-10 h-10 rounded-full bg-gray-700 overflow-hidden md:hidden shrink-0 border border-white/10"
        >
          <img
            src="https://i.pravatar.cc/150?img=11"
            class="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>

    <!-- Hero Carousel -->
    <section class="relative z-10 -mx-4 md:mx-0">
      <div class="flex items-center gap-2 mb-4 px-4 md:px-0">
        <h2 class="text-xl md:text-2xl font-bold text-white tracking-tight">
          TRENDING NOW
        </h2>
        <div class="h-px bg-white/10 flex-1 ml-4"></div>
      </div>
      <HeroCarousel
        :items="heroItems"
        @change="handleHeroChange"
        @play="playHero"
      />
    </section>

    <!-- Main Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
      <!-- Left Column (Top Lists) -->
      <div class="lg:col-span-8 space-y-8">
        <!-- Top Lists (Horizontal Scroll) -->
        <div>
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-xl font-bold text-white tracking-tight">
              FEATURED LISTS
            </h3>
            <button
              class="text-sm text-gray-400 hover:text-white transition-colors"
            >
              See All
            </button>
          </div>

          <div
            class="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0"
          >
            <div
              v-for="item in topLists"
              :key="item.id"
              class="min-w-[160px] md:min-w-[200px] aspect-square rounded-[1.5rem] relative overflow-hidden group cursor-pointer shadow-lg border border-white/5"
            >
              <img
                :src="item.image"
                class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 group-hover:opacity-80 transition-opacity"
              ></div>

              <div class="absolute bottom-5 left-5 right-5">
                <p
                  class="font-bold text-white text-xl leading-tight drop-shadow-md"
                >
                  {{ item.title }}
                </p>
              </div>

              <div
                class="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0"
              >
                <Music class="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column (Top Songs) -->
      <div class="lg:col-span-4">
        <div
          class="bg-surface rounded-[2rem] p-6 md:p-8 border border-white/5 h-full"
        >
          <div class="flex items-center justify-between mb-8">
            <div>
              <h3 class="text-2xl font-bold text-white">Rihanna</h3>
              <p class="text-sm text-gray-400">Barbadian singer</p>
            </div>
            <button
              class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <Play class="w-5 h-5 fill-white ml-0.5" />
            </button>
          </div>

          <div class="mb-6 rounded-2xl overflow-hidden aspect-video relative">
            <img
              src="https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=1974&auto=format&fit=crop"
              class="w-full h-full object-cover"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
            ></div>
          </div>

          <h4
            class="text-sm font-bold text-primary mb-4 uppercase tracking-wider"
          >
            Top Songs
          </h4>

          <div class="space-y-2">
            <div
              v-for="(song, index) in trendingSongs"
              :key="song.id"
              class="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer"
              @click="playSong(song)"
            >
              <img
                :src="song.coverUrl"
                class="w-12 h-12 rounded-xl object-cover shadow-md"
              />
              <div class="flex-1 min-w-0">
                <h4 class="font-bold text-white truncate text-sm">
                  {{ song.title }}
                </h4>
                <p class="text-xs text-gray-400 truncate">{{ song.artist }}</p>
              </div>
              <button
                class="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100"
              >
                <Play class="w-3 h-3 fill-black ml-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
