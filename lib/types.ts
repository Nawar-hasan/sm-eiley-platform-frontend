export interface Candidate {
  id: string
  name: string
  title: string
  location: string
  skills: string[]
  experience: number
  bio: string
  phone: string
  cvFile?: File | string
  createdAt: string
  userId: string
}

export interface FreelanceGig {
  id: string
  title: string
  description: string
  category: string
  budget: { min: number; max: number }
  isRemote: boolean
  deadline: string
  skills: string[]
  postedBy: string
  createdAt: string
}

export interface Scholarship {
  id: string
  title: string
  organization: string
  description: string
  deadline: string
  amount?: string
  eligibility: string[]
  link?: string
  country: string
  createdAt: string
}

export interface ScholarshipApplication {
  id: string
  scholarshipId: string
  name: string
  phone: string
  university: string
  motivation: string
  attachments: File[] | string[]
  createdAt: string
  userId: string
}
