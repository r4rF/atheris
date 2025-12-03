<template>
  <v-card class="rounded-lg" elevation="2" max-width="250">
    <v-img :src="image" height="180" class="rounded-lg" cover></v-img>

    <v-card-text>
      <div class="text-body-1 font-weight-medium mb-1">
        {{ title }}
      </div>

      <div class="text-caption text-grey-darken-1 mb-2">
        {{ category }}
      </div>

      <div class="text-subtitle-1 font-weight-bold mb-3">
        {{ price }}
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
export default {
  name: 'ProductCard',
  props: {
    id: {
      type: [String, Number],
      required: true
    },
    title: String,
    price: String,
    category: String,
    image: String
  },
  methods: {
    goToProduct () {
      this.$router.push({
        name: 'product',
        params: { id: this.id }
      })
    }
  }
}
</script>