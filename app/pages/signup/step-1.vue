<template>
  <NuxtLayout name="default">
    <div class="max-w-6xl mx-auto px-8 py-8">
      <!-- Grande carte englobante -->
      <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 pr-0">
        <!-- Stepper -->
        <Stepper :current-step="1" />

        <!-- Grille principale : Formulaire + Prévisualisation -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-0 mt-8">
          <!-- Formulaire à gauche -->
          <div class="pr-12">
            <h2 class="text-3xl font-bold text-gray-900 mb-8">
              {{ $t('signup.step1.title') }}
            </h2>

            <UForm :state="formState" @submit="onSubmit" class="space-y-6">
           
              <!-- Photo de profil -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-3">
                {{ $t('signup.step1.profilePhoto') }}
              </label>
              
              <div class="flex items-center gap-4">
                <UAvatar 
                  :alt="displayName"
                  :text="store.userInitials"
                  size="3xl"
                  :src="store.userProfile.profilePhoto || undefined"
                  class="w-20 h-20 ring-4 ring-white shadow-lg"
                />
                
                <div class="flex flex-col gap-2">
                  <div class="flex items-center gap-2">
                    <UButton 
                      icon="i-heroicons-arrow-up-tray"
                      :label="store.hasProfilePhoto ? $t('signup.step1.modifyPhoto') : $t('signup.step1.addPhoto')"
                      variant="outline"
                      size="sm"
                      color="neutral"
                      @click="handlePhotoUpload"
                    />
                    <UButton 
                      :label="$t('signup.step1.deletePhoto')"
                      variant="outline"
                      size="sm"
                      color="neutral"
                      :disabled="!store.hasProfilePhoto"
                      @click="handlePhotoDelete"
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

            <!-- Adresse mail (préremplie et désactivée) -->
            <UFormField :label="$t('signup.step1.email')" name="email">
              <UInput 
                v-model="formState.email" 
                type="email"
                size="lg"
                disabled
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

          <!-- Prévisualisation à droite (collée à la paroi) -->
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
  email: store.userProfile.email || 'alain.provist@peugeot.com'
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
  // Simuler un upload avec une image de démonstration
  const demoImageUrl = 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + Date.now()
  store.updateUserProfile({ profilePhoto: demoImageUrl })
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
