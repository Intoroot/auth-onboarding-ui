import type { ReactNode } from 'react'
import type { Route } from '../hooks/useRoute'

export function TextLink({ to, children }: { to: Route; children: ReactNode }) {
  return (
    <a href={`#/${to}`} className="rounded font-medium text-ink underline decoration-line-strong decoration-1 underline-offset-4 transition-colors hover:decoration-current">
      {children}
    </a>
  )
}
