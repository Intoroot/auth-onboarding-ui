import { useState, type FormEvent } from 'react'
import { ScreenTitle } from '../../components/ScreenTitle'
import { Button } from '../../components/ui/Button'
import { FormError } from '../../components/ui/FormError'
import { PasswordField } from '../../components/ui/PasswordField'
import { useRequest } from '../../hooks/useRequest'
import { focusFirstError } from '../../lib/focus'
import { setNewPassword } from '../../lib/mockApi'
import { newPasswordError } from '../../lib/validate'

export function NewPassword({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string>()
  const request = useRequest()

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = newPasswordError(password)
    setError(found)
    if (found) return focusFirstError(event.currentTarget)
    request.run(() => setNewPassword(password), onDone)
  }

  return (
    <>
      <ScreenTitle title="Choose a new password">You’ll use it the next time you sign in.</ScreenTitle>
      <form noValidate onSubmit={submit} className="space-y-4">
        <PasswordField isNew label="New password" value={password} onChange={(value) => { setPassword(value); setError(undefined) }} error={error} />
        <FormError>{request.error}</FormError>
        <Button type="submit" className="w-full" loading={request.pending === 'submit'}>Save password</Button>
      </form>
    </>
  )
}
