import { Check } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { ScreenTitle } from '../../components/ScreenTitle'
import { Button } from '../../components/ui/Button'
import { Field } from '../../components/ui/Field'
import { accents } from '../../config'
import { focusFirstError } from '../../lib/focus'
import { go } from '../../hooks/useRoute'
import type { OnboardingProps } from '../../types'

export function Workspace({ draft, update }: OnboardingProps) {
  const [error, setError] = useState<string>()

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (draft.workspace.trim()) return go('use')
    setError('Give your workspace a name.')
    focusFirstError(event.currentTarget)
  }

  return (
    <>
      <ScreenTitle title="Name your workspace">Most people use their company or team name.</ScreenTitle>
      <form noValidate onSubmit={submit} className="space-y-6">
        <Field
          data-first
          label="Workspace name" name="organization" autoComplete="organization" maxLength={40} placeholder="Northwind"
          value={draft.workspace} onChange={(workspace) => { update({ workspace }); setError(undefined) }} error={error}
        />
        <fieldset>
          <legend className="mb-2.5 font-medium">Color</legend>
          <div className="flex gap-3">
            {accents.map(({ id, name }) => (
              // data-accent gives each swatch its own colors from index.css.
              <label key={id} data-accent={id} title={name} className="relative grid size-11 cursor-pointer place-items-center rounded-full bg-panel text-white ring-offset-3 ring-offset-canvas transition-shadow has-checked:ring-2 has-checked:ring-accent-text has-focus-visible:outline-2 has-focus-visible:outline-offset-6 has-focus-visible:outline-accent-text">
                <input type="radio" name="accent" checked={draft.accent === id} onChange={() => update({ accent: id })} aria-label={name} className="absolute inset-0 cursor-pointer opacity-0" />
                {draft.accent === id && <Check size={18} strokeWidth={2.5} aria-hidden="true" />}
              </label>
            ))}
          </div>
        </fieldset>
        <Button type="submit" className="w-full">Continue</Button>
      </form>
    </>
  )
}
