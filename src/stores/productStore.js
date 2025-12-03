import { defineStore } from 'pinia'
import { supabase } from '@/supabase'   // ← tu ruta real

export const useProductStore = defineStore('productStore', {
  state: () => ({
    products: []
  }),

  getters: {
    getAllProducts: (state) => state.products,
    activeProducts: (state) => state.products.filter(p => p.active)
  },

  actions: {

    // 🔥 1. Cargar productos desde Supabase
    async fetchProducts() {
      const { data, error } = await supabase
        .from("products")
        .select("*")

      if (error) {
        console.error("Error al cargar productos:", error)
        return
      }

      this.products = data
    },

    // 🔥 2. Crear producto
    async addProduct(product) {
      const { data, error } = await supabase
        .from("products")
        .insert([product])
        .select()

      if (error) {
        console.error("Error al agregar producto:", error)
        return
      }

      // Agrega el producto que devuelve Supabase
      this.products.push(data[0])
    },

    // 🔥 3. Obtener producto localmente
    getProductById(id) {
      return this.products.find(p => p.id === Number(id))
    },

    // 🔥 4. Activar / desactivar producto
    async toggleActive(id) {
      const product = this.getProductById(id)
      if (!product) return

      const newActive = !product.active

      const { error } = await supabase
        .from("products")
        .update({ active: newActive })
        .eq("id", id)

      if (error) {
        console.error("Error cambiando estado:", error)
        return
      }

      product.active = newActive
    },

    // 🔥 5. Eliminar producto
    async deleteProduct(id) {
      const { error } = await supabase
        .from("products")
        .delete()
        .eq("id", id)

      if (error) {
        console.error("Error eliminando producto:", error)
        return
      }

      this.products = this.products.filter(p => p.id !== id)
    }
  }
})
