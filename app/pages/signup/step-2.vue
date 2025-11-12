<template>
  <NuxtLayout name="default">
    <div class="flex justify-center items-start px-4 sm:px-8 lg:px-16 py-8 lg:py-16 bg-[#F9FAFB] min-h-screen">
      <!-- Grande carte englobante : responsive -->
      <div class="bg-white rounded-2xl border border-[#EAECF0] w-full max-w-5xl p-6 lg:pl-20 lg:pr-0 lg:pt-10 lg:pb-10">
        <!-- Stepper - Ajout de padding right pour compenser sur desktop -->
        <div class="w-full lg:pr-20">
          <Stepper :current-step="2" />
        </div>

        <!-- Layout principal : Responsive column sur mobile, row sur desktop -->
        <div class="flex flex-col lg:flex-row lg:justify-between mt-4 gap-8 lg:gap-0">
          <!-- Formulaire à gauche - responsive -->
          <div class="w-full lg:w-[392px]">
            <!-- Bouton Retour - Exact Figma dimensions -->
            <button
              @click="goBack"
              class="flex items-center mb-4 hover:opacity-80 transition-opacity"
              style="width: 60px; height: 16px; gap: 4px; filter: drop-shadow(0px 1px 2px rgba(16, 24, 40, 0.05));"
            >
              <svg style="width: 16px; height: 16px;" fill="none" stroke="#475467" stroke-width="1.4" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              <span style="width: 40px; height: 16px; font-family: 'Poppins', sans-serif; font-weight: 500; font-size: 12px; line-height: 16px; color: #475467;">
                {{ $t('signup.step2.back') }}
              </span>
            </button>

            <h2 class="text-2xl font-semibold leading-8 text-[#232528] mb-6" style="font-family: 'Poppins', sans-serif;">
              {{ $t('signup.step2.title') }}
            </h2>

            <!-- Logo de l'entreprise - 72px comme l'avatar -->
            <div class="mb-6">
              <label class="block text-xs font-medium text-[#344054] mb-2" style="font-family: 'Poppins', sans-serif;">
                {{ $t('signup.step2.companyLogo') }}
              </label>
              
              <div class="flex items-center gap-3">
                <!-- Logo 72px avec bordure blanche - Carré aux bords arrondis -->
                <div class="w-[72px] h-[72px] rounded-xl border-[3px] border-white shadow-md shrink-0 overflow-hidden bg-[#F9FAFB] flex items-center justify-center">
                  <img 
                    v-if="store.workspace.companyLogo" 
                    :src="store.workspace.companyLogo" 
                    alt="Company logo"
                    class="w-full h-full object-cover"
                  />
                  <svg v-else class="w-9 h-9 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                
                <div class="flex flex-col gap-2 flex-1">
                  <!-- Boutons responsives: colonne sur mobile, ligne sur desktop -->
                  <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <!-- Bouton Ajouter/Modifier - 32px height -->
                    <button
                      type="button"
                      @click="handleLogoUpload"
                      class="border border-[#D0D5DD] rounded-lg bg-white hover:bg-gray-50 transition-colors flex items-center justify-center gap-1.5"
                      style="height: 32px; padding: 6px 10px; font-family: 'Poppins', sans-serif; font-weight: 500; font-size: 12px; line-height: 16px; color: #344054;"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                      {{ store.hasCompanyLogo ? $t('signup.step2.modifyPhoto') : $t('signup.step2.addPhoto') }}
                    </button>
                    
                    <!-- Bouton Supprimer - 32px height -->
                    <button
                      @click="handleLogoDelete"
                      :disabled="!store.hasCompanyLogo"
                      class="border border-[#D0D5DD] rounded-lg bg-white hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      style="height: 32px; padding: 6px 10px; font-family: 'Poppins', sans-serif; font-weight: 500; font-size: 12px; line-height: 16px; color: #344054;"
                    >
                      {{ $t('signup.step2.deletePhoto') }}
                    </button>
                  </div>
                  
                  <p class="text-[10px] leading-4 text-[#667085]" style="font-family: 'DM Sans', sans-serif;">
                    {{ $t('signup.step2.fileFormat') }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Nom de l'entreprise - 36px height -->
            <div class="mb-6">
              <label class="block text-xs font-medium text-[#344054] mb-2" style="font-family: 'Poppins', sans-serif;">
                {{ $t('signup.step2.companyName') }} <span class="text-red-500">*</span>
              </label>
              <input 
                v-model="formState.companyName"
                type="text"
                placeholder="Peugeot"
                class="w-full h-9 border border-[#D0D5DD] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072FF] focus:border-transparent transition-all"
                style="padding: 8px 12px; font-family: 'Poppins', sans-serif; font-size: 14px; line-height: 20px; color: #232528;"
              />
            </div>

            <!-- Description de l'entreprise - textarea -->
            <div class="mb-6">
              <label class="block text-xs font-medium text-[#344054] mb-2" style="font-family: 'Poppins', sans-serif;">
                {{ $t('signup.step2.companyDescription') }}
              </label>
              <textarea 
                v-model="formState.companyDescription"
                :placeholder="$t('signup.step2.companyDescriptionPlaceholder')"
                rows="6"
                class="w-full border border-[#D0D5DD] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072FF] focus:border-transparent transition-all resize-none"
                style="padding: 8px 12px; font-family: 'Poppins', sans-serif; font-size: 14px; line-height: 20px; color: #232528;"
              ></textarea>
            </div>

            <!-- Site internet - 36px height avec validation -->
            <div class="mb-8">
              <label class="block text-xs font-medium text-[#344054] mb-2" style="font-family: 'Poppins', sans-serif;">
                {{ $t('signup.step2.website') }}
              </label>
              <input 
                v-model="formState.website"
                type="url"
                placeholder="https://peugeot.com"
                class="w-full h-9 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072FF] focus:border-transparent transition-all"
                :class="websiteError ? 'border-red-500' : 'border-[#D0D5DD]'"
                style="padding: 8px 12px; font-family: 'Poppins', sans-serif; font-size: 14px; line-height: 20px; color: #232528;"
              />
              <p v-if="websiteError" class="mt-1 text-xs text-red-500" style="font-family: 'Poppins', sans-serif;">
                {{ websiteError }}
              </p>
            </div>

            <!-- Bouton Continuer - 36px height -->
            <button
              @click="onSubmit"
              :disabled="!isFormValid"
              class="w-full rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style="height: 36px; background: #0072FF; font-family: 'Poppins', sans-serif; font-weight: 600; font-size: 14px; line-height: 20px; color: white;"
            >
              {{ $t('signup.step2.continue') }}
            </button>
          </div>

          <!-- Prévisualisation à droite - Masqué sur mobile/tablette, visible sur desktop avec margin-top -->
          <div class="hidden lg:block lg:w-[392px] lg:mt-40">
            <Preview 
              :user-profile="store.userProfile"
              :workspace="store.workspace"
              highlight-mode="company"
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
