import { Eye, EyeOff } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { MIN_PASSWORD, passwordStrength } from '../../lib/validate'
import { Field } from './Field'

interface Props {
  label?: string
  value: string
  onChange: (value: string) => void
  error?: string
  aside?: ReactNode
  /** A new password shows the strength meter and lets password managers suggest one. */
  isNew?: boolean
}

const levels = ['', 'Too short', 'Weak', 'Good', 'Strong']
const colors = ['', 'bg-danger', 'bg-amber-500', 'bg-emerald-500', 'bg-emerald-500']

export function PasswordField({ label = 'Password', value, onChange, error, aside, isNew = false }: Props) {
  const [visible, setVisible] = useState(false)
  const strength = passwordStrength(value)

  return (
    <div>
      <Field
        label={label}
        type={visible ? 'text' : 'password'}
        name={isNew ? 'new-password' : 'password'}
        autoComplete={isNew ? 'new-password' : 'current-password'}
        autoCapitalize="none"
        spellCheck={false}
        value={value}
        onChange={onChange}
        error={error}
        hint={isNew && !value ? `At least ${MIN_PASSWORD} characters.` : undefined}
        aside={aside}
        action={
          <button
            type="button"
            aria-label="Show password"
            aria-pressed={visible}
            onClick={() => setVisible(!visible)}
            className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-xl text-ink-mute hover:text-ink"
          >
            {visible ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        }
      />
      {isNew && value && (
        <div className="mt-2 flex items-center gap-3">
          <div className="flex flex-1 gap-1" aria-hidden="true">
            {[1, 2, 3, 4].map((level) => (
              <span key={level} className={`h-1 flex-1 rounded-full transition-colors duration-200 ${level <= strength ? colors[strength] : 'bg-line-strong'}`} />
            ))}
          </div>
          <span role="status" className="w-16 text-right text-xs text-ink-soft">
            <span className="sr-only">Password strength: </span>{levels[strength]}
          </span>
        </div>
      )}
    </div>
  )
}
