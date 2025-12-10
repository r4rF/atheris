<template>
  <div class="bg-grey-lighten-4 min-h-screen">

    <v-main>
      <v-container class="py-8">
        <h2 class="mb-6">Mi Wishlist</h2>

        <v-row>
          <v-col
            cols="12"
            sm="6"
            md="4"
            v-for="p in items"
            :key="p.id"
          >
            <ProductCard v-bind="p"/>
          </v-col>
        </v-row>

        <div v-if="items.length === 0" class="text-grey mt-6">
          No tienes productos guardados ❤️
        </div>

      </v-container>
    </v-main>

  </div>
</template>

<script setup>
import ProductCard from '@/components/ProductCard.vue'
import { useWishlistStore } from '@/stores/wishlistStore'

// pinia store
const { items } = useWishlistStore()
</script>

<style scoped>
.min-h-screen {
  min-height: 100vh;
}
</style>
