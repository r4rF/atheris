// src/stores/authStore.js
import { defineStore } from 'pinia'
import { supabase } from '@/supabase'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    role: 'user'
  }),

  actions: {
    async loadUser() {
      const { data: { user } } = await supabase.auth.getUser()
      this.user = user

      if (!user) {
        this.role = "guest"
        return
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      this.role = profile?.role || 'user'
    }
  }
})
