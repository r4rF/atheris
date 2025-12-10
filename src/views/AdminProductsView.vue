<template>
  <v-container class="py-10">
    <h2 class="text-h5 mb-6">Productos (admin)</h2>

    <v-alert
      type="info"
      variant="tonal"
      class="mb-4"
    >
      Aquí ves los productos de todo el marketplace.  
      Más adelante podemos agregar botones para desactivar o borrar productos.
    </v-alert>

    <v-data-table
      :headers="headers"
      :items="products"
      :loading="loading"
      class="elevation-2 rounded-lg"
      item-key="id"
    >
      <template #item.active="{ item }">
        <v-chip :color="item.active ? 'green' : 'red'" size="small">
          {{ item.active ? 'Activo' : 'Inactivo' }}
        </v-chip>
      </template>
    </v-data-table>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '@/supabase'

const products = ref([])
const loading = ref(false)

const headers = [
  { title: 'ID',        key: 'id' },
  { title: 'Título',    key: 'title' },
  { title: 'Precio',    key: 'price' },
  { title: 'Categoría', key: 'category' },
  { title: 'Activo',    key: 'active' },
  { title: 'Creador',   key: 'created_by' }
]

onMounted(async () => {
  loading.value = true

  const { data, error } = await supabase
    .from('products')
    .select('id, title, price, category, active, created_by')
    .order('id', { ascending: false })

  if (!error && data) {
    products.value = data
  }

  loading.value = false
})
</script>
