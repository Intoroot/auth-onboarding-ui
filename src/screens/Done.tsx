import { Check } from 'lucide-react'
import { ScreenTitle } from '../components/ScreenTitle'
import { Button } from '../components/ui/Button'
import { appUrl } from '../config'
import type { Draft } from '../types'

interface Props {
  draft: Draft
  /** False after signing in, true after onboarding. */
  isNew: boolean
}

export function Done({ draft, isNew }: Props) {
  const firstName = draft.name.trim().split(/\s+/)[0]
  const count = draft.invites.length

  return (
    <>
      <span aria-hidden="true" className="mb-6 grid size-12 animate-rise place-items-center rounded-2xl bg-panel text-white"><Check size={22} strokeWidth={2.5} /></span>
      {isNew ? (
        <ScreenTitle title={firstName ? `You’re all set, ${firstName}` : 'You’re all set'}>
          <span className="break-words">{draft.workspace.trim() || 'Your workspace'}</span> is ready.
          {count > 0 && ` We invited ${count} ${count === 1 ? 'person' : 'people'} to join you.`}
        </ScreenTitle>
      ) : (
        <ScreenTitle title="You’re signed in">Your workspace is ready when you are.</ScreenTitle>
      )}
      <Button className="w-full" onClick={() => location.assign(appUrl)}>Open workspace</Button>
    </>
  )
}
