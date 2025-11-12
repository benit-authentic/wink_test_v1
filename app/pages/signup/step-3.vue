<template>
  <NuxtLayout name="default">
    <div class="flex justify-center items-start px-4 sm:px-8 lg:px-16 py-8 lg:py-16 bg-[#F9FAFB] min-h-screen">
      <!-- Frame box - Container principal, responsive -->
      <div class="bg-white rounded-2xl border border-[#EAECF0] w-full max-w-5xl p-6 lg:pl-20 lg:pr-0 lg:pt-10 lg:pb-10">
        <!-- Stepper -->
        <div class="w-full lg:pr-20">
          <Stepper :current-step="3" />
        </div>

        <!-- Content - Responsive: column sur mobile, row sur desktop -->
        <div class="flex flex-col lg:flex-row lg:justify-between items-start lg:items-center w-full mt-4 gap-8 lg:gap-0">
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
                {{ $t('signup.step3.back') }}
              </span>
            </button>

            <h2 class="text-2xl font-semibold leading-8 text-[#232528] mb-6" style="font-family: 'Poppins', sans-serif;">
              {{ $t('signup.step3.title') }}
            </h2>

            <!-- Poste / Fonction -->
            <div class="mb-6">
              <label class="block text-xs font-medium text-[#344054] mb-2" style="font-family: 'Poppins', sans-serif;">
                {{ $t('signup.step3.jobTitle') }}
              </label>
              <input 
                v-model="formState.jobTitle"
                type="text"
                :placeholder="$t('signup.step3.jobTitlePlaceholder')"
                class="w-full h-9 border border-[#D0D5DD] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072FF] focus:border-transparent transition-all"
                style="padding: 8px 12px; font-family: 'Poppins', sans-serif; font-size: 14px; line-height: 20px; color: #232528;"
              />
            </div>

            <!-- Département - Select -->
            <div class="mb-6">
              <label class="block text-xs font-medium text-[#344054] mb-2" style="font-family: 'Poppins', sans-serif;">
                {{ $t('signup.step3.department') }}
              </label>
              <select 
                v-model="formState.department"
                class="w-full h-9 border border-[#D0D5DD] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072FF] focus:border-transparent transition-all bg-white"
                style="padding: 8px 12px; font-family: 'Poppins', sans-serif; font-size: 14px; line-height: 20px; color: #232528;"
              >
                <option value="">{{ $t('signup.step3.departmentPlaceholder') }}</option>
                <option value="hr">{{ $t('signup.step3.departments.hr') }}</option>
                <option value="marketing">{{ $t('signup.step3.departments.marketing') }}</option>
                <option value="sales">{{ $t('signup.step3.departments.sales') }}</option>
                <option value="it">{{ $t('signup.step3.departments.it') }}</option>
                <option value="finance">{{ $t('signup.step3.departments.finance') }}</option>
                <option value="operations">{{ $t('signup.step3.departments.operations') }}</option>
                <option value="other">{{ $t('signup.step3.departments.other') }}</option>
              </select>
            </div>

            <!-- Taille de l'équipe - Select -->
            <div class="mb-6">
              <label class="block text-xs font-medium text-[#344054] mb-2" style="font-family: 'Poppins', sans-serif;">
                {{ $t('signup.step3.teamSize') }}
              </label>
              <select 
                v-model="formState.teamSize"
                class="w-full h-9 border border-[#D0D5DD] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072FF] focus:border-transparent transition-all bg-white"
                style="padding: 8px 12px; font-family: 'Poppins', sans-serif; font-size: 14px; line-height: 20px; color: #232528;"
              >
                <option value="">{{ $t('signup.step3.teamSizePlaceholder') }}</option>
                <option value="1-5">{{ $t('signup.step3.teamSizes.1-5') }}</option>
                <option value="6-20">{{ $t('signup.step3.teamSizes.6-20') }}</option>
                <option value="21-50">{{ $t('signup.step3.teamSizes.21-50') }}</option>
                <option value="51-200">{{ $t('signup.step3.teamSizes.51-200') }}</option>
                <option value="200+">{{ $t('signup.step3.teamSizes.200+') }}</option>
              </select>
            </div>

            <!-- Objectifs d'utilisation - Checkboxes -->
            <div class="mb-6">
              <label class="block text-xs font-medium text-[#344054] mb-2" style="font-family: 'Poppins', sans-serif;">
                {{ $t('signup.step3.usageGoals') }}
              </label>
              <p class="text-[10px] leading-4 text-[#667085] mb-3" style="font-family: 'DM Sans', sans-serif;">
                {{ $t('signup.step3.usageGoalsHelper') }}
              </p>
              <div class="flex flex-col gap-2">
                <label v-for="goal in goalOptions" :key="goal.value" class="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    :value="goal.value"
                    v-model="formState.usageGoals"
                    class="w-4 h-4 text-[#0072FF] border-[#D0D5DD] rounded focus:ring-2 focus:ring-[#0072FF]"
                  />
                  <span class="text-sm text-[#344054]" style="font-family: 'Poppins', sans-serif;">
                    {{ goal.label }}
                  </span>
                </label>
              </div>
            </div>

            <!-- Comment avez-vous découvert WINK ? -->
            <div class="mb-8">
              <label class="block text-xs font-medium text-[#344054] mb-2" style="font-family: 'Poppins', sans-serif;">
                {{ $t('signup.step3.referralSource') }}
              </label>
              <select 
                v-model="formState.referralSource"
                class="w-full h-9 border border-[#D0D5DD] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0072FF] focus:border-transparent transition-all bg-white"
                style="padding: 8px 12px; font-family: 'Poppins', sans-serif; font-size: 14px; line-height: 20px; color: #232528;"
              >
                <option value="">{{ $t('signup.step3.referralSourcePlaceholder') }}</option>
                <option value="search">{{ $t('signup.step3.referrals.search') }}</option>
                <option value="socialMedia">{{ $t('signup.step3.referrals.socialMedia') }}</option>
                <option value="recommendation">{{ $t('signup.step3.referrals.recommendation') }}</option>
                <option value="advertisement">{{ $t('signup.step3.referrals.advertisement') }}</option>
                <option value="other">{{ $t('signup.step3.referrals.other') }}</option>
              </select>
            </div>

            <!-- Bouton Terminer -->
            <button
              @click="onSubmit"
              class="w-full rounded-lg transition-all"
              style="height: 36px; background: #0072FF; font-family: 'Poppins', sans-serif; font-weight: 600; font-size: 14px; line-height: 20px; color: white;"
            >
              {{ $t('signup.step3.finish') }}
            </button>
          </div>

          <!-- Preview à droite - Masqué sur mobile/tablette -->
          <div class="hidden lg:block lg:w-[392px]">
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
  jobTitle: store.userProfile.jobTitle || '',
  department: store.userProfile.department || '',
  teamSize: store.userProfile.teamSize || '',
  usageGoals: store.userProfile.usageGoals || [],
  referralSource: store.userProfile.referralSource || ''
})

// Options pour les objectifs
const goalOptions = computed(() => [
  { value: 'projectManagement', label: t('signup.step3.goals.projectManagement') },
  { value: 'teamCommunication', label: t('signup.step3.goals.teamCommunication') },
  { value: 'taskTracking', label: t('signup.step3.goals.taskTracking') },
  { value: 'collaboration', label: t('signup.step3.goals.collaboration') },
  { value: 'timeTracking', label: t('signup.step3.goals.timeTracking') },
  { value: 'reporting', label: t('signup.step3.goals.reporting') }
])

// Mise à jour du store en temps réel
watch(formState, (newValue) => {
  store.updateUserProfile({
    jobTitle: newValue.jobTitle,
    department: newValue.department,
    teamSize: newValue.teamSize,
    usageGoals: newValue.usageGoals,
    referralSource: newValue.referralSource
  })
}, { deep: true })

const goBack = () => {
  store.setCurrentStep(2)
  router.push('/signup/step-2')
}

const onSubmit = () => {
  // Rediriger vers une page de succès ou le dashboard
  router.push('/')
}
</script>
