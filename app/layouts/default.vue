<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header avec logo WINK -->
    <header class="py-6 px-8 bg-white">
      <div class="max-w-7xl mx-auto flex justify-center">
        <img src="/wink.png" alt="WINK Logo" class="h-8" />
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
