import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '@/supabase'

export const useWishlistStore = defineStore('wishlist', () => {
  const items = ref([])
  const userId = ref(null)

  async function load() {
    const { data: { session } } = await supabase.auth.getSession()
    userId.value = session?.user?.id

    if (!userId.value) return

    const { data, error } = await supabase
      .from('wishlist')
      .select('*')
      .eq('user_id', userId.value)

    if (data) {
      items.value = data.map(r => r.product_id)
    }
  }

  async function toggle(productId) {
   if (!userId.value) {
  await load()   // intenta cargar otra vez

  if(!userId.value) {
    alert("Inicia sesión para usar wishlist")
    return
  }
}

    const exists = items.value.includes(productId)

    if (exists) {
      await supabase
        .from('wishlist')
        .delete()
        .eq('user_id', userId.value)
        .eq('product_id', productId)

      items.value = items.value.filter(id => id !== productId)
    } else {
      await supabase
        .from('wishlist')
        .insert({
          user_id: userId.value,
          product_id: productId
        })

      items.value.push(productId)
    }
  }

  function isFav(id) {
    return items.value.includes(id)
  }

  return { items, toggle, isFav, load }
})
