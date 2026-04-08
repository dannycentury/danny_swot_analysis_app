// SWOT Analysis Data Structure
export interface SWOTData {
  objective: string
  strengths: string[]
  weaknesses: string[]
  opportunities: string[]
  threats: string[]
}

// Form step types
export type FormStep = 'objective' | 'internal' | 'external' | 'review'

// Export empty data template
export const emptySWOTData: SWOTData = {
  objective: '',
  strengths: [],
  weaknesses: [],
  opportunities: [],
  threats: [],
}
