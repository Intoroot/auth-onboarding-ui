import type { LucideIcon } from 'lucide-react'

export type Accent = 'violet' | 'blue' | 'green' | 'rose' | 'amber'

export interface UseCase {
  id: string
  name: string
  icon: LucideIcon
  starters: string[]
}

/** Everything collected during onboarding. The panel preview reads it live. */
export interface Draft {
  name: string
  /** Object URL of the chosen photo. */
  photo?: string
  workspace: string
  accent: Accent
  useCase?: string
  invites: string[]
}

export interface OnboardingProps {
  draft: Draft
  update: (patch: Partial<Draft>) => void
}
