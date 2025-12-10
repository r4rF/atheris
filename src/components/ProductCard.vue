<template>
  <v-card class="rounded-lg" elevation="2" max-width="250">

    <!-- Imagen -->
    <v-img
      :src="image"
      height="180"
      class="rounded-lg"
      cover
    ></v-img>

    <!-- ❤️ WISHLIST -->
    <v-btn
      icon
      class="position-absolute mt-2 mr-2"
      style="right: 0; top: 0"
      @click.stop="toggleFav"
    >
      <v-icon :color="isFav ? 'red' : ''">
        {{ isFav ? 'mdi-heart' : 'mdi-heart-outline' }}
      </v-icon>
    </v-btn>

    <v-card-text>
      <div class="text-body-1 font-weight-medium mb-1">
        {{ title }}
      </div>

      <div class="text-caption text-grey-darken-1 mb-2">
        {{ category }}
      </div>

      <div class="text-subtitle-1 font-weight-bold mb-3">
        $ {{ price }}
      </div>

      <v-btn
        variant="outlined"
        color="primary"
        block
        @click="goToProduct"
      >
        Ver más
      </v-btn>
    </v-card-text>
  </v-card>
</template>


<script>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useWishlistStore } from '@/stores/wishlistStore'

export default {
  name: 'ProductCard',

  props: {
    id: {
      type: [String, Number],
      required: true
    },
    title: String,
    price: [String, Number],
    category: String,
    image: String
  },

  setup(props) {
    const router = useRouter()
    const wishlist = useWishlistStore()

    // si está en wishlist = true
    const isFav = computed(() => wishlist.isFav(props.id))

    // toggle real ❤️
    function toggleFav(){
      wishlist.toggle(props.id)  // 👈 tu toggle SOLO recibe id
    }

    function goToProduct(){
      router.push(`/product/${props.id}`)
    }

    return {
      isFav,
      toggleFav,
      goToProduct
    }
  }
}
</script>
