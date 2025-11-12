<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 h-full flex flex-col">
    <!-- Header Preview -->
    <div class="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
      <img src="/wink.png" alt="WINK Logo" class="h-6" />
      <div class="flex items-center gap-3 text-gray-400">
        <UIcon name="i-heroicons-bell" class="w-5 h-5" />
        <UIcon name="i-heroicons-chat-bubble-left" class="w-5 h-5" />
        <UIcon name="i-heroicons-cog-6-tooth" class="w-5 h-5" />
      </div>
    </div>

    <!-- Navigation simulée -->
    <div class="space-y-1 mb-8 flex-1">
      <div class="flex items-center gap-3 text-gray-400 text-sm py-2">
        <!-- Logo de l'entreprise ou icône par défaut -->
        <div class="w-5 h-5 rounded flex items-center justify-center shrink-0 overflow-hidden">
          <img 
            v-if="workspace.companyLogo" 
            :src="workspace.companyLogo" 
            :alt="displayWorkspaceName"
            class="w-full h-full object-cover"
          />
          <UIcon 
            v-else 
            name="i-heroicons-squares-2x2" 
            class="w-5 h-5"
          />
        </div>
        <span class="text-xs truncate flex-1">{{ displayWorkspaceName }}</span>
        <UIcon name="i-heroicons-chevron-down" class="w-4 h-4 shrink-0" />
      </div>
      <div class="flex items-center gap-3 text-gray-400 text-sm py-2">
        <UIcon name="i-heroicons-inbox" class="w-5 h-5" />
      </div>
      <div class="flex items-center gap-3 text-gray-400 text-sm py-2">
        <UIcon name="i-heroicons-users" class="w-5 h-5" />
      </div>
      <div class="flex items-center gap-3 text-gray-400 text-sm py-2">
        <UIcon name="i-heroicons-calendar" class="w-5 h-5" />
      </div>
      <div class="flex items-center gap-3 text-gray-400 text-sm py-2">
        <UIcon name="i-heroicons-document-text" class="w-5 h-5" />
      </div>
    </div>

    <!-- Profil utilisateur en bas -->
    <div class="pt-6 border-t border-gray-100">
      <div class="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border border-gray-200">
        <UAvatar 
          :alt="displayUserName"
          :text="displayInitials"
          size="sm"
          :src="userProfile.profilePhoto || undefined"
        />
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-gray-900 truncate">
            {{ displayUserName }}
          </p>
        </div>
        <UIcon name="i-heroicons-chevron-down" class="w-4 h-4 text-gray-400 shrink-0" />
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
