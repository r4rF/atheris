<template>
  <div class="bg-grey-lighten-4 min-h-screen">

    <!-- NAVBAR -->
    <MainNavbar />

    <v-main>
      <v-container class="py-10">

        <!-- TÍTULO -->
        <div class="mb-6">
          <h2 class="text-h5 font-weight-bold">
            Resultados para: 
            <span class="text-primary">"{{ query }}"</span>
          </h2>

          <p class="text-body-2 text-grey-darken-1 mt-1">
            Se encontraron {{ filteredProducts.length }} resultados
          </p>
        </div>

        <!-- RESULTADOS -->
        <v-row dense>
          <v-col
            v-for="p in filteredProducts"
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

        <!-- SIN RESULTADOS -->
        <div
          v-if="filteredProducts.length === 0"
          class="text-center text-grey-darken-1 mt-16"
        >
          <v-icon size="64" color="grey-darken-1">mdi-magnify-close</v-icon>
          <div class="text-h6 mt-4">No se encontraron productos</div>
          <p class="text-body-2 mt-1">
            Intenta buscar algo diferente.
          </p>
        </div>

      </v-container>
    </v-main>

    <!-- FOOTER -->
    <MainFooter />
  </div>
</template>

<script>
import { useRoute } from "vue-router";
import { computed } from "vue";
import { useProductStore } from "@/stores/productStore";

import MainNavbar from "@/components/MainNavbar.vue";
import MainFooter from "@/components/MainFooter.vue";
import ProductCard from "@/components/ProductCard.vue";

export default {
  components: { MainNavbar, MainFooter, ProductCard },

  setup() {
    const route = useRoute();
    const store = useProductStore();

    const query = computed(() => route.query.query || "");

    const filteredProducts = computed(() => {
      return store.getAllProducts.filter((p) =>
        p.title.toLowerCase().includes(query.value.toLowerCase())
      );
    });

    return { query, filteredProducts };
  }
};
</script>
