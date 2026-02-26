<script setup lang="ts">
import { ArrowLeft, X } from "lucide-vue-next";

const route = useRoute();
const id = route.params.id as string;

const { data: artistResponse } = await useFetch(`/api/artists/${id}`);
const artist = computed(() => artistResponse.value?.data);

const shows = computed(
  () =>
    artist.value?.shows || [
      {
        name: "Regular Set",
        day: "Fri",
        time: "8:00PM - 10:00PM",
        color: "bg-primary",
      },
    ],
);

definePageMeta({
  layout: "artist",
});
</script>

<template>
  <div v-if="artist" class="min-h-screen bg-surface relative">
    <!-- Image Header -->
    <div class="h-[50vh] w-full relative">
      <img
        :src="artist.imageUrl"
        :alt="artist.name"
        class="w-full h-full object-cover"
      />
      <div
        class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/90"
      ></div>

      <!-- Navigation -->
      <div
        class="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10"
      >
        <NuxtLink
          to="/artists"
          class="p-2 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/40 transition-colors"
        >
          <ArrowLeft class="w-6 h-6" />
        </NuxtLink>
        <NuxtLink
          to="/"
          class="p-2 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/40 transition-colors"
        >
          <X class="w-6 h-6" />
        </NuxtLink>
      </div>
    </div>

    <!-- Content Card with Curve -->
    <div
      class="relative -mt-20 bg-background rounded-t-[3rem] p-8 min-h-[50vh] z-0 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
    >
      <!-- Decorative curve/shape could go here if using SVG -->

      <div class="max-w-3xl mx-auto space-y-6">
        <h1 class="text-4xl font-bold text-white mb-2">{{ artist.name }}</h1>

        <div class="flex gap-2 flex-wrap mb-4">
          <span
            v-for="genre in artist.genres"
            :key="genre"
            class="px-3 py-1 rounded-full bg-white/10 text-xs font-mono text-gray-300"
          >
            {{ genre }}
          </span>
        </div>

        <p class="text-gray-400 leading-relaxed text-lg">
          {{ artist.bio }}
        </p>

        <!-- Shows Section -->
        <div class="pt-8">
          <h3 class="text-xl font-bold mb-4">Shows</h3>
          <div class="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            <div
              v-for="(show, index) in shows"
              :key="index"
              class="flex-shrink-0 w-48 p-4 rounded-2xl bg-surface border border-white/5 flex flex-col gap-2 relative overflow-hidden group hover:border-white/20 transition-colors"
            >
              <div
                :class="`absolute top-0 right-0 w-16 h-16 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity ${show.color || 'bg-primary'}`"
              ></div>
              <h4 class="font-bold text-lg relative z-10">{{ show.name }}</h4>
              <div class="mt-auto space-y-1 relative z-10">
                <p class="text-xs text-gray-400 font-mono">{{ show.day }}</p>
                <p
                  class="text-xs text-white font-mono bg-white/10 px-2 py-1 rounded inline-block"
                >
                  {{ show.time }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="min-h-screen flex items-center justify-center">
    <div
      class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"
    ></div>
  </div>
</template>
