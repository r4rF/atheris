import { defineStore } from 'pinia'
import { supabase } from '@/supabase'

export const useCartStore = defineStore('cartStore', {
  state: () => ({
    items: []
  }),

  getters: {
    total(state) {
      return state.items.reduce((acc, item) =>
        acc + item.product.price * item.quantity
      , 0)
    }
  },

  actions: {

    async loadCart() {
      const { data: { user } } = await supabase.auth.getUser()

      if(!user) return // no logueado

      const { data, error } = await supabase
        .from('cart')
        .select('*, product:products(*)')
        .eq('user_id', user.id)

      if (!error) {
        this.items = data
      }
    },

    async add(product_id) {

      const { data: { user } } = await supabase.auth.getUser()
      if(!user) return

      await supabase.from('cart').insert({
        user_id: user.id,
        product_id
      })

      await this.loadCart()
    },

    async removeFromCart(id) {
      await supabase.from('cart').delete().eq('id', id)
      await this.loadCart()
    }
  }
})
