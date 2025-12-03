<template>
  <div class="bg-grey-lighten-4 min-h-screen">
    <MainNavbar />

    <v-main>
      <v-container class="py-8">

        <div class="text-h5 font-weight-bold mb-6">Panel de vendedor</div>

        <v-row>
          <!-- Card: Mis productos -->
          <v-col cols="12" md="6">
            <v-card rounded="xl" class="pa-6" elevation="2">
              <div class="text-h6 mb-2">Mis productos</div>
              <div class="text-body-2 mb-4">
                Aquí puedes ver los productos que has publicado.
              </div>
              <v-btn
                color="primary"
                variant="flat"
                block
                @click="$router.push('/seller/products')"
              >
                Ver productos
              </v-btn>
            </v-card>
          </v-col>

          <!-- Card: Publicar -->
          <v-col cols="12" md="6">
            <v-card rounded="xl" class="pa-6" elevation="2">
              <div class="text-h6 mb-2">Publicar nuevo producto</div>
              <div class="text-body-2 mb-4">
                Agrega un nuevo producto al marketplace.
              </div>
              <v-btn
                color="primary"
                variant="flat"
                block
                @click="$router.push('/seller/new-product')"
              >
                Publicar producto
              </v-btn>
            </v-card>
          </v-col>
        </v-row>

      </v-container>

      <MainFooter />
    </v-main>
  </div>
</template>

<script>
import MainNavbar from '@/components/MainNavbar.vue'
import MainFooter from '@/components/MainFooter.vue'

export default {
  name: 'SellerDashboardView',
  components: { MainNavbar, MainFooter }
}
</script>
