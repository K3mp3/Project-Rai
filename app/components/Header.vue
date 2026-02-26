<script setup lang="ts">
import { LogOut, Menu, Search } from "lucide-vue-next";

const user = useSupabaseUser();
const client = useSupabaseClient();
const router = useRouter();

const handleLogout = async () => {
  await client.auth.signOut();
  router.push("/login");
};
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

        <div v-if="user" class="flex items-center gap-4">
          <span class="text-sm hidden sm:block text-gray-300"
            >Hi, {{ user.user_metadata.full_name || "User" }}</span
          >
          <button
            @click="handleLogout"
            class="p-2 hover:bg-white/10 rounded-full transition-colors"
            title="Logout"
          >
            <LogOut
              class="w-5 h-5 text-gray-400 hover:text-red-400 transition-colors"
            />
          </button>
        </div>
        <div v-else class="flex items-center gap-4">
          <NuxtLink
            to="/login"
            class="text-sm font-medium hover:text-primary transition-colors"
            >Login</NuxtLink
          >
          <NuxtLink
            to="/signup"
            class="bg-white text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-gray-200 transition-colors"
          >
            Sign Up
          </NuxtLink>
        </div>
      </div>
    </div>
  </header>
</template>
