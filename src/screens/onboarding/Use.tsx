import { useState, type FormEvent } from 'react'
import { ScreenTitle } from '../../components/ScreenTitle'
import { Button } from '../../components/ui/Button'
import { FormError } from '../../components/ui/FormError'
import { useCases } from '../../config'
import { go } from '../../hooks/useRoute'
import type { OnboardingProps } from '../../types'

export function Use({ draft, update }: OnboardingProps) {
  const [error, setError] = useState('')

  function submit(event: FormEvent) {
    event.preventDefault()
    if (draft.useCase) return go('team')
    setError('Choose the one that fits best. You can change it later.')
  }

  return (
    <>
      <ScreenTitle title="What will you use it for?">We’ll add a few starter pages to match.</ScreenTitle>
      <form noValidate onSubmit={submit} className="space-y-6">
        <fieldset>
          <legend className="sr-only">Main use</legend>
          <div className="grid grid-cols-2 gap-2.5">
            {useCases.map(({ id, name, icon: Icon }) => (
              <label key={id} className="relative flex cursor-pointer flex-col gap-3 rounded-xl border border-field-line bg-raised p-3.5 font-medium transition-colors hover:bg-hover has-checked:border-accent-text has-checked:bg-accent-text/10 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-text">
                <input
                  type="radio" name="use" value={id} checked={draft.useCase === id}
                  onChange={() => { update({ useCase: id }); setError('') }}
                  className="absolute inset-0 cursor-pointer opacity-0"
                />
                <Icon size={18} aria-hidden="true" className={draft.useCase === id ? 'text-accent-text' : 'text-ink-mute'} />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
        <FormError>{error}</FormError>
        <Button type="submit" className="w-full">Continue</Button>
      </form>
    </>
  )
}
