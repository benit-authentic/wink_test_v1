import { defineStore } from 'pinia'

export interface UserProfile {
  firstName: string
  lastName: string
  email: string
  profilePhoto: string | null
  // Step 3 fields
  jobTitle: string
  department: string
  teamSize: string
  usageGoals: string[]
  referralSource: string
}

export interface Workspace {
  companyName: string
  companyDescription: string
  website: string
  companyLogo: string | null
}

export const useSignupStore = defineStore('signup', {
  state: () => ({
    userProfile: {
      firstName: '',
      lastName: '',
      email: '',
      profilePhoto: null,
      jobTitle: '',
      department: '',
      teamSize: '',
      usageGoals: [],
      referralSource: ''
    } as UserProfile,
    workspace: {
      companyName: '',
      companyDescription: '',
      website: '',
      companyLogo: null
    } as Workspace,
    currentStep: 1
  }),
  
  getters: {
    userInitials(): string {
      const first = this.userProfile.firstName.charAt(0).toUpperCase()
      const last = this.userProfile.lastName.charAt(0).toUpperCase()
      return `${first}${last}` || 'AP'
    },
    hasProfilePhoto(): boolean {
      return !!this.userProfile.profilePhoto
    },
    hasCompanyLogo(): boolean {
      return !!this.workspace.companyLogo
    }
  },
  
  actions: {
    updateUserProfile(data: Partial<UserProfile>) {
      this.userProfile = { ...this.userProfile, ...data }
    },
    updateWorkspace(data: Partial<Workspace>) {
      this.workspace = { ...this.workspace, ...data }
    },
    setCurrentStep(step: number) {
      this.currentStep = step
    },
    removeProfilePhoto() {
      this.userProfile.profilePhoto = null
    },
    removeCompanyLogo() {
      this.workspace.companyLogo = null
    }
  }
})
