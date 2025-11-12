<template>
  <div class="bg-gray-100 rounded-2xl shadow-sm border border-gray-200 h-full flex overflow-hidden">
    <!-- Barre latérale gauche (40%) -->
    <div class="w-[40%] bg-white border-r border-gray-200 flex flex-col p-4">
      <!-- Logo de l'entreprise (Step 2) -->
      <div v-if="workspace.companyName" class="mb-6">
        <div class="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
          <!-- Logo entreprise -->
          <div class="w-6 h-6 rounded flex items-center justify-center shrink-0 overflow-hidden bg-gray-100">
            <img 
              v-if="workspace.companyLogo" 
              :src="workspace.companyLogo"
              :alt="displayWorkspaceName"
              class="w-full h-full object-cover"
            />
            <UIcon 
              v-else 
              name="i-heroicons-building-office-2" 
              class="w-4 h-4 text-gray-400"
            />
          </div>
          
          <!-- Nom entreprise -->
          <span class="text-xs font-medium text-gray-900 truncate flex-1">
            {{ displayWorkspaceName }}
          </span>
          
          <!-- Icônes settings et chevron -->
          <UIcon name="i-heroicons-cog-6-tooth" class="w-3 h-3 text-gray-400 shrink-0" />
          <UIcon name="i-heroicons-chevron-up-down" class="w-3 h-3 text-gray-400 shrink-0" />
        </div>
      </div>

      <!-- Navigation simulée (espace central) -->
      <div class="flex-1 space-y-1">
        <div class="flex items-center gap-2 text-gray-600 text-xs py-1.5 px-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
          <UIcon name="i-heroicons-home" class="w-4 h-4" />
          <span class="text-xs">{{ t('signup.preview.home') }}</span>
        </div>
        <div class="flex items-center gap-2 text-gray-400 text-xs py-1.5 px-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
          <UIcon name="i-heroicons-inbox" class="w-4 h-4" />
          <span class="text-xs">{{ t('signup.preview.messages') }}</span>
        </div>
        <div class="flex items-center gap-2 text-gray-400 text-xs py-1.5 px-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
          <UIcon name="i-heroicons-users" class="w-4 h-4" />
          <span class="text-xs">{{ t('signup.preview.team') }}</span>
        </div>
        <div class="flex items-center gap-2 text-gray-400 text-xs py-1.5 px-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
          <UIcon name="i-heroicons-calendar" class="w-4 h-4" />
          <span class="text-xs">{{ t('signup.preview.calendar') }}</span>
        </div>
        <div class="flex items-center gap-2 text-gray-400 text-xs py-1.5 px-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
          <UIcon name="i-heroicons-document-text" class="w-4 h-4" />
          <span class="text-xs">{{ t('signup.preview.documents') }}</span>
        </div>
      </div>

      <!-- Profil utilisateur en bas (Step 1) -->
      <div class="pt-4 border-t border-gray-100 mt-auto">
        <div class="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
          <UAvatar 
            :alt="displayUserName"
            :text="displayInitials"
            size="xs"
            :src="userProfile.profilePhoto || undefined"
          />
          <div class="flex-1 min-w-0">
            <p class="text-xs font-medium text-gray-900 truncate">
              {{ displayUserName }}
            </p>
          </div>
          <UIcon name="i-heroicons-chevron-up-down" class="w-3 h-3 text-gray-400 shrink-0" />
        </div>
      </div>
    </div>

    <!-- Contenu principal (70%) -->
    <div class="flex-1 bg-gray-100 flex flex-col">
      <!-- Header avec logo WINK et icônes -->
      <div class="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <img src="/wink.png" alt="WINK Logo" class="h-4" />
        
        <div class="flex items-center gap-2">
          <button class="p-1.5 rounded-lg hover:bg-gray-50 transition-colors">
            <UIcon name="i-heroicons-bell" class="w-4 h-4 text-gray-400" />
          </button>
          <button class="p-1.5 rounded-lg hover:bg-gray-50 transition-colors">
            <UIcon name="i-heroicons-megaphone" class="w-4 h-4 text-gray-400" />
          </button>
          <button class="p-1.5 rounded-lg hover:bg-gray-50 transition-colors">
            <UIcon name="i-heroicons-question-mark-circle" class="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import type { UserProfile, Workspace } from '~/composables/useSignupStore'

interface Props {
  userProfile: UserProfile
  workspace: Workspace
}

const props = defineProps<Props>()
const { t } = useI18n()

const displayUserName = computed(() => {
  const { firstName, lastName } = props.userProfile
  if (firstName && lastName) {
    return `${firstName} ${lastName}`
  }
  return 'Alain Provist'
})

const displayInitials = computed(() => {
  const { firstName, lastName } = props.userProfile
  if (firstName && lastName) {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
  }
  return 'AP'
})

const displayWorkspaceName = computed(() => {
  return props.workspace.companyName || t('signup.preview.workspace')
})
</script>
