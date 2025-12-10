<template>
  <v-container class="py-10" style="max-width:900px">

    <!-- LOADING -->
    <div v-if="loading">
      <v-progress-circular indeterminate color="primary"></v-progress-circular>
    </div>

    <!-- PERFIL -->
    <div v-else class="pa-8 rounded-lg elevation-1 d-flex align-center justify-space-between">

      <div class="d-flex align-center ga-6">

        <!-- AVATAR -->
        <v-avatar size="96">
          <v-icon size="96" v-if="!profile?.avatar_url">mdi-account-circle</v-icon>
          <v-img :src="profile.avatar_url" v-else></v-img>
        </v-avatar>

        <div>
          <h2 class="font-weight-bold text-h5">
            {{ profile.full_name || 'Sin nombre' }}
          </h2>

          <p class="text-body-2 grey--text">
            {{ profile.role || 'user' }}
          </p>

          <p class="mt-1" v-if="profile.country">
            🌎 {{ profile.country }}
          </p>

        </div>
      </div>

      <!-- BOTÓN EDITAR -->
      <v-btn color="primary" @click="$router.push('/profile/edit')">
        Editar perfil
      </v-btn>
    </div>

    <!-- INFO EXTRA -->
    <div class="pa-8 rounded-lg mt-6 elevation-1">

      <v-row>
        <v-col cols="12" md="6">
          <strong>Ciudad:</strong> {{ profile.city || '—' }}
        </v-col>

        <v-col cols="12" md="6">
          <strong>Teléfono:</strong> {{ profile.phone || '—' }}
        </v-col>

        <v-col cols="12" md="6">
          <strong>Fecha de nacimiento:</strong> {{ profile.birthdate || '—' }}
        </v-col>

        <v-col cols="12" md="6">
          <strong>Bio:</strong> {{ profile.bio || '—' }}
        </v-col>
      </v-row>

    </div>

  </v-container>
</template>

<script>
import { supabase } from '@/supabase'
import { ref, onMounted } from 'vue'

export default{
  name:'ProfileView',

  setup(){

    const loading = ref(true)
    const profile = ref({})

    onMounted(async ()=>{
      const { data: { user } } = await supabase.auth.getUser()
      if(!user){
        loading.value = false
        return
      }

      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id',user.id)
        .single()

      profile.value = data
      loading.value=false
    })

    return { profile, loading }
  }
}
</script>
