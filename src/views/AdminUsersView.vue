<template>
  <v-container class="py-10">
    <h2 class="text-h5 mb-6">Usuarios</h2>

    <v-data-table
      :headers="headers"
      :items="users"
      class="elevation-2 rounded-lg"
    />

  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '@/supabase'

const users = ref([])

const headers = [
  { title: 'ID', key: 'id' },
  { title: 'Email', key: 'email' },
  { title: 'Rol', key: 'role' }
]

onMounted(async () => {
  const { data } = await supabase
    .from('profiles')
    .select('id, role')

  const userAuth = await supabase
    .from('auth.users')
    .select('email, id')

  // combinarlos luego
  users.value = (data || []).map(p => ({
    id: p.id,
    role: p.role
  }))
})
</script>
