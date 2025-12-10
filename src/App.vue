<template>
  <v-app>

    <!-- NAVBAR -->
    <MainNavbar />

    <v-main>
      <router-view />
    </v-main>

    <!-- FOOTER -->
    <MainFooter />

  </v-app>
</template>

<script setup>
import { onMounted } from 'vue'
import { supabase } from '@/supabase'
import { useWishlistStore } from '@/stores/wishlistStore'

import MainNavbar from '@/components/MainNavbar.vue'
import MainFooter from '@/components/MainFooter.vue'

const wishlist = useWishlistStore()

onMounted(async () => {
  await supabase.auth.getSession()   // 👈 espéralo
  await wishlist.load()              // 👈 recién acá
})
</script>

<style>
html,
body,
#app {
  margin: 0;
  padding: 0;
  height: 100%;
}

.user-select-none {
  user-select: none;
}
</style>
