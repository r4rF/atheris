<template>
  <div class="bg-grey-lighten-4 min-h-screen">
    <v-main>
      <v-container class="py-8">

        <h2 class="text-h5 mb-4">
          Categoría: {{ categoryName }}
        </h2>

        <v-row dense>
          <v-col
            v-for="p in filtered"
            :key="p.id"
            cols="12"
            sm="6"
            md="3"
          >
            <ProductCard
              :id="p.id"
              :title="p.title"
              :price="p.price"
              :category="p.category"
              :image="p.image"
            />
          </v-col>
        </v-row>

        <div v-if="filtered.length === 0" class="text-center text-grey mt-6">
          No hay productos en esta categoría aún.
        </div>

      </v-container>
    </v-main>
  </div>
</template>

<script>
import ProductCard from '@/components/ProductCard.vue'
import { useProductStore } from '@/stores/productStore'
import { useRoute } from 'vue-router'

export default {
  name: 'CategoryView',
  components: { ProductCard },

  setup() {
    const store = useProductStore()
    const route = useRoute()

    const categoryName = route.params.name

    const filtered = store.getAllProducts.filter(
      (p) => p.category === categoryName
    )

    return { categoryName, filtered }
  }
}
</script>

<style scoped>
.min-h-screen{
  min-height:100vh;
}
</style>
