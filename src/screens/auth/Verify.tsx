import { useEffect, useState, type FormEvent } from 'react'
import { ScreenTitle } from '../../components/ScreenTitle'
import { TextLink } from '../../components/TextLink'
import { Button } from '../../components/ui/Button'
import { CODE_LENGTH, CodeInput } from '../../components/ui/CodeInput'
import { FormError } from '../../components/ui/FormError'
import { useRequest } from '../../hooks/useRequest'
import { sendCode, verifyCode } from '../../lib/mockApi'

const RESEND_AFTER = 30

interface Props {
  email: string
  /** Where "Change email" goes back to. */
  from: 'sign-up' | 'forgot-password'
  onDone: () => void
}

export function Verify({ email, from, onDone }: Props) {
  const [code, setCode] = useState('')
  const [seconds, setSeconds] = useState(RESEND_AFTER)
  const request = useRequest()
  const resend = useRequest()

  useEffect(() => {
    if (seconds === 0) return
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])

  const check = (value: string) => request.run(() => verifyCode(email, value), onDone)

  function submit(event: FormEvent) {
    event.preventDefault()
    if (code.length < CODE_LENGTH) return request.setError(`Enter all ${CODE_LENGTH} digits of the code.`)
    check(code)
  }

  return (
    <>
      <ScreenTitle title="Check your email">
        We sent a {CODE_LENGTH}-digit code to {email ? <strong className="font-medium break-words text-ink">{email}</strong> : 'your email address'}.
      </ScreenTitle>
      <form noValidate onSubmit={submit} className="space-y-4">
        <CodeInput
          value={code}
          onChange={(value) => { setCode(value); request.setError('') }}
          onComplete={check}
          invalid={Boolean(request.error)}
          describedBy="code-error"
        />
        <FormError id="code-error">{request.error}</FormError>
        <Button type="submit" className="w-full" loading={request.pending === 'submit'}>Continue</Button>
      </form>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-ink-soft">
        {seconds > 0 ? (
          <span className="tabular-nums">Send a new code in {seconds}s</span>
        ) : (
          <button
            type="button"
            onClick={() => resend.run(() => sendCode(email), () => { setSeconds(RESEND_AFTER); setCode(''); request.setError('') })}
            className="rounded font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current"
          >
            {resend.pending ? 'Sending…' : 'Send a new code'}
          </button>
        )}
        <TextLink to={from}>Change email</TextLink>
      </div>
    </>
  )
}
