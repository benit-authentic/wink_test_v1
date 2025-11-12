<template>
  <NuxtLayout name="default">
    <div class="flex justify-center items-start px-4 sm:px-8 lg:px-16 py-8 lg:py-16 bg-[#F9FAFB] min-h-screen">
      <!-- Frame box - Container principal, responsive -->
      <div class="bg-white rounded-2xl border border-[#EAECF0] w-full max-w-5xl p-6 lg:pl-20 lg:pr-0 lg:pt-10 lg:pb-10">
        <!-- Stepper - Ajout de padding right pour compenser sur desktop -->
        <div class="w-full lg:pr-20">
          <Stepper :current-step="1" />
        </div>

        <!-- Content - Responsive: column sur mobile, row sur desktop -->
        <div class="flex flex-col lg:flex-row lg:justify-between items-start lg:items-center w-full mt-4 gap-8 lg:gap-0">
          <!-- Left box - Formulaire responsive -->
          <div class="flex flex-col items-start gap-6 w-full lg:w-[392px]">
            <!-- Header -->
            <h2 class="w-full text-2xl font-semibold leading-8 text-[#232528]" style="font-family: 'Poppins', sans-serif;">
              {{ $t('signup.step1.title') }}
            </h2>

            <UForm :state="formState" @submit="onSubmit" class="w-full flex flex-col gap-6">
           
              <!-- Photo de profil -->
            <div class="flex flex-col gap-1.5 w-full">
              <label class="text-xs font-medium text-[#344054]" style="font-family: 'Poppins', sans-serif;">
                {{ $t('signup.step1.profilePhoto') }}
              </label>
              
              <!-- Add photo - Container avec avatar et boutons -->
              <div class="flex flex-row items-end gap-8">
                <!-- Avatar 72px -->
                <div class="w-[72px] h-[72px] rounded-full border-[3px] border-white shadow-md overflow-hidden shrink-0">
                  <UAvatar 
                    :alt="displayName"
                    :text="store.userInitials"
                    :src="store.userProfile.profilePhoto || undefined"
                    size="3xl"
                    class="w-full h-full"
                  />
                </div>
                
                <!-- Requirements - Boutons et texte -->
                <div class="flex flex-col gap-2 flex-1">
                  <!-- Actions - Boutons responsives: colonne sur mobile, ligne sur desktop -->
                  <div class="flex flex-col sm:flex-row gap-2">
                    <button 
                      type="button" 
                      @click="handlePhotoUpload"
                      class="flex flex-row justify-center items-center px-2.5 py-2 gap-1 h-8 bg-white border border-[#D0D5DD] shadow-xs rounded-lg"
                    >
                      <UIcon name="i-heroicons-arrow-up-tray" class="w-4 h-4 text-[#475467]" />
                      <span class="text-xs font-medium text-[#475467]" style="font-family: 'Poppins', sans-serif;">
                        {{ store.hasProfilePhoto ? $t('signup.step1.modifyPhoto') : $t('signup.step1.addPhoto') }}
                      </span>
                    </button>
                    <button 
                      @click="handlePhotoDelete"
                      :disabled="!store.hasProfilePhoto"
                      class="flex flex-row justify-center items-center px-2.5 py-2 gap-1 h-8 bg-white border border-[#D0D5DD] shadow-xs rounded-lg disabled:opacity-50"
                    >
                      <span class="text-xs font-medium text-[#475467]" style="font-family: 'Poppins', sans-serif;">
                        {{ $t('signup.step1.deletePhoto') }}
                      </span>
                    </button>
                  </div>
                  
                  <!-- Label - Texte format -->
                  <p class="text-xs font-normal text-[#667085]" style="font-family: 'Poppins', sans-serif;">
                    {{ $t('signup.step1.fileFormat') }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Prénom -->
            <div class="flex flex-col gap-1.5 w-full">
              <label class="text-xs font-medium text-[#344054]" style="font-family: 'Poppins', sans-serif;">
                {{ $t('signup.step1.firstName') }}
              </label>
              <input 
                v-model="formState.firstName" 
                type="text"
                placeholder="Alain"
                class="flex flex-row items-center px-3 py-2 gap-2 w-full h-9 bg-white border border-[#D0D5DD] shadow-xs rounded-lg text-sm font-normal text-[#232528]"
                style="font-family: 'Poppins', sans-serif;"
              />
            </div>

            <!-- Nom -->
            <div class="flex flex-col gap-1.5 w-full">
              <label class="text-xs font-medium text-[#344054]" style="font-family: 'Poppins', sans-serif;">
                {{ $t('signup.step1.lastName') }}
              </label>
              <input 
                v-model="formState.lastName" 
                type="text"
                placeholder="Provist"
                class="flex flex-row items-center px-3 py-2 gap-2 w-full h-9 bg-white border border-[#D0D5DD] shadow-xs rounded-lg text-sm font-normal text-[#232528]"
                style="font-family: 'Poppins', sans-serif;"
              />
            </div>

            <!-- Adresse mail -->
            <div class="flex flex-col gap-1.5 w-full">
              <label class="text-xs font-medium text-[#344054]" style="font-family: 'Poppins', sans-serif;">
                {{ $t('signup.step1.email') }}
              </label>
              <div class="flex flex-row items-center px-3 py-2 gap-2 w-full h-9 bg-white opacity-75 border border-[#CAD5E2] rounded-md">
                <UIcon name="i-heroicons-envelope" class="w-5 h-5 text-[#90A1B9]" />
                <input 
                  v-model="formState.email" 
                  type="email"
                  placeholder="alain.provist@peugeot.com"
                  class="flex-1 bg-transparent border-none outline-none text-sm font-normal text-[#0F172B]"
                  style="font-family: 'DM Sans', sans-serif;"
                />
              </div>
            </div>

            <!-- Bouton Continuer -->
            <button
              type="submit"
              :disabled="!isFormValid"
              class="flex flex-row justify-center items-center px-3 py-2 gap-1 w-full h-9 bg-[#0072FF] shadow-xs rounded-lg disabled:opacity-50"
            >
              <span class="text-sm font-medium text-white" style="font-family: 'Poppins', sans-serif;">
                {{ $t('signup.step1.continue') }}
              </span>
            </button>
          </UForm>
          </div>

          <!-- Right box - Preview 392px - Masqué sur mobile/tablette, visible sur desktop -->
          <div class="hidden lg:block lg:w-[392px] h-full">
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
