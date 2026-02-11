// Local Storage Helper Functions with TypeScript support
import type { User, JobListing, FreelanceProject, Scholarship, CandidateProfile, FreelancerProfile } from './types'

// Generic storage functions
function storageGet<T>(key: string): T | null {
  if (typeof window === 'undefined') return null
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : null
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error)
    return null
  }
}

function storageSet<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error(`Error writing ${key} to localStorage:`, error)
  }
}

function storageRemove(key: string): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error(`Error removing ${key} from localStorage:`, error)
  }
}

function storageClear(): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.clear()
  } catch (error) {
    console.error('Error clearing localStorage:', error)
  }
}

export const storage = {
  get: storageGet,
  set: storageSet,
  remove: storageRemove,
  clear: storageClear,
}

// Specific data functions
export const userData = {
  get: (): User | null => storage.get<User>('user'),
  set: (user: User) => storage.set('user', user),
  remove: () => storage.remove('user'),
}

export const candidateProfileData = {
  getAll: (): CandidateProfile[] => storage.get<CandidateProfile[]>('candidateProfiles') || [],
  add: (profile: CandidateProfile) => {
    const profiles = candidateProfileData.getAll()
    profiles.push(profile)
    storage.set('candidateProfiles', profiles)
  },
  update: (id: string, profile: CandidateProfile) => {
    const profiles = candidateProfileData.getAll()
    const index = profiles.findIndex(p => p.id === id)
    if (index !== -1) {
      profiles[index] = profile
      storage.set('candidateProfiles', profiles)
    }
  },
  remove: (id: string) => {
    const profiles = candidateProfileData.getAll()
    storage.set('candidateProfiles', profiles.filter(p => p.id !== id))
  },
}

export const freelancerProfileData = {
  getAll: (): FreelancerProfile[] => storage.get<FreelancerProfile[]>('freelancerProfiles') || [],
  add: (profile: FreelancerProfile) => {
    const profiles = freelancerProfileData.getAll()
    profiles.push(profile)
    storage.set('freelancerProfiles', profiles)
  },
  update: (id: string, profile: FreelancerProfile) => {
    const profiles = freelancerProfileData.getAll()
    const index = profiles.findIndex(p => p.id === id)
    if (index !== -1) {
      profiles[index] = profile
      storage.set('freelancerProfiles', profiles)
    }
  },
}

export const jobListingsData = {
  getAll: (): JobListing[] => storage.get<JobListing[]>('jobListings') || [],
  add: (job: JobListing) => {
    const jobs = jobListingsData.getAll()
    jobs.push(job)
    storage.set('jobListings', jobs)
  },
}

export const freelanceProjectsData = {
  getAll: (): FreelanceProject[] => storage.get<FreelanceProject[]>('freelanceProjects') || [],
  add: (project: FreelanceProject) => {
    const projects = freelanceProjectsData.getAll()
    projects.push(project)
    storage.set('freelanceProjects', projects)
  },
}

export const scholarshipsData = {
  getAll: (): Scholarship[] => storage.get<Scholarship[]>('scholarships') || [],
  add: (scholarship: Scholarship) => {
    const scholarships = scholarshipsData.getAll()
    scholarships.push(scholarship)
    storage.set('scholarships', scholarships)
  },
}

// Application tracking
interface ApplicationRecord {
  jobId?: string
  projectId?: string
  scholarshipId?: string
  appliedAt: string
}

export const applicationsData = {
  get: (userId: string): ApplicationRecord[] => {
    const key = `applications_${userId}`
    return storage.get<ApplicationRecord[]>(key) || []
  },
  add: (userId: string, application: { jobId?: string; projectId?: string; scholarshipId?: string }) => {
    const key = `applications_${userId}`
    const applications = applicationsData.get(userId)
    applications.push({ ...application, appliedAt: new Date().toISOString() })
    storage.set(key, applications)
  },
  hasApplied: (userId: string, id: string): boolean => {
    const applications = applicationsData.get(userId)
    return applications.some(app =>
      app.jobId === id || app.projectId === id || app.scholarshipId === id
    )
  },
}

// Initialize seed data if needed
export function initializeSeedData() {
  if (typeof window === 'undefined') return

  // Check if data already exists
  const hasData = storage.get('dataInitialized')
  if (hasData) return

  // Import and set seed data
  import('./seed-data').then(({ seedJobListings, seedFreelanceProjects, seedScholarships }) => {
    storage.set('jobListings', seedJobListings)
    storage.set('freelanceProjects', seedFreelanceProjects)
    storage.set('scholarships', seedScholarships)
    storage.set('candidateProfiles', [])
    storage.set('freelancerProfiles', [])
    storage.set('dataInitialized', true)
  })
}
