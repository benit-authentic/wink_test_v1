<template>
  <div class="w-full max-w-3xl mx-auto py-4 sm:py-6 lg:py-8">
    <div class="flex items-start justify-center px-2 sm:px-0">
      <template v-for="(step, index) in steps" :key="step.number">
        <!-- Étape -->
        <div class="flex flex-col items-center">
          <div 
            class="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-semibold text-xs sm:text-sm transition-all duration-300 mb-2 sm:mb-3"
            :class="currentStep >= step.number 
              ? 'bg-blue-500 text-white' 
              : 'bg-white border-2 border-gray-300 text-gray-400'"
          >
            {{ step.number }}
          </div>
          <p 
            class="text-xs sm:text-sm text-center max-w-20 sm:max-w-[120px] lg:max-w-[150px] transition-colors duration-300 leading-tight"
            :class="currentStep >= step.number ? 'text-gray-900 font-medium' : 'text-gray-400'"
          >
            {{ step.label }}
          </p>
        </div>

        <!-- Ligne de connexion (sauf après la dernière étape) -->
        <div 
          v-if="index < steps.length - 1"
          class="w-12 sm:w-20 lg:w-100 h-1 mx-2 sm:mx-3 lg:mx-4 rounded-full transition-colors duration-300 self-start mt-[15px] sm:mt-[19px]"
          :class="currentStep > step.number ? 'bg-blue-500' : 'bg-gray-200'"
        ></div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

interface Props {
  currentStep: number
}

const props = defineProps<Props>()

const steps = computed(() => [
  { number: 1, label: t('signup.stepper.step1') },
  { number: 2, label: t('signup.stepper.step2') },
  { number: 3, label: t('signup.stepper.step3') }
])
</script>
