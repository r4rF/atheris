<template>
  <div class="bg-grey-lighten-4 min-h-screen">
    <MainNavbar />

    <v-main>
      <v-container class="py-8">
        <v-row v-if="product">

          <!-- Imagen -->
          <v-col cols="12" md="6" class="d-flex justify-center">
            <v-sheet
              width="520"
              height="520"
              rounded="xl"
              elevation="3"
              color="white"
              class="d-flex align-center justify-center"
            >
              <v-img
                :src="product.image"
                max-width="400"
                max-height="400"
                cover
              ></v-img>
            </v-sheet>
          </v-col>

          <!-- Detalles -->
          <v-col cols="12" md="6">
            <div class="text-h4 font-weight-bold mb-2">
              {{ product.title }}
            </div>

            <div class="text-h5 text-primary mb-4">
              {{ product.price }}
            </div>

            <div class="text-body-1 mb-6">
              {{ product.description }}
            </div>

            <div class="d-flex ga-4 mb-6">
              <v-btn color="primary" variant="flat">
                Comprar ahora
              </v-btn>
              <v-btn color="primary" variant="outlined">
                Agregar al carrito
              </v-btn>
            </div>

            <div class="text-caption text-grey-darken-1">
              Categoría: {{ product.category }}
            </div>
          </v-col>

        </v-row>

        <div v-else class="text-center text-h5 py-16">
          Producto no encontrado
        </div>
      </v-container>

      <MainFooter />
    </v-main>
  </div>
</template>

<script>
import { useRoute } from 'vue-router'
import { useProductStore } from '@/stores/productStore'

import MainNavbar from '@/components/MainNavbar.vue'
import MainFooter from '@/components/MainFooter.vue'

export default {
  name: 'ProductView',
  components: { MainNavbar, MainFooter },

  setup() {
    const route = useRoute()
    const store = useProductStore()

    const id = Number(route.params.id)
    const product = store.getProductById(id)

    return { product }
  }
}
</script>
