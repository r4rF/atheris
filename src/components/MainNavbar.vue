<template>
  <div>
    <!-- NAVBAR -->
    <v-app-bar flat height="72" color="white">
      <v-container class="d-flex align-center justify-space-between">

        <!-- Logo clickable -->
        <div 
          class="d-flex align-center user-select-none"
          style="cursor: pointer"
          @click="$router.push('/')"
        >
          <v-avatar size="32">
            <v-img
              src="https://play-lh.googleusercontent.com/a99td8prqsZuO9g3ejVnEKG-hDXIdeEptXMS00tkoMkK2xpmrS7sM0ix-3ZiA_dYw1s=w240-h480-rw"
              alt="Aetheris Logo"
              cover
            />
          </v-avatar>

          <span class="ms-3 text-h6 font-weight-bold">Aetheris</span>
        </div>

        <!-- Botón de menú -->
        <v-btn icon variant="text" class="ms-4" @click="drawer = !drawer">
          <v-icon>mdi-menu</v-icon>
        </v-btn>

        <!-- Buscador + Sugerencias -->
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

          <!-- SUGERENCIAS -->
          <v-card
            v-if="suggestions.length > 0"
            class="position-absolute w-100 mt-1"
            elevation="4"
            style="z-index: 10;"
          >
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

        <!-- Acciones -->
        <div class="d-flex align-center ga-3">
          <v-btn color="primary" variant="flat" @click="$router.push('/auth')">
            Login / Registro
          </v-btn>

          <v-btn icon @click="$router.push('/seller/products')">
            <v-icon>mdi-storefront-outline</v-icon>
          </v-btn>

          <v-btn icon>
            <v-icon>mdi-account-circle-outline</v-icon>
          </v-btn>
        </div>

      </v-container>
    </v-app-bar>

    <!-- DRAWER -->
    <v-navigation-drawer
      v-model="drawer"
      temporary
      location="left"
    >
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
import { useProductStore } from "@/stores/productStore"

export default {
  name: "MainNavbar",

  data() {
    return {
      drawer: false,
      search: "",
      suggestions: [],
      categories: [
        "Hombres",
        "Mujeres",
        "Niños",
        "Accesorios",
        "Calzado",
        "Ofertas",
        "Novedades"
      ]
    }
  },

  methods: {
    goCategory(cat) {
      this.$router.push("/category/" + cat)
      this.drawer = false
    },

    searchProducts() {
      if (!this.search.trim()) return
      this.$router.push(`/search?query=${encodeURIComponent(this.search)}`)
      this.suggestions = []
    },

    updateSuggestions() {
      const store = useProductStore()
      const q = this.search.toLowerCase()

      if (!q) {
        this.suggestions = []
        return
      }

      this.suggestions = store.getAllProducts
        .filter(p => p.title.toLowerCase().includes(q))
        .slice(0, 5)
    },

    hideSuggestions() {
      setTimeout(() => {
        this.suggestions = []
      }, 200)
    },

    goToProduct(id) {
      this.$router.push(`/product/${id}`)
      this.suggestions = []
    }
  }
}
</script>

<style>
.user-select-none {
  user-select: none;
}
</style>
