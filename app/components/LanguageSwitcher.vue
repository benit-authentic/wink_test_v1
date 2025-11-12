<template>
  <div class="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-gray-200 hover:border-blue-500 hover:shadow-sm transition-all cursor-pointer" @click="toggleLocale">
    <UIcon name="i-heroicons-language" class="w-5 h-5 text-blue-500" />
    <span class="text-sm font-medium text-gray-700">{{ currentLocale.toUpperCase() }}</span>
  </div>
</template>

<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()

const currentLocale = computed(() => locale.value)

const toggleLocale = () => {
  // Basculer entre FR et EN
  const newLocale = locale.value === 'fr' ? 'en' : 'fr'
  setLocale(newLocale)
}
</script>
