<template>
  <div class="bg-grey-lighten-4 min-h-screen">
    <MainNavbar />

    <v-main>
      <v-container class="py-6">

        <!-- Encabezado -->
        <div class="d-flex justify-space-between align-center mb-4">
          <div class="text-h6 font-weight-bold">Mis publicaciones</div>

          <v-btn
            color="primary"
            variant="flat"
            @click="$router.push('/seller/new-product')"
          >
            Agregar producto
          </v-btn>
        </div>

        <!-- Tabla -->
        <v-table elevation="1" rounded="lg">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Precio</th>
              <th>Categoría</th>
              <th>Estado</th>
              <th class="text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="p in products" :key="p.id">
              <td>{{ p.title }}</td>
              <td>${{ p.price }}</td>
              <td>{{ p.category }}</td>

              <!-- Estado con chip -->
              <td>
                <v-chip
                  class="ma-1"
                  :color="p.active ? 'green' : 'red'"
                  text-color="white"
                  size="small"
                >
                  {{ p.active ? 'Activo' : 'Inactivo' }}
                </v-chip>
              </td>

              <!-- Acciones: SWITCH + BORRAR -->
              <td class="text-center">
                <div class="d-flex justify-center align-center ga-4">

                  <!-- 🔵 Switch bonito -->
                  <v-switch
                    inset
                    color="primary"
                    hide-details
                    v-model="p.active"
                    @change="toggle(p.id)"
                  ></v-switch>

                  <!-- 🗑 Botón de borrar bonito -->
                  <v-btn
                    icon
                    size="small"
                    color="red"
                    variant="tonal"
                    @click="confirmDelete(p)"
                  >
                    <v-icon>mdi-delete-outline</v-icon>
                  </v-btn>

                </div>
              </td>
            </tr>
          </tbody>
        </v-table>

        <div v-if="products.length === 0" class="text-center mt-4 text-grey">
          No has publicado nada aún.
        </div>

      </v-container>

      <MainFooter />
    </v-main>

    <!-- 🗑 Diálogo de confirmación -->
    <v-dialog v-model="deleteDialog" max-width="400">
      <v-card>
        <v-card-title class="text-h6">
          ¿Eliminar "{{ toDelete?.title }}"?
        </v-card-title>

        <v-card-text>
          Esta acción no se puede deshacer. ¿Seguro que quieres borrar este producto?
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn variant="text" @click="deleteDialog = false">Cancelar</v-btn>

          <v-btn
            color="red"
            variant="flat"
            @click="removeConfirmed"
          >
            Borrar
          </v-btn>

        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import MainNavbar from '@/components/MainNavbar.vue'
import MainFooter from '@/components/MainFooter.vue'
import { useProductStore } from '@/stores/productStore'
import { ref } from 'vue'

export default {
  name: 'SellerProductsView',

  components: {
    MainNavbar,
    MainFooter
  },

  setup() {
    const store = useProductStore()

    const deleteDialog = ref(false)
    const toDelete = ref(null)

    const toggle = (id) => {
      store.toggleActive(id)
    }

    const confirmDelete = (product) => {
      toDelete.value = product
      deleteDialog.value = true
    }

    const removeConfirmed = () => {
      store.deleteProduct(toDelete.value.id)
      deleteDialog.value = false
    }

    return {
      products: store.getAllProducts,
      toggle,
      confirmDelete,
      removeConfirmed,
      deleteDialog,
      toDelete
    }
  }
}
</script>
