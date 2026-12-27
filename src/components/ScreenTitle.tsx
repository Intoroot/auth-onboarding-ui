import type { ReactNode } from 'react'

export function ScreenTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-7">
      <h1 tabIndex={-1} className="text-2xl font-semibold tracking-tight text-balance">{title}</h1>
      {children && <p className="mt-2 leading-relaxed text-pretty text-ink-soft">{children}</p>}
    </div>
  )
}
