<template>
  <NuxtLayout name="default">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
      <!-- Grande carte englobante -->
      <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8 lg:pr-0">
        <!-- Stepper -->
        <Stepper :current-step="1" />

        <!-- Grille principale : Formulaire + Prévisualisation -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-0 mt-4 sm:mt-6 lg:mt-8">
          <!-- Formulaire à gauche -->
          <div class="lg:pr-12">
            <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
              {{ $t('signup.step1.title') }}
            </h2>

            <UForm :state="formState" @submit="onSubmit" class="space-y-6">
           
              <!-- Photo de profil -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-3">
                {{ $t('signup.step1.profilePhoto') }}
              </label>
              
              <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <UAvatar 
                  :alt="displayName"
                  :text="store.userInitials"
                  size="3xl"
                  :src="store.userProfile.profilePhoto || undefined"
                  class="w-20 h-20 ring-4 ring-white shadow-lg"
                />
                
                <div class="flex flex-col gap-2 w-full sm:w-auto">
                  <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <UButton 
                      icon="i-heroicons-arrow-up-tray"
                      :label="store.hasProfilePhoto ? $t('signup.step1.modifyPhoto') : $t('signup.step1.addPhoto')"
                      variant="outline"
                      size="sm"
                      color="neutral"
                      @click="handlePhotoUpload"
                      class="w-full sm:w-auto"
                    />
                    <UButton 
                      :label="$t('signup.step1.deletePhoto')"
                      variant="outline"
                      size="sm"
                      color="neutral"
                      :disabled="!store.hasProfilePhoto"
                      @click="handlePhotoDelete"
                      class="w-full sm:w-auto"
                    />
                  </div>
                  
                  <p class="text-xs text-gray-400">
                    {{ $t('signup.step1.fileFormat') }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Prénom -->
            <UFormField :label="$t('signup.step1.firstName')" name="firstName">
              <UInput 
                v-model="formState.firstName" 
                size="lg"
                placeholder="Alain"
                class="w-full"
              />
            </UFormField>

            <!-- Nom -->
            <UFormField :label="$t('signup.step1.lastName')" name="lastName">
              <UInput 
                v-model="formState.lastName" 
                size="lg"
                placeholder="Provist"
                class="w-full"
              />
            </UFormField>

            <!-- Adresse mail -->
            <UFormField :label="$t('signup.step1.email')" name="email">
              <UInput 
                v-model="formState.email" 
                type="email"
                size="lg"
                icon="i-heroicons-envelope"
                placeholder="alain.provist@peugeot.com"
                class="w-full"
              />
            </UFormField>

            <!-- Bouton Continuer -->
            <UButton 
              color="secondary"
              type="submit"
              size="xl"
              block
              :label="$t('signup.step1.continue')"
              class="mt-8"
              :disabled="!isFormValid"
            />
          </UForm>
          </div>

          <!-- Prévisualisation à droite (desktop uniquement) -->
          <div class="hidden lg:block h-full">
            <Preview 
              :user-profile="store.userProfile"
              :workspace="store.workspace"
            />
          </div>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import { useSignupStore } from '~/composables/useSignupStore'

const store = useSignupStore()
const router = useRouter()
const { t } = useI18n()

// État du formulaire
const formState = reactive({
  firstName: store.userProfile.firstName || '',
  lastName: store.userProfile.lastName || '',
  email: store.userProfile.email || ''
})

// Mise à jour du store en temps réel
watch(formState, (newValue) => {
  store.updateUserProfile({
    firstName: newValue.firstName,
    lastName: newValue.lastName,
    email: newValue.email
  })
}, { deep: true })

// Validation du formulaire
const isFormValid = computed(() => {
  return formState.firstName.trim() !== '' && formState.lastName.trim() !== ''
})

const displayName = computed(() => {
  if (formState.firstName && formState.lastName) {
    return `${formState.firstName} ${formState.lastName}`
  }
  return 'User'
})

// Simulation du téléversement de photo
const handlePhotoUpload = () => {
  // Créer un input file invisible
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/png, image/jpeg, image/jpg'
  input.onchange = (e: Event) => {
    const target = e.target as HTMLInputElement
    const file = target.files?.[0]
    if (file) {
      // Vérifier la taille (max 5Mo)
      if (file.size > 5 * 1024 * 1024) {
        alert('La taille de l\'image ne doit pas dépasser 5Mo')
        return
      }
      // Créer une URL locale pour l'image
      const imageUrl = URL.createObjectURL(file)
      store.updateUserProfile({ profilePhoto: imageUrl })
    }
  }
  input.click()
}

const handlePhotoDelete = () => {
  store.removeProfilePhoto()
}

const onSubmit = () => {
  if (isFormValid.value) {
    store.setCurrentStep(2)
    router.push('/signup/step-2')
  }
}
</script>
