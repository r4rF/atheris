<template>
  <div class="bg-grey-lighten-4 min-h-screen">
    <MainNavbar />

    <v-container class="py-10">
      <v-row justify="center">
        <v-col cols="12" md="10">
          <h2 class="text-h5 font-weight-bold mb-6 text-center">Publicar producto</h2>

          <v-row>
            <!-- ---------------------- FORMULARIO ---------------------- -->
            <v-col cols="12" md="5">
              <v-sheet rounded="lg" class="pa-6">

                <!-- IMAGEN (URL o archivo) -->
                <v-file-input
                  v-model="file"
                  label="Subir imagen"
                  accept="image/*"
                  prepend-icon="mdi-image"
                  @change="handleFile"
                ></v-file-input>

                <v-text-field
                  v-model="form.imageUrl"
                  label="URL de imagen"
                  placeholder="https://imagen.com/producto.jpg"
                  prepend-inner-icon="mdi-link"
                  @input="updatePreview"
                ></v-text-field>

                <!-- TÍTULO -->
                <v-text-field
                  v-model="form.title"
                  label="Título"
                  @input="updatePreview"
                ></v-text-field>

                <!-- DESCRIPCIÓN -->
                <v-textarea
                  v-model="form.description"
                  label="Descripción"
                  rows="3"
                  @input="updatePreview"
                ></v-textarea>

                <!-- PRECIO -->
                <v-text-field
                  v-model.number="form.price"
                  label="Precio (USD)"
                  type="number"
                  min="1"
                  max="50000"
                  @input="validatePrice"
                ></v-text-field>

                <!-- CATEGORÍA -->
                <v-select
                  v-model="form.category"
                  label="Categoría"
                  :items="categories"
                  @change="updatePreview"
                ></v-select>

                <!-- BOTÓN PUBLICAR -->
                <v-btn
                  class="mt-4"
                  color="primary"
                  block
                  @click="submitProduct"
                >
                  Publicar producto
                </v-btn>
              </v-sheet>
            </v-col>

            <!-- ---------------------- PREVIEW ---------------------- -->
            <v-col cols="12" md="7">
              <v-sheet rounded="lg" class="pa-6">
                <h3 class="text-h6 mb-4">Vista previa</h3>

                <v-card elevation="2">
                  <v-img
                    :src="preview.image"
                    height="260"
                    cover
                  ></v-img>

                  <v-card-text>
                    <div class="text-h6">{{ preview.title || 'Título del producto' }}</div>
                    <div class="text-body-2 text-grey-darken-1 mb-2">
                      {{ preview.category || 'Categoría' }}
                    </div>
                    <div class="text-subtitle-1 font-weight-bold mb-2">
                      {{ preview.price ? `$${preview.price}` : '$0' }}
                    </div>
                    <div class="text-body-2">
                      {{ preview.description || 'Descripción del producto...' }}
                    </div>
                  </v-card-text>
                </v-card>
              </v-sheet>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import MainNavbar from '@/components/MainNavbar.vue'
import { useProductStore } from '@/stores/productStore'

export default {
  name: 'NewProductView',
  components: { MainNavbar },

  data() {
    return {
      file: null,
      categories: ['Tecnología', 'Accesorios', 'Ropa', 'Hogar', 'Otros'],

      form: {
        title: '',
        description: '',
        price: null,
        category: '',
        imageUrl: ''
      },

      preview: {
        title: '',
        description: '',
        price: null,
        category: '',
        image: ''
      }
    }
  },

  methods: {
    updatePreview() {
      this.preview = { ...this.form, image: this.getImageSource() }
    },

    getImageSource() {
      if (this.file) return URL.createObjectURL(this.file)
      if (this.form.imageUrl) return this.form.imageUrl
      return 'https://via.placeholder.com/600x400?text=Previsualización'
    },

    handleFile() {
      this.updatePreview()
    },

    validatePrice() {
      if (this.form.price < 1) this.form.price = 1
      if (this.form.price > 50000) this.form.price = 50000
      this.updatePreview()
    },

    submitProduct() {
      const store = useProductStore()

      const product = {
        title: this.form.title,
        description: this.form.description,
        price: this.form.price,
        category: this.form.category,
        image: this.getImageSource()
      }

      store.addProduct(product)

      this.$router.push('/seller/products')
    }
  },

  mounted() {
    this.updatePreview()
  }
}
</script>

<style scoped>
.min-h-screen {
  min-height: 100vh;
}
</style>
