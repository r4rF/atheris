<template>
  <div class="bg-grey-lighten-4 min-h-screen">
    <v-main>
      <v-container class="py-8 d-flex justify-center">

        <v-row
          class="bg-white rounded-xl elevation-3 pa-6"
          style="max-width: 420px;"
        >
          <!-- Título -->
          <div class="text-h5 font-weight-bold mb-6 text-center w-100">
            {{ isLogin ? 'Iniciar sesión' : 'Crear cuenta' }}
          </div>

          <!-- FORM -->
          <v-form class="w-100">

            <!-- Nombre -->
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

            <!-- Password -->
            <v-text-field
              v-model="form.password"
              label="Contraseña"
              type="password"
              variant="outlined"
              density="comfortable"
              class="mb-3"
            />

            <!-- Confirmación -->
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

            <!-- Cambio login / registro -->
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
    </v-main>
  </div>
</template>


<script>
import { supabase } from '@/supabase'
import router from '@/router'

export default {
  name: 'AuthView',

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

    async submit() {
      const { email, password } = this.form

      if (this.isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password
        })

        if (error) return alert('Login inválido')
        router.push('/')
      }

      else {
        if (this.form.password !== this.form.confirmPassword)
          return alert('Las contraseñas no coinciden')

        const { error } = await supabase.auth.signUp({
          email,
          password
        })

        if (error) return alert(error.message)

        alert('Cuenta creada 💙')
        this.isLogin = true
      }
    }
  }
}
</script>
<style scoped>
.min-h-screen{
  min-height:100vh;
}
</style>
