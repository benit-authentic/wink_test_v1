<template>
  <div class="w-full max-w-3xl mx-auto py-8">
    <div class="flex items-center justify-center">
      <!-- Étape 1 -->
      <div class="flex flex-col items-center">
        <div 
          class="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300 mb-3"
          :class="currentStep >= 1 
            ? 'bg-blue-500 text-white' 
            : 'bg-white border-2 border-gray-300 text-gray-400'"
        >
          1
        </div>
        <p 
          class="text-sm text-center max-w-[150px] transition-colors duration-300"
          :class="currentStep >= 1 ? 'text-gray-900 font-medium' : 'text-gray-400'"
        >
          {{ steps[0].label }}
        </p>
      </div>

      <!-- Ligne entre 1 et 2 -->
      <div 
        class="w-100 h-1 mx-4 mt-[-60px] rounded-full transition-colors duration-300"
        :class="currentStep >= 2 ? 'bg-blue-500' : 'bg-gray-200'"
      ></div>

      <!-- Étape 2 -->
      <div class="flex flex-col items-center">
        <div 
          class="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300 mb-3"
          :class="currentStep >= 2 
            ? 'bg-blue-500 text-white' 
            : 'bg-white border-2 border-gray-300 text-gray-400'"
        >
          2
        </div>
        <p 
          class="text-sm text-center max-w-[150px] transition-colors duration-300"
          :class="currentStep >= 2 ? 'text-gray-900 font-medium' : 'text-gray-400'"
        >
          {{ steps[1].label }}
        </p>
      </div>

      <!-- Ligne entre 2 et 3 -->
      <div 
        class="w-100 h-1 mx-4 mt-[-60px] rounded-full transition-colors duration-300"
        :class="currentStep >= 3 ? 'bg-blue-500' : 'bg-gray-200'"
      ></div>

      <!-- Étape 3 -->
      <div class="flex flex-col items-center">
        <div 
          class="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300 mb-3"
          :class="currentStep >= 3 
            ? 'bg-blue-500 text-white' 
            : 'bg-white border-2 border-gray-300 text-gray-400'"
        >
          3
        </div>
        <p 
          class="text-sm text-center max-w-[150px] transition-colors duration-300"
          :class="currentStep >= 3 ? 'text-gray-900 font-medium' : 'text-gray-400'"
        >
          {{ steps[2].label }}
        </p>
      </div>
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
