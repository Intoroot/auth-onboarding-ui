import { useState, type FormEvent } from 'react'
import { ScreenTitle } from '../../components/ScreenTitle'
import { TextLink } from '../../components/TextLink'
import { Button } from '../../components/ui/Button'
import { Field } from '../../components/ui/Field'
import { FormError } from '../../components/ui/FormError'
import { PasswordField } from '../../components/ui/PasswordField'
import { SocialButtons } from '../../components/ui/SocialButtons'
import { useRequest } from '../../hooks/useRequest'
import { focusFirstError } from '../../lib/focus'
import { signUp } from '../../lib/mockApi'
import { emailError, newPasswordError } from '../../lib/validate'

interface Props {
  onEmail: (email: string) => void
  onSocial: () => void
}

export function SignUp({ onEmail, onSocial }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const request = useRequest()

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = { email: emailError(email), password: newPasswordError(password) }
    setErrors(found)
    if (found.email || found.password) return focusFirstError(event.currentTarget)
    request.run(() => signUp(email, password), () => onEmail(email.trim()))
  }

  return (
    <>
      <ScreenTitle title="Create your account">It takes about two minutes to set up your workspace.</ScreenTitle>
      <SocialButtons request={request} onDone={onSocial} />
      <form noValidate onSubmit={submit} className="space-y-4">
        <Field
          data-first
          label="Email" type="email" name="email" autoComplete="email" placeholder="name@example.com"
          value={email} onChange={(value) => { setEmail(value); setErrors({ ...errors, email: undefined }) }} error={errors.email}
        />
        <PasswordField isNew value={password} onChange={(value) => { setPassword(value); setErrors({ ...errors, password: undefined }) }} error={errors.password} />
        <FormError>{request.error}</FormError>
        <Button type="submit" className="w-full" loading={request.pending === 'submit'}>Create account</Button>
      </form>
      {/* Link these to your own pages. */}
      <p className="mt-4 text-center text-[13px] leading-relaxed text-ink-mute">
        By creating an account, you agree to the <a href="#/sign-up" className="rounded underline underline-offset-2 hover:text-ink">Terms</a> and <a href="#/sign-up" className="rounded underline underline-offset-2 hover:text-ink">Privacy Policy</a>.
      </p>
      <p className="mt-6 text-center text-ink-soft">Already have an account? <TextLink to="sign-in">Sign in</TextLink></p>
    </>
  )
}
