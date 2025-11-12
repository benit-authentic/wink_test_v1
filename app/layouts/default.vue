<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header avec logo WINK -->
    <header class="py-3 px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <div class="flex-1"></div>
        <img src="/wink.png" alt="WINK Logo" class="h-6 sm:h-8" />
        <div class="flex-1 flex justify-end">
          <ClientOnly>
            <LanguageSwitcher />
          </ClientOnly>
        </div>
      </div>
    </header>

    <!-- Contenu principal -->
    <main>
      <slot />
    </main>
  </div>
</template>

<style scoped>
header {
  border-bottom: 1px solid #e5e7eb;
}
</style>
