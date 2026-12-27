import { useRef, useState, type FormEvent } from 'react'
import { ScreenTitle } from '../../components/ScreenTitle'
import { Avatar } from '../../components/ui/Avatar'
import { Button } from '../../components/ui/Button'
import { Field } from '../../components/ui/Field'
import { focusFirstError } from '../../lib/focus'
import { go } from '../../hooks/useRoute'
import type { OnboardingProps } from '../../types'

/** SVG is left out on purpose: opened in its own tab, an SVG can run scripts. */
const photoTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif']
const MAX_PHOTO = 5 * 1024 * 1024

export function Profile({ draft, update }: OnboardingProps) {
  const [error, setError] = useState<string>()
  const [photoError, setPhotoError] = useState('')
  const picker = useRef<HTMLInputElement>(null)

  function setPhoto(file?: File) {
    if (file && !photoTypes.includes(file.type)) return setPhotoError('Choose a PNG, JPG, WebP, GIF or AVIF image.')
    if (file && file.size > MAX_PHOTO) return setPhotoError('Choose an image smaller than 5 MB.')
    setPhotoError('')
    if (draft.photo) URL.revokeObjectURL(draft.photo)
    update({ photo: file && URL.createObjectURL(file) })
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (draft.name.trim()) return go('workspace')
    setError('Enter your name.')
    focusFirstError(event.currentTarget)
  }

  return (
    <>
      <ScreenTitle title="What should we call you?">Your teammates will see this name and photo.</ScreenTitle>
      <form noValidate onSubmit={submit} className="space-y-6">
        <div>
          <div className="flex items-center gap-4">
            <Avatar name={draft.name} photo={draft.photo} className="size-16 text-lg" />
            <Button variant="outline" onClick={() => picker.current?.click()}>{draft.photo ? 'Change photo' : 'Add a photo'}</Button>
            {draft.photo && <Button variant="quiet" className="-ml-2" onClick={() => setPhoto()}>Remove</Button>}
            <input
              ref={picker} type="file" hidden aria-label="Photo" accept={photoTypes.join(',')}
              onChange={(event) => { const file = event.target.files?.[0]; if (file) setPhoto(file); event.target.value = '' }}
            />
          </div>
          <p role="alert" className="text-[13px] text-danger not-empty:mt-2">{photoError}</p>
        </div>
        <Field
          data-first
          label="Full name" name="name" autoComplete="name" maxLength={60} placeholder="Alex Morgan"
          value={draft.name} onChange={(name) => { update({ name }); setError(undefined) }} error={error}
        />
        <Button type="submit" className="w-full">Continue</Button>
      </form>
    </>
  )
}
