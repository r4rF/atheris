<template>
  <v-container class="py-8">
    <h2 class="text-h5 mb-6">Mi carrito</h2>

    <!-- cargando -->
    <div v-if="loading">Cargando...</div>

    <div v-else>
      <!-- vacío -->
      <div v-if="items.length === 0" class="text-center py-16">
        <div class="text-h6 mb-2">Tu carrito está vacío 😢</div>
        <v-btn color="primary" @click="$router.push('/')">
          Ir a comprar
        </v-btn>
      </div>

      <!-- lista -->
      <v-row v-else dense>
        <v-col
          cols="12"
          v-for="item in items"
          :key="item.id"
        > 
          <v-card class="mb-4" rounded="lg">
            <v-card-title>
              {{ item.product.title }}
            </v-card-title>

            <v-card-subtitle>
              Precio: ${{ item.product.price }}
            </v-card-subtitle>

            <v-card-text>
              Cantidad: {{ item.quantity }}
            </v-card-text>

            <v-card-actions>
              <v-btn
                color="red"
                variant="text"
                @click="remove(item.id)"
              >
                Quitar
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
      
      <!-- total -->
      <v-divider class="my-6"></v-divider>

      <div class="text-h6">
        Total: ${{ total }}
      </div>

      <v-btn color="primary" class="mt-4">
        Proceder al pago
      </v-btn>
    </div>
  </v-container>
</template>

<script>
import { useCartStore } from "@/stores/cartStore"
import { onMounted, ref, computed } from "vue"

export default {
  setup() {
    const store = useCartStore()
    const loading = ref(true)

    onMounted(async () => {
      await store.loadCart()
      loading.value = false
    })

    return {
      loading,
      items: store.items,
      total: computed(() => store.total),
      remove: store.removeFromCart
    }
  }
}
</script>
