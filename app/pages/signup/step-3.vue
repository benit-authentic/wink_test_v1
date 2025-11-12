<template>
  <NuxtLayout name="default">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
      <!-- Grande carte englobante -->
      <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8 lg:pr-0">
        <!-- Stepper -->
        <Stepper :current-step="3" />

        <!-- Grille principale : Formulaire + Prévisualisation -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-0 mt-2">
          <!-- Formulaire à gauche -->
          <div class="lg:pr-12">
            <!-- Bouton Retour -->
            <UButton 
              icon="i-heroicons-chevron-left"
              :label="$t('signup.step3.back')"
              variant="link"
              color="primary"
              size="lg"
              class="mb-3 font-semibold text-gray-900 hover:text-blue-800"
              @click="goBack"
            />

            <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
              {{ $t('signup.step3.title') }}
            </h2>

            <!-- Message de succès -->
            <div class="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
              <div class="flex items-start gap-3">
                <UIcon name="i-heroicons-check-circle" class="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                <div>
                  <h3 class="font-semibold text-green-900 mb-2">
                    {{ $t('signup.step3.successTitle') }}
                  </h3>
                  <p class="text-sm text-green-700">
                    {{ $t('signup.step3.successMessage') }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Résumé des informations -->
            <div class="space-y-6">
              <div>
                <h3 class="text-lg font-semibold text-gray-900 mb-4">
                  {{ $t('signup.step3.summaryTitle') }}
                </h3>
                
                <!-- Informations personnelles -->
                <div class="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 class="font-medium text-gray-700 mb-3 flex items-center gap-2">
                    <UIcon name="i-heroicons-user" class="w-4 h-4" />
                    {{ $t('signup.step3.personalInfo') }}
                  </h4>
                  <dl class="space-y-2 text-sm">
                    <div class="flex justify-between">
                      <dt class="text-gray-600">{{ $t('signup.step1.firstName') }}:</dt>
                      <dd class="font-medium text-gray-900">{{ store.userProfile.firstName }}</dd>
                    </div>
                    <div class="flex justify-between">
                      <dt class="text-gray-600">{{ $t('signup.step1.lastName') }}:</dt>
                      <dd class="font-medium text-gray-900">{{ store.userProfile.lastName }}</dd>
                    </div>
                    <div class="flex justify-between">
                      <dt class="text-gray-600">{{ $t('signup.step1.email') }}:</dt>
                      <dd class="font-medium text-gray-900">{{ store.userProfile.email }}</dd>
                    </div>
                  </dl>
                </div>

                <!-- Informations entreprise -->
                <div class="bg-gray-50 rounded-lg p-4">
                  <h4 class="font-medium text-gray-700 mb-3 flex items-center gap-2">
                    <UIcon name="i-heroicons-building-office-2" class="w-4 h-4" />
                    {{ $t('signup.step3.companyInfo') }}
                  </h4>
                  <dl class="space-y-2 text-sm">
                    <div class="flex justify-between">
                      <dt class="text-gray-600">{{ $t('signup.step2.companyName') }}:</dt>
                      <dd class="font-medium text-gray-900">{{ store.workspace.companyName }}</dd>
                    </div>
                    <div v-if="store.workspace.companyDescription" class="flex flex-col gap-1">
                      <dt class="text-gray-600">{{ $t('signup.step2.companyDescription') }}:</dt>
                      <dd class="font-medium text-gray-900 text-xs">{{ store.workspace.companyDescription }}</dd>
                    </div>
                    <div v-if="store.workspace.website" class="flex justify-between">
                      <dt class="text-gray-600">{{ $t('signup.step2.website') }}:</dt>
                      <dd class="font-medium text-gray-900">
                        <a :href="store.workspace.website" target="_blank" class="text-blue-600 hover:underline">
                          {{ store.workspace.website }}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <!-- Boutons d'action -->
              <div class="flex flex-col sm:flex-row gap-3 pt-4">
                <UButton 
                  icon="i-heroicons-arrow-path"
                  :label="$t('signup.step3.restart')"
                  variant="outline"
                  size="lg"
                  color="neutral"
                  class="flex-1"
                  @click="restart"
                />
                <UButton 
                  icon="i-heroicons-check"
                  :label="$t('signup.step3.finish')"
                  color="secondary"
                  size="lg"
                  class="flex-1"
                  @click="finish"
                />
              </div>
            </div>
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

const goBack = () => {
  store.setCurrentStep(2)
  router.push('/signup/step-2')
}

const restart = () => {
  // Réinitialiser le store et recommencer
  store.updateUserProfile({ firstName: '', lastName: '', email: '', profilePhoto: null })
  store.updateWorkspace({ companyName: '', companyDescription: '', website: '', companyLogo: null })
  store.setCurrentStep(1)
  router.push('/signup/step-1')
}

const finish = () => {
  // Rediriger vers la page d'accueil ou dashboard
  console.log('Inscription terminée!', { 
    userProfile: store.userProfile, 
    workspace: store.workspace 
  })
  router.push('/')
}
</script>
