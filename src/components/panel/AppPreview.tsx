import { FileText, House, Inbox, Search, Settings } from 'lucide-react'
import type { ReactNode } from 'react'
import { useCases } from '../../config'
import type { Route } from '../../hooks/useRoute'
import { initials } from '../../lib/validate'
import type { Draft } from '../../types'
import { Avatar } from '../ui/Avatar'

/** Outlines the part of the preview that the current step changes. */
function Spot({ on, className = '', children }: { on: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={`rounded-xl ring-2 transition-shadow duration-300 ${on ? 'ring-accent-text' : 'ring-transparent'} ${className}`}>
      {children}
    </div>
  )
}

const Bar = ({ className }: { className: string }) => <span className={`block h-2 rounded-full bg-line-strong ${className}`} />

const widths = ['w-3/5', 'w-2/5', 'w-1/2']

/** The workspace being set up. It fills in as people type. */
export function AppPreview({ draft, step }: { draft: Draft; step: Route }) {
  const firstName = draft.name.trim().split(/\s+/)[0]
  const useCase = useCases.find((item) => item.id === draft.useCase)
  const people = draft.invites.slice(0, 4)
  const hidden = draft.invites.length - people.length

  return (
    <div className="flex h-[34rem] w-[46rem] overflow-hidden rounded-2xl border border-line-strong bg-canvas text-ink shadow-[0_32px_80px_-16px_rgb(0_0_0/0.55)]">
      <div className="flex w-52 shrink-0 flex-col border-r border-line bg-sunken p-3">
        <Spot on={step === 'workspace'}>
          <div className="flex items-center gap-2.5 p-1.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-panel text-xs font-semibold text-white">
              {initials(draft.workspace) || <span className="size-2.5 rounded-sm bg-white/60" />}
            </span>
            {draft.workspace.trim() ? <span className="truncate font-medium">{draft.workspace}</span> : <Bar className="w-24" />}
          </div>
        </Spot>
        <div className="mt-4 space-y-0.5 text-[13px] text-ink-soft">
          {[{ icon: House, name: 'Home' }, { icon: Inbox, name: 'Inbox' }, { icon: Search, name: 'Search' }, { icon: Settings, name: 'Settings' }].map(({ icon: Icon, name }, i) => (
            <div key={name} className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 ${i === 0 ? 'bg-hover text-ink' : ''}`}>
              <Icon size={15} /> {name}
            </div>
          ))}
        </div>
        <Spot on={step === 'profile'} className="mt-auto">
          <div className="flex items-center gap-2.5 p-1.5">
            <Avatar name={draft.name} photo={draft.photo} className="size-8 text-xs" />
            {draft.name.trim() ? <span className="truncate text-[13px]">{draft.name}</span> : <Bar className="w-20" />}
          </div>
        </Spot>
      </div>

      <div className="min-w-0 flex-1 p-7">
        <p className="max-w-80 truncate text-xl font-semibold tracking-tight">{firstName ? `Welcome, ${firstName}` : 'Welcome'}</p>

        <Spot on={step === 'team'} className="mt-3 w-fit">
          <div className="flex h-9 items-center gap-2.5 px-1.5">
            <div className="flex -space-x-1.5">
              <Avatar name={draft.name} photo={draft.photo} className="relative z-10 size-7 text-[10px] ring-2 ring-canvas" />
              {people.map((email) => (
                <span key={email} className="grid size-7 animate-rise place-items-center rounded-full bg-raised text-[11px] font-semibold uppercase ring-2 ring-canvas">
                  {email[0]}
                </span>
              ))}
              {hidden > 0 && <span className="grid size-7 place-items-center rounded-full bg-raised text-[10px] font-semibold ring-2 ring-canvas">+{hidden}</span>}
            </div>
            <span className="text-[13px] text-ink-mute">{draft.invites.length ? `${draft.invites.length} invited` : 'Only you so far'}</span>
          </div>
        </Spot>

        <Spot on={step === 'use'} className="mt-5">
          <div className="space-y-2.5 p-1.5">
            {(useCase?.starters ?? ['', '', '']).map((name, i) => (
              <div key={name || i} className={`flex items-center gap-3.5 rounded-xl border border-line bg-raised p-4 ${name ? 'animate-rise' : ''}`}>
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-text/15 text-accent-text"><FileText size={16} /></span>
                <span className="flex-1 space-y-2">
                  {name ? <span className="block text-[13px] leading-none font-medium">{name}</span> : <Bar className={widths[i]} />}
                  <Bar className={`${widths[(i + 1) % 3]} opacity-50`} />
                </span>
              </div>
            ))}
          </div>
        </Spot>
      </div>
    </div>
  )
}
