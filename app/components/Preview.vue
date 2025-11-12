<template>
  <div class="bg-[#F9FAFB] overflow-visible flex w-full lg:w-[392px] h-auto lg:h-[480px]" style="box-shadow: 0px 4px 8px -2px rgba(16, 24, 40, 0.1), 0px 2px 4px -2px rgba(16, 24, 40, 0.06);">
    <!-- Sidebar navigation - responsive -->
    <div class="bg-white shrink-0 flex flex-col relative overflow-visible w-[120px] lg:w-[140px]" style="border-right: 0.5px solid #EAECF0;">
      <!-- Navigation section - padding 16px 0px 0px -->
      <div class="flex flex-col gap-3" style="padding: 16px 0px 0px;">
        <!-- Header avec logo entreprise - Normal ou Highlighted selon mode -->
        <div style="padding: 0px 8px;">
          <!-- Version normale (step 1) -->
          <div v-if="props.highlightMode === 'user'" class="flex items-center justify-center gap-1.5 rounded" style="padding: 4px; gap: 4px; background: #F9FAFB; border: 0.5px solid #F2F4F7; border-radius: 4px;">
            <!-- Logo entreprise 16px - Carré aux bords arrondis -->
            <div class="shrink-0 overflow-hidden bg-white" style="width: 16px; height: 16px; box-shadow: 0px 0.666667px 2px rgba(16, 24, 40, 0.1), 0px 0.666667px 1.33333px rgba(16, 24, 40, 0.06); border-radius: 2.66667px;">
              <img 
                v-if="workspace.companyLogo" 
                :src="workspace.companyLogo"
                :alt="displayWorkspaceName"
                class="w-full h-full object-cover"
              />
            </div>
            
            <!-- Rectangle gris pour le nom - largeur variable -->
            <div class="bg-[#EAECF0] shrink-0" style="height: 5px; width: 58px; border-radius: 500px;"></div>
            
            <!-- Icônes settings 10px -->
            <svg class="shrink-0" style="width: 10px; height: 10px;" fill="none" stroke="#344054" stroke-width="1.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
            </svg>
            
            <!-- Chevron 10px -->
            <svg class="shrink-0" style="width: 10px; height: 10px;" fill="none" stroke="#344054" stroke-width="1.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
            </svg>
          </div>

          <!-- Version highlighted (step 2) - Position absolute avec effet loupe -->
          <div v-else class="absolute bg-[#F9FAFB] rounded flex items-center justify-center" style="width: 234.67px; height: 36px; left: -29px; top: 6px; padding: 6px; gap: 6px; border: 0.75px solid #0072FF; box-shadow: 0px 0px 0px 4px rgba(0, 114, 255, 0.24); border-radius: 6px; z-index: 10;">
            <div class="flex items-center" style="gap: 9px; width: 180.67px; height: 24px;">
              <!-- Logo entreprise 24px (agrandi) - Carré aux bords arrondis -->
              <div class="shrink-0 overflow-hidden bg-white" style="width: 24px; height: 24px; box-shadow: 0px 0.444444px 1.33333px rgba(16, 24, 40, 0.1), 0px 0.444444px 0.888889px rgba(16, 24, 40, 0.06); border-radius: 8px;">
                <img 
                  v-if="workspace.companyLogo" 
                  :src="workspace.companyLogo"
                  :alt="displayWorkspaceName"
                  class="w-full h-full object-cover"
                />
              </div>
              
              <!-- Nom entreprise visible - Poppins 12px Semibold -->
              <div class="flex-1 truncate" style="font-family: 'Poppins', sans-serif; font-weight: 600; font-size: 12px; line-height: 18px; color: #344054;">
                {{ displayWorkspaceName }}
              </div>
              
              <!-- Icônes settings 15px (agrandis) -->
              <svg class="shrink-0" style="width: 15px; height: 15px;" fill="none" stroke="#344054" stroke-width="1.8" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
              </svg>
              
              <!-- Chevron 15px (agrandi) -->
              <svg class="shrink-0" style="width: 15px; height: 15px;" fill="none" stroke="#344054" stroke-width="1.8" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Navigation items - gap 2px -->
        <div class="flex flex-col" style="padding: 0px 8px; gap: 2px;">
          <!-- Item 1 - Dashboard -->
          <div class="flex items-center rounded" style="padding: 4px 6px; gap: 4px; border-radius: 4px;">
            <svg class="shrink-0" style="width: 8px; height: 8px;" fill="none" stroke="#344054" stroke-width="1" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
            </svg>
            <div class="bg-[#F2F4F7] shrink-0" style="height: 3px; width: 49.5px; border-radius: 500px;"></div>
          </div>
          
          <!-- Item 2 - Briefcase -->
          <div class="flex items-center rounded" style="padding: 4px 6px; gap: 4px; border-radius: 4px;">
            <svg class="shrink-0" style="width: 8px; height: 8px;" fill="none" stroke="#344054" stroke-width="1" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
            <div class="bg-[#F2F4F7] shrink-0" style="height: 3px; width: 60px; border-radius: 500px;"></div>
          </div>
          
          <!-- Item 3 - Users -->
          <div class="flex items-center rounded" style="padding: 4px 6px; gap: 4px; border-radius: 4px;">
            <svg class="shrink-0" style="width: 8px; height: 8px;" fill="none" stroke="#344054" stroke-width="1" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
            </svg>
            <div class="bg-[#F2F4F7] shrink-0" style="height: 3px; width: 55.5px; border-radius: 500px;"></div>
          </div>
          
          <!-- Item 4 - Mail -->
          <div class="flex items-center rounded" style="padding: 4px 6px; gap: 4px; border-radius: 4px;">
            <svg class="shrink-0" style="width: 8px; height: 8px;" fill="none" stroke="#344054" stroke-width="1" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
            <div class="bg-[#F2F4F7] shrink-0" style="height: 3px; width: 36.5px; border-radius: 500px;"></div>
          </div>
          
          <!-- Item 5 - Chart -->
          <div class="flex items-center rounded" style="padding: 4px 6px; gap: 4px; border-radius: 4px;">
            <svg class="shrink-0" style="width: 8px; height: 8px;" fill="none" stroke="#344054" stroke-width="1" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
            </svg>
            <div class="bg-[#F2F4F7] shrink-0" style="height: 3px; width: 42px; border-radius: 500px;"></div>
          </div>
          
          <!-- Item 6 - Help -->
          <div class="flex items-center rounded" style="padding: 4px 6px; gap: 4px; border-radius: 4px;">
            <svg class="shrink-0" style="width: 8px; height: 8px;" fill="none" stroke="#344054" stroke-width="1" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
            </svg>
            <div class="bg-[#F2F4F7] shrink-0" style="height: 3px; width: 28.5px; border-radius: 500px;"></div>
          </div>
        </div>
      </div>

      <!-- Spacer pour pousser le footer en bas -->
      <div class="flex-1"></div>

      <!-- Footer section - padding 0px 0px 16px -->
      <div class="flex flex-col" style="padding: 0px 0px 16px; gap: 12px;">
        <!-- Navigation footer items -->
        <div class="flex flex-col" style="padding: 0px 8px; gap: 1px;">
          <!-- Item - Users Plus (Inviter) -->
          <div class="flex items-center rounded" style="padding: 4px 6px; gap: 4px; border-radius: 4px;">
            <svg class="shrink-0" style="width: 8px; height: 8px;" fill="none" stroke="#344054" stroke-width="1" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z" />
            </svg>
            <div class="bg-[#F2F4F7] shrink-0" style="height: 3px; width: 80.5px; border-radius: 500px;"></div>
          </div>
          
          <!-- Item - Announcement -->
          <div class="flex items-center rounded" style="padding: 4px 6px; gap: 4px; border-radius: 4px;">
            <svg class="shrink-0" style="width: 8px; height: 8px;" fill="none" stroke="#344054" stroke-width="1" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 001.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 010 3.46" />
            </svg>
            <div class="bg-[#F2F4F7] shrink-0" style="height: 3px; width: 43px; border-radius: 500px;"></div>
          </div>
          
          <!-- Item - Help -->
          <div class="flex items-center rounded" style="padding: 4px 6px; gap: 4px; border-radius: 4px;">
            <svg class="shrink-0" style="width: 8px; height: 8px;" fill="none" stroke="#344054" stroke-width="1" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
            </svg>
            <div class="bg-[#F2F4F7] shrink-0" style="height: 3px; width: 28.5px; border-radius: 500px;"></div>
          </div>
        </div>

        <!-- Account section HIGHLIGHTED - Visible seulement en mode 'user' (step 1) -->
        <div v-if="props.highlightMode === 'user'" class="absolute bg-white rounded flex items-center justify-center" style="width: 210px; height: 36px; left: -29px; top: 438px; padding: 6px 15px; gap: 7.5px; border: 0.75px solid #0072FF; box-shadow: 0px 0px 0px 3px rgba(0, 114, 255, 0.24); border-radius: 6px; z-index: 10;">
          <!-- Avatar 24px (plus grand pour l'effet focus) -->
          <div class="shrink-0 rounded-full overflow-hidden bg-[#F2F4F7]" style="width: 24px; height: 24px; border: 0.375px solid rgba(0, 0, 0, 0.08);">
            <img 
              v-if="userProfile.profilePhoto"
              :src="userProfile.profilePhoto"
              :alt="displayUserName"
              class="w-full h-full object-cover"
            />
            <!-- Initiales centrées - Poppins 14px Semibold -->
            <div v-else class="w-full h-full flex items-center justify-center" style="font-family: 'Poppins', sans-serif; font-weight: 600; font-size: 14px; line-height: 20px; color: #667085; text-align: center;">
              {{ displayInitials }}
            </div>
          </div>
          
          <!-- Nom utilisateur - Poppins 14px Medium, width: 118.5px, height: 15px -->
          <div class="flex-1" style="width: 118.5px; height: 15px;">
            <div class="truncate text-[#232528]" style="font-family: 'Poppins', sans-serif; font-weight: 500; font-size: 14px; line-height: 20px;">
              {{ displayUserName }}
            </div>
          </div>
          
          <!-- Chevron down 12px (plus grand) dans un container de 24px -->
          <div class="shrink-0 flex items-center justify-center rounded" style="width: 24px; height: 24px; padding: 6px; filter: drop-shadow(0px 1px 2px rgba(16, 24, 40, 0.05)); border-radius: 4px;">
            <svg style="width: 12px; height: 12px;" fill="none" stroke="#344054" stroke-width="1.8" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Main section - 267px -->
    <div class="flex-1 bg-[#F9FAFB] flex flex-col relative">
      <!-- Header 24px -->
      <div class="bg-white flex items-center justify-end relative" style="height: 24px; padding: 0px 16px; border-bottom: 0.5px solid #EAECF0;">
        <!-- Logo WINK centré en absolute -->
        <div class="absolute" style="width: 50.5px; height: 16px; left: calc(50% - 50.5px/2 + 0.75px); top: 4px;">
          <img src="/wink.png" alt="WINK" class="w-full h-full object-contain" />
        </div>
        
        <!-- Actions à droite -->
        <div class="flex items-center" style="gap: 2px;">
          <!-- Bell icon 10px -->
          <button class="flex items-center justify-center rounded" style="width: 20px; height: 20px; padding: 5px; border-radius: 4px; filter: drop-shadow(0px 0.5px 1px rgba(16, 24, 40, 0.05));">
            <svg style="width: 10px; height: 10px;" fill="none" stroke="#344054" stroke-width="1.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
            </svg>
          </button>
          
          <!-- Announcement icon 10px -->
          <button class="flex items-center justify-center rounded" style="width: 20px; height: 20px; padding: 5px; border-radius: 4px; filter: drop-shadow(0px 0.5px 1px rgba(16, 24, 40, 0.05));">
            <svg style="width: 10px; height: 10px;" fill="none" stroke="#344054" stroke-width="1.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 001.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 010 3.46" />
            </svg>
          </button>
          
          <!-- Help icon 10px -->
          <button class="flex items-center justify-center rounded" style="width: 20px; height: 20px; padding: 5px; border-radius: 4px; filter: drop-shadow(0px 0.5px 1px rgba(16, 24, 40, 0.05));">
            <svg style="width: 10px; height: 10px;" fill="none" stroke="#344054" stroke-width="1.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Content area (reste vide comme dans le Figma) -->
      <div class="flex-1"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { UserProfile, Workspace } from '~/composables/useSignupStore'

interface Props {
  userProfile: UserProfile
  workspace: Workspace
  highlightMode?: 'user' | 'company' // Mode de mise en évidence
}

const props = withDefaults(defineProps<Props>(), {
  highlightMode: 'user'
})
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
