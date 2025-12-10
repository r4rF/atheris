<template>
  <v-container class="pt-10" style="max-width: 900px">

    <h2 class="text-h5 font-weight-bold mb-6">Editar Perfil</h2>

    <v-card class="pa-8">

      <!-- AVATAR -->
      <div class="avatar-container">
        <div class="avatar" @click="selectImage">

          <v-avatar size="120">
            <v-img
              :src="previewUrl || form.avatar_url || defaultAvatar"
              cover
            />
          </v-avatar>

          <div class="overlay">
            <v-icon size="32">mdi-camera-plus</v-icon>
          </div>

          <input
            ref="fileInput"
            type="file"
            accept="image/*"
            @change="handleFile"
            style="display:none"
          />
        </div>

        <div v-if="previewUrl || form.avatar_url" class="delete-btn">
          <v-btn icon color="red" @click="removeAvatar">
            <v-icon>mdi-delete</v-icon>
          </v-btn>
        </div>
      </div>

      <!-- FORM -->
      <v-form @submit.prevent="save">
        <v-row>

          <v-col cols="12" md="6">
            <v-text-field label="Nombre" v-model="form.full_name"/>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field label="Apellido" v-model="form.last_name"/>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field label="Teléfono" v-model="form.phone"/>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field label="Email" v-model="email" disabled/>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field label="Ciudad" v-model="form.city"/>
          </v-col>

          <v-col cols="12" md="6">
            <v-select label="País" :items="countries" v-model="form.country"/>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field label="Provincia" v-model="form.province"/>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field label="Dirección" v-model="form.address"/>
          </v-col>

          <v-col cols="12" md="6">
            <v-select 
              label="Género"
              :items="['Hombre','Mujer','Otro']"
              v-model="form.gender"
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-select 
              label="Tipo Documento"
              :items="['Cédula','Pasaporte']"
              v-model="form.document_type"
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field label="Número Documento" v-model="form.document_number"/>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field type="date" label="Fecha Nacimiento" v-model="form.birthday"/>
          </v-col>

          <v-col cols="12">
            <v-textarea label="Bio" rows="4" v-model="form.bio"/>
          </v-col>

        </v-row>

        <v-btn color="primary" type="submit" class="mt-6">
          Guardar cambios
        </v-btn>

      </v-form>

    </v-card>
  </v-container>
</template>


<script>
import { supabase } from '@/supabase'
import { ref, onMounted } from 'vue'

export default {
  setup() {

    const form = ref({})
    const email = ref('')
    const previewUrl = ref(null)

    const defaultAvatar = '/default-avatar.png'

    const fileInput = ref(null)

    const countries = [
      'Panamá','Costa Rica','México','Colombia','Argentina'
    ]

    onMounted(load)

    async function load(){
      const { data:{ session } } = await supabase.auth.getSession()

      email.value = session.user.email

      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single()

      form.value = data ?? {}
    }

    async function save(){
      await supabase
        .from('profiles')
        .update(form.value)
        .eq('id', form.value.id)

      alert('Guardado!')
    }

    function selectImage(){
      fileInput.value.click()
    }

    function handleFile(e){
      const file = e.target.files[0]
      const reader = new FileReader()
      reader.onload = () =>{
        previewUrl.value = reader.result
      }
      reader.readAsDataURL(file)
    }

    function removeAvatar(){
      previewUrl.value = null
      form.value.avatar_url = null
    }

    return {
      form, email, defaultAvatar,
      save, previewUrl,
      selectImage, handleFile, fileInput,
      removeAvatar, countries,
    }
  }
}
</script>

<style scoped>
.avatar-container{
  text-align: center;
  margin-bottom: 20px;
}

.avatar{
  position: relative;
  display: inline-block;
  cursor: pointer;
}

.overlay{
  position: absolute;
  bottom: 0;
  right: 0;
  background: #fff;
  padding: 6px;
  border-radius: 50%;
}

.delete-btn{
  margin-top: 8px;
}
</style>
