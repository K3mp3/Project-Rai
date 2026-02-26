<script setup lang="ts">
import { Play } from "lucide-vue-next";
import { usePlayer } from "~/composables/usePlayer";

const { isPlaying, togglePlay, setSong } = usePlayer();

const { data: stationsResponse } = await useFetch("/api/stations");
const featuredStations = computed(() => stationsResponse.value?.data || []);

const trendingSongs = [
  {
    id: "1",
    title: "Midnight City",
    artist: "M83",
    album: "Hurry Up, We're Dreaming",
    coverUrl:
      "https://images.unsplash.com/photo-1619983081563-430f63602796?q=80&w=1974&auto=format&fit=crop",
    duration: 243,
  },
  {
    id: "2",
    title: "Starboy",
    artist: "The Weeknd",
    album: "Starboy",
    coverUrl:
      "https://images.unsplash.com/photo-1621360841013-c768371e93cf?q=80&w=1974&auto=format&fit=crop",
    duration: 230,
  },
  {
    id: "3",
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    coverUrl:
      "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2070&auto=format&fit=crop",
    duration: 200,
  },
];

const playStation = (station: any) => {
  // Simulate playing a station
  setSong({
    title: `Live on ${station.name}`,
    artist: station.description,
    coverUrl: station.imageUrl,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Dummy stream
  });
};

const playSong = (song: any) => {
  setSong({
    ...song,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Dummy stream
  });
};
</script>

<template>
  <div class="space-y-16">
    <!-- Hero Section -->
    <section class="relative h-[60vh] rounded-3xl overflow-hidden group">
      <img
        src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop"
        alt="Hero"
        class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"
      ></div>

      <div class="absolute bottom-0 left-0 p-8 md:p-16 w-full max-w-4xl">
        <div
          class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 text-sm font-medium mb-4 backdrop-blur-sm"
        >
          <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          LIVE NOW
        </div>
        <h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Experience the Future of <br />
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent"
            >AI Radio</span
          >
        </h1>
        <p class="text-xl text-gray-300 mb-8 max-w-2xl">
          Personalized streams generated in real-time. Discover music that
          adapts to your mood and taste.
        </p>

        <div class="flex items-center gap-4">
          <button
            @click="playStation(featuredStations[0])"
            class="bg-white text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-gray-200 transition-colors shadow-lg shadow-white/10 group-hover:shadow-white/20"
          >
            <Play class="w-5 h-5 fill-current" />
            Start Listening
          </button>
          <button
            class="px-8 py-4 rounded-full font-bold border border-white/20 hover:bg-white/10 transition-colors backdrop-blur-sm"
          >
            Explore Genres
          </button>
        </div>
      </div>
    </section>

    <!-- Featured Stations -->
    <section>
      <div class="flex items-center justify-between mb-8">
        <h2 class="text-3xl font-bold">Featured Stations</h2>
        <a href="#" class="text-primary hover:text-primary/80 transition-colors"
          >View All</a
        >
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StationCard
          v-for="station in featuredStations"
          :key="station.id"
          :station="station"
          @click="playStation(station)"
        />
      </div>
    </section>

    <!-- Trending Tracks -->
    <section class="grid md:grid-cols-2 gap-12">
      <div>
        <h2 class="text-3xl font-bold mb-8">Trending Tracks</h2>
        <div class="space-y-4">
          <div
            v-for="(song, index) in trendingSongs"
            :key="song.id"
            class="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer"
            @click="playSong(song)"
          >
            <span
              class="text-gray-500 font-mono w-6 text-center group-hover:text-primary"
              >{{ index + 1 }}</span
            >
            <img
              :src="song.coverUrl"
              class="w-12 h-12 rounded-lg object-cover"
            />
            <div class="flex-1 min-w-0">
              <h4
                class="font-medium truncate group-hover:text-primary transition-colors"
              >
                {{ song.title }}
              </h4>
              <p class="text-sm text-gray-400 truncate">{{ song.artist }}</p>
            </div>
            <button
              class="p-2 text-gray-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Play class="w-4 h-4 fill-current" />
            </button>
          </div>
        </div>
      </div>

      <!-- Promo / AI Feature -->
      <div
        class="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/5 p-8 flex flex-col justify-center items-start"
      >
        <div
          class="absolute top-0 right-0 p-32 bg-primary/20 blur-[100px] rounded-full"
        ></div>

        <h3 class="text-4xl font-bold mb-4 relative z-10">
          Create Your <br />AI Station
        </h3>
        <p class="text-gray-400 mb-8 max-w-md relative z-10">
          Describe your mood, select your favorite genres, and let our AI DJ
          curate the perfect playlist for you.
        </p>

        <button
          class="bg-gradient-to-r from-primary to-secondary px-6 py-3 rounded-full font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow relative z-10"
        >
          Try AI Generator
        </button>
      </div>
    </section>
  </div>
</template>
