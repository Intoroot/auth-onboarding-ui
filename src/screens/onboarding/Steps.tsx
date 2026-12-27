import { ArrowLeft } from 'lucide-react'
import type { Route } from '../../hooks/useRoute'

/** The order of onboarding. Add, remove or move steps here and in App.tsx. */
export const steps: Route[] = ['profile', 'workspace', 'use', 'team']

export function Steps({ current }: { current: Route }) {
  const index = steps.indexOf(current)
  const previous = steps[index - 1]

  return (
    <div className="mb-8">
      <div className="flex h-6 items-center justify-between text-[13px] text-ink-mute">
        <span>Step {index + 1} of {steps.length}</span>
        {previous && (
          <a href={`#/${previous}`} className="-mr-2 inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 hover:bg-hover hover:text-ink">
            <ArrowLeft size={14} aria-hidden="true" /> Back
          </a>
        )}
      </div>
      <div aria-hidden="true" className="mt-3 flex gap-1.5">
        {steps.map((step, i) => (
          <span key={step} className="h-1 flex-1 overflow-hidden rounded-full bg-line-strong">
            <span className={`block h-full origin-left rounded-full bg-accent-text transition-transform duration-500 ${i <= index ? '' : 'scale-x-0'}`} />
          </span>
        ))}
      </div>
    </div>
  )
}
