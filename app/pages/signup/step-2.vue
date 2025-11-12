<template>
  <NuxtLayout name="default">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
      <!-- Grande carte englobante -->
      <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8 lg:pr-0">
        <!-- Stepper -->
        <Stepper :current-step="2" />

        <!-- Grille principale : Formulaire + Prévisualisation -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-0 mt-2">
          <!-- Formulaire à gauche -->
          <div class="lg:pr-12">
            <!-- Bouton Retour -->
           <UButton 
              icon="i-heroicons-chevron-left"
              :label="$t('signup.step2.back')"
              variant="link"
              color="primary"
              size="lg"
              class="mb-3 font-semibold text-gray-900 hover:text-blue-800"
              @click="goBack"
          />

            <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
              {{ $t('signup.step2.title') }}
            </h2>

            <UForm :state="formState" @submit="onSubmit" class="space-y-6">
            <!-- Logo de l'entreprise -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-3">
                {{ $t('signup.step2.companyLogo') }}
              </label>
              
              <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div class="w-18 h-18 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center border-2 border-gray-200">
                  <img 
                    v-if="store.workspace.companyLogo" 
                    :src="store.workspace.companyLogo" 
                    alt="Company logo"
                    class="w-full h-full object-cover"
                  />
                  <UIcon 
                    v-else 
                    name="i-heroicons-building-office-2" 
                    class="w-10 h-10 text-gray-400"
                  />
                </div>
                
                <div class="flex flex-col gap-2 w-full sm:w-auto">
                  <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <UButton 
                      icon="i-heroicons-arrow-up-tray"
                      :label="store.hasCompanyLogo ? $t('signup.step2.modifyPhoto') : $t('signup.step2.addPhoto')"
                      variant="outline"
                      size="sm"
                      color="neutral"
                      @click="handleLogoUpload"
                      class="w-full sm:w-auto"
                    />
                    <UButton 
                      :label="$t('signup.step2.deletePhoto')"
                      variant="outline"
                      size="sm"
                      color="neutral"
                      :disabled="!store.hasCompanyLogo"
                      @click="handleLogoDelete"
                      class="w-full sm:w-auto"
                    />
                  </div>
                  
                  <p class="text-xs text-gray-400">
                    {{ $t('signup.step2.fileFormat') }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Nom de l'entreprise -->
            <UFormField 
              :label="$t('signup.step2.companyName') " 
              name="companyName"
              required
            >
              <UInput 
                v-model="formState.companyName" 
                size="lg"
                placeholder="Peugeot"
                class="w-full"
              />
            </UFormField>

            <!-- Description de l'entreprise -->
            <UFormField :label="$t('signup.step2.companyDescription')" name="companyDescription">
              <UTextarea 
                v-model="formState.companyDescription" 
                :rows="6"
                size="lg"
                :placeholder="$t('signup.step2.companyDescriptionPlaceholder')"
                class="w-full"
              />
            </UFormField>

            <!-- Site internet -->
            <UFormField 
              :label="$t('signup.step2.website')" 
              name="website"
            >
              <UInput 
                v-model="formState.website" 
                type="url"
                size="lg"
                placeholder="https://peugeot.com"
                class="w-full"
              >
              </UInput>
            </UFormField>

            <!-- Bouton Continuer -->
            <UButton 
              color="secondary"
              type="submit"
              size="xl"
              block
              :label="$t('signup.step2.continue')"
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
  companyName: store.workspace.companyName || '',
  companyDescription: store.workspace.companyDescription || '',
  website: store.workspace.website || ''
})

// Validation du site internet
const websiteError = computed(() => {
  if (formState.website.trim() === '') return ''
  const urlPattern = /^https?:\/\/.+/i
  if (!urlPattern.test(formState.website.trim())) {
    return t('signup.step2.websiteError')
  }
  return ''
})

// Mise à jour du store en temps réel
watch(formState, (newValue) => {
  store.updateWorkspace({
    companyName: newValue.companyName,
    companyDescription: newValue.companyDescription,
    website: newValue.website
  })
}, { deep: true })

// Validation du formulaire
const isFormValid = computed(() => {
  const companyNameValid = formState.companyName.trim() !== ''
  
  // Validation du site internet : doit être vide OU commencer par http:// ou https://
  let websiteValid = true
  if (formState.website.trim() !== '') {
    const urlPattern = /^https?:\/\/.+/i
    websiteValid = urlPattern.test(formState.website.trim())
  }
  
  return companyNameValid && websiteValid
})

// Simulation du téléversement de logo
const handleLogoUpload = () => {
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
      store.updateWorkspace({ companyLogo: imageUrl })
    }
  }
  input.click()
}

const handleLogoDelete = () => {
  store.removeCompanyLogo()
}

const goBack = () => {
  store.setCurrentStep(1)
  router.push('/signup/step-1')
}

const onSubmit = () => {
  if (isFormValid.value) {
    store.setCurrentStep(3)
    // Navigation vers l'étape 3
    router.push('/signup/step-3')
  }
}
</script>
