<template>
  <div class="bg-grey-lighten-4 min-h-screen">

    <v-main>
      <v-container class="py-8">

        <!-- Hero banner -->
        <v-sheet
          class="pa-8 mb-8"
          rounded="xl"
          elevation="3"
          color="primary"
        >
          <div class="text-h4 font-weight-bold mb-2 text-white">
            Hasta 20% OFF en ropa
          </div>

          <v-btn color="white" variant="flat" class="text-primary">
            Ver ofertas
          </v-btn>
        </v-sheet>

        <!-- Categorías -->
        <div class="mb-4 d-flex justify-space-between align-center">
          <div class="text-h6">Categorías populares</div>
        </div>

        <v-row class="mb-8" dense>
          <v-col
            v-for="cat in categories"
            :key="cat"
            cols="6"
            sm="4"
            md="2"
          >
            <v-sheet
              rounded="lg"
              class="pa-4 text-center"
              color="white"
              elevation="1"
              style="cursor: pointer"
              @click="$router.push('/category/' + cat)"
            >
              <v-icon size="32" color="primary" class="mb-2">
                mdi-tag-outline
              </v-icon>

              <div class="text-body-2 font-weight-medium">
                {{ cat }}
              </div>
            </v-sheet>
          </v-col>
        </v-row>

        <!-- Productos -->
        <div class="mb-4 d-flex justify-space-between align-center">
          <div class="text-h6">Productos recientes</div>
        </div>

        <!-- Cargando -->
        <div v-if="loading" class="text-center">
          Cargando productos...
        </div>

        <!-- Lista -->
        <div v-else>
          <v-row dense>
            <v-col
              v-for="p in products"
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
        </div>

      </v-container>
    </v-main>
  </div>
</template>


<script>
import ProductCard from '@/components/ProductCard.vue'
import { useProductStore } from '@/stores/productStore'
import { onMounted, ref, computed } from "vue"

export default {
  name: 'HomeView',
  components: { ProductCard },

  setup() {

    const store = useProductStore()
    const loading = ref(true)

    onMounted(async () => {
      await store.fetchProducts()
      loading.value = false
    })

    return {
      products: computed(() => store.products),
      loading
    }
  },

  data() {
    return {
      categories: [
        'Ropa',
        'Zapatos',
        'Accesorios',
        'Hombre',
        'Mujer',
        'Unisex'
      ]
    }
  }
}
</script>


<style scoped>
.min-h-screen{
  min-height:100vh;
}
</style>
