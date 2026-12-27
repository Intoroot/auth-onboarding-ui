import { useState, type FormEvent } from 'react'
import { ScreenTitle } from '../../components/ScreenTitle'
import { TextLink } from '../../components/TextLink'
import { Button } from '../../components/ui/Button'
import { Field } from '../../components/ui/Field'
import { FormError } from '../../components/ui/FormError'
import { useRequest } from '../../hooks/useRequest'
import { focusFirstError } from '../../lib/focus'
import { sendCode } from '../../lib/mockApi'
import { emailError } from '../../lib/validate'

export function ForgotPassword({ onSent }: { onSent: (email: string) => void }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const request = useRequest()

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = emailError(email)
    setError(found)
    if (found) return focusFirstError(event.currentTarget)
    request.run(() => sendCode(email), () => onSent(email.trim()))
  }

  return (
    <>
      <ScreenTitle title="Reset your password">Enter your email and we’ll send you a 6-digit code.</ScreenTitle>
      <form noValidate onSubmit={submit} className="space-y-4">
        <Field
          data-first
          label="Email" type="email" name="email" autoComplete="email" placeholder="name@example.com"
          value={email} onChange={(value) => { setEmail(value); setError(undefined) }} error={error}
        />
        <FormError>{request.error}</FormError>
        <Button type="submit" className="w-full" loading={request.pending === 'submit'}>Send code</Button>
      </form>
      <p className="mt-6 text-center text-ink-soft">Remembered it? <TextLink to="sign-in">Sign in</TextLink></p>
    </>
  )
}
