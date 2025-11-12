<template>
  <NuxtLayout name="default">
    <div class="flex items-center justify-center min-h-[80vh]">
      <div class="text-center">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          Bienvenue sur WINK
        </h1>
        <p class="text-gray-600 mb-8">
          Commencez votre inscription en quelques étapes simples
        </p>
        <UButton 
          label="Commencer l'inscription"
          size="xl"
          color="secondary"
          to="/signup/step-1"
        />
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
// Page d'accueil simple avec redirection vers l'inscription
</script>
