<template>
  <v-footer color="gray900" class="mt-12">
    <v-container class="py-8">
      <v-row>
        <v-col cols="12" md="4" class="mb-4 mb-md-0">
          <h4 class="text-h6 text-white mb-2">Marketplace</h4>
          <p class="text-body-2 text-grey-lighten-2 mb-0">
            Compra y vende productos de forma simple y segura.
          </p>
        </v-col>

        <v-col cols="12" md="4" class="mb-4 mb-md-0">
          <h4 class="text-subtitle-1 text-white mb-2">Ayuda</h4>
          <p class="text-body-2 text-grey-lighten-2 mb-1">Preguntas frecuentes</p>
          <p class="text-body-2 text-grey-lighten-2 mb-1">Soporte</p>
          <p class="text-body-2 text-grey-lighten-2 mb-0">Política de privacidad</p>
        </v-col>

        <v-col cols="12" md="4">
          <h4 class="text-subtitle-1 text-white mb-2">Cuenta</h4>
          <p class="text-body-2 text-grey-lighten-2 mb-1">Mi perfil</p>
          <p class="text-body-2 text-grey-lighten-2 mb-1">Mis pedidos</p>
          <p class="text-body-2 text-grey-lighten-2 mb-0">Vender</p>
        </v-col>
      </v-row>

      <v-divider class="my-4" color="grey-darken-3" />

      <div class="text-caption text-grey-lighten-1 text-center">
        © {{ year }} Aetheris · Proyecto universitario
      </div>
    </v-container>
  </v-footer>
</template>

<script>
export default {
  name: 'MainFooter',
  computed: {
    year () {
      return new Date().getFullYear()
    }
  }
}
</script>