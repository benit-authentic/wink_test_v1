<template>
  <div class="flex flex-row items-center w-full max-w-[864px] h-[46px] relative">
    <template v-for="(step, index) in steps" :key="step.number">
      <!-- Step -->
      <div class="flex flex-col items-center gap-1.5 w-[272px]">
        <!-- Stepper Item - Circle -->
        <div 
          class="flex flex-row justify-center items-center w-6 h-6 rounded-full transition-all duration-300"
          :class="currentStep >= step.number 
            ? 'bg-[#0072FF]' 
            : 'bg-[#F9FAFB]'"
        >
          <span 
            class="text-sm font-medium leading-5 text-center"
            :class="currentStep >= step.number ? 'text-white' : 'text-[#667085]'"
            style="font-family: 'DM Sans', sans-serif;"
          >
            {{ step.number }}
          </span>
        </div>
        
        <!-- Title -->
        <span 
          class="text-xs font-medium leading-4 text-center w-full transition-colors duration-300"
          :class="currentStep >= step.number ? 'text-[#344054]' : 'text-[#344054]'"
          style="font-family: 'DM Sans', sans-serif;"
        >
          {{ step.label }}
        </span>
      </div>

      <!-- Separator ligne entre les steps -->
      <div 
        v-if="index < steps.length - 1"
        class="absolute w-[216px] h-0.5 rounded-full transition-colors duration-300"
        :class="currentStep > step.number ? 'bg-[#0072FF]' : 'bg-[#EAECF0]'"
        :style="{ left: index === 0 ? '164px' : '436px', top: '11px' }"
      ></div>
    </template>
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
