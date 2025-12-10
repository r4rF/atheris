<template>
  <div class="bg-grey-lighten-4 min-h-screen">

    <v-main>
      <v-container class="py-10">

        <h1 class="text-h5 font-weight-bold mb-6">
          Panel de administración
        </h1>

        <p class="text-body-1">
          Bienvenido administrador 👑
        </p>

        <v-divider class="my-6"></v-divider>

        <v-row dense>
          
          <v-col cols="12" md="6">
            <v-card class="pa-6" rounded="lg" elevation="2">
              <h3 class="text-h6 mb-2">Usuarios</h3>
              <p class="text-body-2 mb-4">
                Ver lista de usuarios y roles
              </p>
              <v-btn color="primary" @click="$router.push('/admin/users')">
                Ver usuarios
              </v-btn>
            </v-card>
          </v-col>

          <v-col cols="12" md="6">
            <v-card class="pa-6" rounded="lg" elevation="2">
              <h3 class="text-h6 mb-2">Productos</h3>
              <p class="text-body-2 mb-4">
                Modera o elimina contenido
              </p>
              <v-btn color="primary" @click="$router.push('/admin/products')">
                Moderar productos
              </v-btn>
            </v-card>
          </v-col>

        </v-row>

      </v-container>
    </v-main>

  </div>
</template>

<script>
export default {
  name: 'AdminDashboardView'
}
</script>

<style scoped>
.min-h-screen{
  min-height: 100vh;
}
</style>
