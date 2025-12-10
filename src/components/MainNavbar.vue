<template>
  <div>
    <v-app-bar flat height="72" color="white">
      <v-container class="d-flex align-center justify-space-between">

        <!-- MENU -->
        <v-btn icon variant="text" class="ms-4" @click="drawer = !drawer">
          <v-icon>mdi-menu</v-icon>
        </v-btn>

        <!-- LOGO -->
        <div class="d-flex align-center user-select-none"
          style="cursor: pointer"
          @click="$router.push('/')"
        >
          <v-avatar size="32">
            <v-img
              src="https://play-lh.googleusercontent.com/a99td8prqsZuO9g3ejVnEKG-hDXIdeEptXMS00tkoMkK2xpmrS7sM0ix-3ZiA_dYw1s=w240-h480-rw"
              cover
            />
          </v-avatar>

          <span class="ms-3 text-h6 font-weight-bold">Aetheris</span>
        </div>

        <!-- BUSCADOR -->
        <div style="position: relative" class="mx-8 flex-grow-1">
          <v-text-field
            v-model="search"
            density="comfortable"
            variant="outlined"
            rounded="pill"
            hide-details
            prepend-inner-icon="mdi-magnify"
            placeholder="Buscar productos..."
            @keyup.enter="searchProducts"
            @input="updateSuggestions"
            @focus="updateSuggestions"
            @blur="hideSuggestions"
          />

          <v-card v-if="suggestions.length > 0"
                  class="position-absolute w-100 mt-1"
                  elevation="4"
                  style="z-index: 10;">
            <v-list>
              <v-list-item
                v-for="s in suggestions"
                :key="s.id"
                @mousedown="goToProduct(s.id)"
              >
                <v-list-item-title>{{ s.title }}</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-card>
        </div>

        <!-- ACCIONES -->
        <div class="d-flex align-center ga-3">

          <template v-if="!user">
            <v-btn color="primary" @click="$router.push('/auth')">
              Login / Registro
            </v-btn>
          </template>

          <template v-else>
            <v-btn icon @click="$router.push('/wishlist')">
              <v-icon>mdi-heart-outline</v-icon>
            </v-btn>

            <v-btn icon v-if="role==='admin'" @click="$router.push('/admin')">
              <v-icon>mdi-key-outline</v-icon>
            </v-btn>

            <v-btn icon v-else-if="role==='seller'" @click="$router.push('/seller/products')">
              <v-icon>mdi-storefront-outline</v-icon>
            </v-btn>

            <v-btn icon v-else @click="$router.push('/cart')">
              <v-icon>mdi-cart-outline</v-icon>
            </v-btn>

            <!-- PERFIL -->
            <v-menu>
              <template #activator="{ props }">
                <v-btn icon v-bind="props">
                  <v-avatar size="32">
                    <v-icon>mdi-account-circle-outline</v-icon>
                  </v-avatar>
                </v-btn>
              </template>

              <v-list>
                <v-list-item @click="$router.push('/profile')">
                  <v-list-item-title>Mi Perfil</v-list-item-title>
                </v-list-item>

                <v-list-item @click="$router.push('/wishlist')">
                  <v-list-item-title>Mi Wishlist</v-list-item-title>
                </v-list-item>

                <v-divider></v-divider>

                <v-list-item>
                  <v-list-item-title class="text-red" @click="logout">
                    Cerrar sesión
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>

          </template>
        </div>
      </v-container>
    </v-app-bar>

    <!-- DRAWER -->
    <v-navigation-drawer v-model="drawer" temporary>
      <v-list>
        <v-list-subheader>Categorías</v-list-subheader>

        <v-list-item
          v-for="cat in categories"
          :key="cat"
          @click="goCategory(cat)"
        >
          <v-list-item-title>{{ cat }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

  </div>
</template>


<script>
import {ref, onMounted, computed} from 'vue'
import {supabase} from '@/supabase'
import { useProductStore } from '@/stores/productStore'
import { useAuthStore } from '@/stores/authStore'

// 🚨 IMPORTANTE
import { useRouter } from 'vue-router'

export default{
  name:"MainNavbar",
 
  setup(){

    const drawer = ref(false)
    const search = ref('')
    const suggestions = ref([])
    const user = ref(null)

    const router = useRouter() // ⬅️ ahora sí

    const store = useProductStore()
    const auth = useAuthStore()
   
    const role = computed(()=> auth.role || "user")

    onMounted(async()=>{
      const {data:{session}} = await supabase.auth.getSession()
      user.value = session?.user ?? null
      await auth.loadUser()
    })

    async function logout(){
      await supabase.auth.signOut()
      user.value = null
      auth.$reset()
    }

    function updateSuggestions(){
      const q = search.value.toLowerCase()
      if(!q) return suggestions.value=[]
      suggestions.value = store.getAllProducts
        .filter(p=>p.title.toLowerCase().includes(q))
        .slice(0,5)
    }

    function hideSuggestions(){
      setTimeout(()=> suggestions.value=[],150)
    }

    function searchProducts(){
      if(!search.value.trim()) return
      router.push(`/search?query=${encodeURIComponent(search.value)}`)
      search.value=""
    }

    function goCategory(cat){
      router.push(`/category/${cat}`)
    }

    function goToProduct(id){
      router.push(`/product/${id}`)
    }

    return{
      drawer,
      search,
      suggestions,
      user,
      role,
      logout,
      updateSuggestions,
      hideSuggestions,
      searchProducts,
      goCategory,
      goToProduct
    }
  },

  data(){
    return{
      categories:[
        "Hombres","Mujeres","Niños","Accesorios",
        "Calzado","Ofertas","Novedades"
      ]
    }
  }
}
</script>
