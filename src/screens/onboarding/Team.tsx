import { X } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { ScreenTitle } from '../../components/ScreenTitle'
import { Button } from '../../components/ui/Button'
import { Field } from '../../components/ui/Field'
import { FormError } from '../../components/ui/FormError'
import { useRequest } from '../../hooks/useRequest'
import { finishOnboarding } from '../../lib/mockApi'
import { isEmail } from '../../lib/validate'
import type { OnboardingProps } from '../../types'

const MAX_INVITES = 20

export function Team({ draft, update, onDone }: OnboardingProps & { onDone: () => void }) {
  const [text, setText] = useState('')
  const [error, setError] = useState<string>()
  const request = useRequest()
  const form = useRef<HTMLFormElement>(null)

  const focusField = () => form.current?.querySelector('input')?.focus()

  /** Adds what was typed or pasted. Several emails can be split by commas or spaces. */
  function add() {
    const emails = text.toLowerCase().split(/[\s,;]+/).filter(Boolean)
    const wrong = emails.find((email) => !isEmail(email))
    if (wrong) {
      setError(`“${wrong}” isn’t a full email address.`)
      focusField()
      return false
    }
    const invites = [...new Set([...draft.invites, ...emails])]
    if (invites.length > MAX_INVITES) {
      setError(`You can invite up to ${MAX_INVITES} people now, and more later.`)
      focusField()
      return false
    }
    update({ invites })
    setText('')
    return true
  }

  function finish() {
    request.run(finishOnboarding, onDone)
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    // Enter adds the typed email first. With an empty field it finishes.
    if (text.trim()) {
      if (add()) focusField()
    } else if (draft.invites.length) {
      finish()
    } else {
      setError('Enter an email address, or skip this step.')
      focusField()
    }
  }

  return (
    <>
      <ScreenTitle title="Invite your teammates">Work is easier with company. You can also do this later.</ScreenTitle>
      <form ref={form} noValidate onSubmit={submit} className="space-y-4">
        <Field
          data-first
          label="Email" type="text" inputMode="email" autoComplete="off" autoCapitalize="none" spellCheck={false} name="invite" placeholder="teammate@example.com" className="pr-20"
          value={text} onChange={(value) => { setText(value); setError(undefined) }} error={error}
          action={<button type="submit" className="absolute inset-y-1 right-1 rounded-lg px-3.5 font-medium text-ink-soft hover:bg-hover hover:text-ink">Add</button>}
        />
        {draft.invites.length > 0 && (
          <ul aria-label="People to invite" className="max-h-52 divide-y divide-line overflow-y-auto rounded-xl border border-line">
            {draft.invites.map((email) => (
              <li key={email} className="flex animate-rise items-center gap-3 py-1.5 pr-1.5 pl-3.5">
                <span className="min-w-0 flex-1 truncate">{email}</span>
                <button
                  type="button" aria-label={`Remove ${email}`}
                  onClick={() => { update({ invites: draft.invites.filter((item) => item !== email) }); focusField() }}
                  className="grid size-9 place-items-center rounded-lg text-ink-mute hover:bg-hover hover:text-ink"
                >
                  <X size={15} />
                </button>
              </li>
            ))}
          </ul>
        )}
        <FormError>{request.error}</FormError>
        <div className="space-y-2 pt-1">
          <Button className="w-full" loading={request.pending !== null && draft.invites.length > 0} disabled={!draft.invites.length && !text.trim()} onClick={() => { if (!text.trim() || add()) finish() }}>
            {draft.invites.length ? `Send ${draft.invites.length === 1 ? 'invite' : `${draft.invites.length} invites`}` : 'Send invites'}
          </Button>
          {!draft.invites.length && <Button variant="quiet" className="w-full" loading={request.pending !== null} onClick={finish}>Skip for now</Button>}
        </div>
      </form>
    </>
  )
}
