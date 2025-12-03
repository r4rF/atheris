import { defineStore } from 'pinia'

export const useUserStore = defineStore('userStore', {
  state: () => ({
    user: null, // usuario logueado
  }),

  getters: {
    isLogged: (state) => !!state.user
  },

  actions: {
    login(email, password) {
      // Simulación de login
      if (email === '' || password === '') {
        throw new Error('Debes llenar todos los campos')
      }

      this.user = {
        name: 'Usuario',
        email
      }
    },

    register(name, email, password) {
      if (!name || !email || !password) {
        throw new Error('Todos los campos son obligatorios')
      }

      this.user = {
        name,
        email
      }
    },

    logout() {
      this.user = null
    }
  }
})
