<template>
  <div class="bg-grey-lighten-4 min-h-screen">
    <MainNavbar />

    <v-main>
      <v-container class="py-8 d-flex justify-center">
        <v-row
          class="bg-white rounded-xl elevation-3 pa-6"
          style="max-width: 420px;"
        >
          <!-- Título dinámico -->
          <div class="text-h5 font-weight-bold mb-6 text-center w-100">
            {{ isLogin ? 'Iniciar sesión' : 'Crear cuenta' }}
          </div>

          <!-- Formulario -->
          <v-form class="w-100">
            
            <!-- Nombre (solo registro) -->
            <v-text-field
              v-if="!isLogin"
              v-model="form.name"
              label="Nombre completo"
              variant="outlined"
              density="comfortable"
              class="mb-3"
            />

            <!-- Email -->
            <v-text-field
              v-model="form.email"
              label="Email"
              type="email"
              variant="outlined"
              density="comfortable"
              class="mb-3"
            />

            <!-- Contraseña -->
            <v-text-field
              v-model="form.password"
              label="Contraseña"
              type="password"
              variant="outlined"
              density="comfortable"
              class="mb-3"
            />

            <!-- Confirmación (solo registro) -->
            <v-text-field
              v-if="!isLogin"
              v-model="form.confirmPassword"
              label="Confirmar contraseña"
              type="password"
              variant="outlined"
              density="comfortable"
              class="mb-4"
            />

            <!-- Botón principal -->
            <v-btn
              color="primary"
              variant="flat"
              block
              @click="submit"
            >
              {{ isLogin ? 'Entrar' : 'Registrarme' }}
            </v-btn>

            <!-- Cambiar entre login y registro -->
            <div class="text-center mt-4">
              <span class="text-body-2">
                {{ isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?' }}
              </span>

              <v-btn
                variant="text"
                color="primary"
                class="text-body-2"
                @click="toggleMode"
              >
                {{ isLogin ? 'Crear cuenta' : 'Iniciar sesión' }}
              </v-btn>
            </div>

          </v-form>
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
  name: 'AuthView',
  components: { MainNavbar, MainFooter },

  data() {
    return {
      isLogin: true,
      
      form: {
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
      }
    }
  },

  methods: {
    toggleMode() {
      this.isLogin = !this.isLogin
    },

    submit() {
      if (this.isLogin) {
        console.log('Iniciando sesión con:', this.form.email, this.form.password)
      } else {
        console.log('Registrando usuario:', this.form)
      }
    }
  }
}
</script>
