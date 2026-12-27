import { useState, type FormEvent } from 'react'
import { ScreenTitle } from '../../components/ScreenTitle'
import { TextLink } from '../../components/TextLink'
import { Button } from '../../components/ui/Button'
import { Field } from '../../components/ui/Field'
import { FormError } from '../../components/ui/FormError'
import { PasswordField } from '../../components/ui/PasswordField'
import { SocialButtons } from '../../components/ui/SocialButtons'
import { useRequest } from '../../hooks/useRequest'
import { signIn } from '../../lib/mockApi'
import { focusFirstError } from '../../lib/focus'
import { emailError } from '../../lib/validate'

export function SignIn({ notice, onDone }: { notice?: string; onDone: () => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const request = useRequest()

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = { email: emailError(email), password: password ? undefined : 'Enter your password.' }
    setErrors(found)
    if (found.email || found.password) return focusFirstError(event.currentTarget)
    request.run(() => signIn(email, password), onDone)
  }

  return (
    <>
      <ScreenTitle title="Welcome back">Sign in to pick up where you left off.</ScreenTitle>
      {notice && <p role="status" className="mb-5 rounded-xl border border-line-strong bg-raised px-3.5 py-2.5 text-[13px]">{notice}</p>}
      <SocialButtons request={request} onDone={onDone} />
      <form noValidate onSubmit={submit} className="space-y-4">
        <Field
          data-first
          label="Email" type="email" name="email" autoComplete="email" placeholder="name@example.com"
          value={email} onChange={(value) => { setEmail(value); setErrors({ ...errors, email: undefined }) }} error={errors.email}
        />
        <PasswordField
          value={password} onChange={(value) => { setPassword(value); setErrors({ ...errors, password: undefined }) }} error={errors.password}
          aside={<a href="#/forgot-password" className="rounded text-[13px] text-ink-soft underline-offset-4 hover:text-ink hover:underline">Forgot password?</a>}
        />
        <FormError>{request.error}</FormError>
        <Button type="submit" className="w-full" loading={request.pending === 'submit'}>Sign in</Button>
      </form>
      <p className="mt-6 text-center text-ink-soft">New here? <TextLink to="sign-up">Create an account</TextLink></p>
    </>
  )
}
