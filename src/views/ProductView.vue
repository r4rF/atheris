<template>
  <div class="bg-grey-lighten-4 min-h-screen">
    <v-main>
      <v-container class="py-8">
        <v-row v-if="product">

          <!-- 🖼 COLUMNA IZQUIERDA: CARRUSEL DE IMÁGENES -->
          <v-col cols="12" md="6" class="d-flex flex-column align-center">
            <v-sheet
              width="520"
              height="520"
              rounded="xl"
              elevation="3"
              color="white"
              class="d-flex align-center justify-center image-wrapper"
            >
              <v-img
                v-if="images.length"
                :src="images[currentImageIndex]"
                max-width="400"
                max-height="400"
                cover
                class="rounded-lg"
              />

              <!-- flecha izquierda -->
              <v-btn
                v-if="images.length > 1"
                icon
                size="small"
                variant="tonal"
                class="nav-arrow nav-arrow--left"
                @click="prevImage"
              >
                <v-icon>mdi-chevron-left</v-icon>
              </v-btn>

              <!-- flecha derecha -->
              <v-btn
                v-if="images.length > 1"
                icon
                size="small"
                variant="tonal"
                class="nav-arrow nav-arrow--right"
                @click="nextImage"
              >
                <v-icon>mdi-chevron-right</v-icon>
              </v-btn>
            </v-sheet>

            <!-- miniaturas -->
            <div
              v-if="images.length > 1"
              class="d-flex ga-2 mt-3"
            >
              <v-img
                v-for="(img, i) in images"
                :key="i"
                :src="img"
                width="70"
                height="70"
                cover
                class="thumb"
                :class="{ 'thumb--active': i === currentImageIndex }"
                @click="currentImageIndex = i"
              />
            </div>
          </v-col>

          <!-- 📄 COLUMNA DERECHA: DETALLES -->
          <v-col cols="12" md="6">
            <div class="text-h4 font-weight-bold mb-2">
              {{ product.title }}
            </div>

            <div class="text-h5 text-primary mb-4">
              {{ product.price }}
            </div>

            <div class="text-body-1 mb-4">
              {{ product.description }}
            </div>

            <!-- TALLAS -->
            <div v-if="availableSizes.length" class="mb-6">
              <div class="text-caption text-grey-darken-1 mb-1">
                Tallas disponibles
              </div>
              <v-chip-group>
                <v-chip
                  v-for="size in availableSizes"
                  :key="size"
                  class="ma-1"
                  label
                  variant="outlined"
                >
                  {{ size }}
                </v-chip>
              </v-chip-group>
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

            <!-- INFO DEL VENDEDOR -->
            <v-card
              v-if="seller"
              class="mt-6 pa-4"
              rounded="lg"
              elevation="2"
            >
              <div class="d-flex align-center">
                <v-avatar size="40" class="mr-3">
                  <v-img
                    v-if="seller.avatar_url"
                    :src="seller.avatar_url"
                    cover
                  />
                  <span v-else>{{ seller.display_name?.[0] || 'V' }}</span>
                </v-avatar>
                <div>
                  <div class="text-caption text-grey-darken-1">
                    Vendido por
                  </div>
                  <div class="text-body-2 font-weight-medium">
                    {{ seller.display_name || 'Vendedor' }}
                  </div>
                </div>
              </div>
            </v-card>
          </v-col>

        </v-row>

        <div v-else class="text-center text-h5 py-16">
          Producto no encontrado
        </div>
      </v-container>
    </v-main>
  </div>
</template>

<script>
import { useRoute } from 'vue-router'
import { useProductStore } from '@/stores/productStore'
import { supabase } from '@/supabase'
import { ref, computed, watch } from 'vue'

export default {
  name: 'ProductView',

  setup() {
    const route = useRoute()
    const store = useProductStore()

    const id = Number(route.params.id)

    const product = ref(null)
    const images = ref([])
    const currentImageIndex = ref(0)
    const seller = ref(null)

    // tomar producto desde el store
    const loadProductFromStore = () => {
      const p = store.getProductById(id)
      if (!p) return
      product.value = p

      images.value = [
        p.image,
        p.image_2,
        p.image_3
      ].filter(Boolean)

      currentImageIndex.value = 0

      loadSeller()
    }

    const loadSeller = async () => {
      if (!product.value?.created_by) {
        seller.value = null
        return
      }

      // 🔥 ESTA ES LA PARTE NUEVA 🔥
      const { data, error } = await supabase
        .from('profiles')
        .select('id, username, avatar')   // 👈 estos campos
        .eq('id', product.value.created_by)
        .single()

      if (!error && data) {
        seller.value = {
          display_name: data.username,
          avatar_url: data.avatar
        }
      }
    }


    // --- resto igual ----

    loadProductFromStore()

    watch(
      () => store.getProductById(id),
      (val) => {
        if (val) {
          product.value = val
          images.value = [
            val.image,
            val.image_2,
            val.image_3
          ].filter(Boolean)
          currentImageIndex.value = 0
          loadSeller()
        }
      },
      { immediate: true }
    )

    const availableSizes = computed(() => {
      if (!product.value?.category) return []

      const cat = product.value.category.toLowerCase()

      if (['hoodie', 'sudadera', 'camiseta', 'tshirt'].includes(cat)) {
        return ['XS', 'S', 'M', 'L', 'XL', 'XXL']
      }

      if (['pantalon', 'pantalón', 'jeans', 'cargo'].includes(cat)) {
        return ['28', '30', '32', '34', '36', '38']
      }

      if (['zapatillas', 'sneakers', 'tenis'].includes(cat)) {
        return ['38', '39', '40', '41', '42', '43', '44']
      }

      return []
    })

    const nextImage = () => {
      if (!images.value.length) return
      currentImageIndex.value =
        (currentImageIndex.value + 1) % images.value.length
    }

    const prevImage = () => {
      if (!images.value.length) return
      currentImageIndex.value =
        (currentImageIndex.value - 1 + images.value.length) %
        images.value.length
    }

    return {
      product,
      images,
      currentImageIndex,
      seller,
      availableSizes,
      nextImage,
      prevImage
    }
  }
}
</script>


<style scoped>
.min-h-screen {
  min-height: 100vh;
}

.image-wrapper {
  position: relative;
}

.nav-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
}

.nav-arrow--left {
  left: 16px;
}

.nav-arrow--right {
  right: 16px;
}

.thumb {
  border-radius: 8px;
  cursor: pointer;
  opacity: 0.6;
}

.thumb--active {
  opacity: 1;
  outline: 2px solid #3B82F6;
}
</style>
