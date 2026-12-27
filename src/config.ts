import { Code2, Handshake, Megaphone, Palette, Rocket, User } from 'lucide-react'
import type { Accent, UseCase } from './types'

/** Your product. Edit these first. */
export const brand = {
  name: 'Intoroot',
  headline: 'Good work starts with a clear place to do it.',
  subline: 'Plan projects, share files and keep your team on course.',
}

/** Where the last button goes. Change it to the address of your app. */
export const appUrl = './'

export const accents: { id: Accent; name: string }[] = [
  { id: 'violet', name: 'Violet' },
  { id: 'blue', name: 'Blue' },
  { id: 'green', name: 'Green' },
  { id: 'rose', name: 'Rose' },
  { id: 'amber', name: 'Amber' },
]

/** Choices on the "What will you use it for?" step. `starters` fill the preview. */
export const useCases: UseCase[] = [
  { id: 'product', name: 'Product', icon: Rocket, starters: ['Roadmap', 'Release checklist', 'User feedback'] },
  { id: 'design', name: 'Design', icon: Palette, starters: ['Design reviews', 'Brand assets', 'Research notes'] },
  { id: 'engineering', name: 'Engineering', icon: Code2, starters: ['Sprint board', 'Bug triage', 'Architecture notes'] },
  { id: 'marketing', name: 'Marketing', icon: Megaphone, starters: ['Content calendar', 'Campaign plan', 'Launch emails'] },
  { id: 'clients', name: 'Client work', icon: Handshake, starters: ['Client briefs', 'Approvals', 'Invoices'] },
  { id: 'personal', name: 'Personal', icon: User, starters: ['Weekly plan', 'Reading list', 'Ideas'] },
]
