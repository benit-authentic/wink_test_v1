<template>
  <div class="w-full max-w-3xl mx-auto py-8">
    <div class="flex items-center justify-between relative">
      <!-- Ligne de progression -->
      <div class="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 -z-10">
        <div 
          class="h-full bg-blue-500 transition-all duration-300"
          :style="{ width: progressWidth }"
        ></div>
      </div>

      <!-- Étapes -->
      <div 
        v-for="step in steps" 
        :key="step.number"
        class="flex flex-col items-center flex-1"
      >
        <!-- Cercle numéroté -->
        <div 
          class="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300 mb-3"
          :class="step.number <= currentStep 
            ? 'bg-blue-500 text-white' 
            : 'bg-white border-2 border-gray-300 text-gray-400'"
        >
          {{ step.number }}
        </div>
        
        <!-- Label -->
        <p 
          class="text-sm text-center max-w-[120px] transition-colors duration-300"
          :class="step.number <= currentStep ? 'text-gray-900 font-medium' : 'text-gray-400'"
        >
          {{ step.label }}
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

const progressWidth = computed(() => {
  const percentage = ((props.currentStep - 1) / (steps.value.length - 1)) * 100
  return `${percentage}%`
})
</script>
