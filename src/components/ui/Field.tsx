import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { CircleAlert } from 'lucide-react'

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  hint?: string
  /** Sits at the right end of the label row, such as "Forgot password?". */
  aside?: ReactNode
  /** Sits inside the field, at the right. */
  action?: ReactNode
}

export function Field({ label, value, onChange, error, hint, aside, action, className = '', ...rest }: Props) {
  const id = useId()
  const note = error || hint

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <label htmlFor={id} className="font-medium">{label}</label>
        {aside}
      </div>
      <div className="relative">
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={note ? `${id}-note` : undefined}
          className={`h-11 w-full rounded-xl border border-field-line bg-raised px-3.5 text-base outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-ink-mute focus:border-accent-text focus:ring-3 focus:ring-accent-text/20 aria-invalid:border-danger aria-invalid:focus:ring-danger/20 sm:text-sm ${action ? 'pr-12' : ''} ${className}`}
          {...rest}
        />
        {action}
      </div>
      {note && (
        <p id={`${id}-note`} className={`mt-1.5 flex items-start gap-1.5 text-[13px] leading-snug ${error ? 'text-danger' : 'text-ink-mute'}`}>
          {error && <CircleAlert size={14} className="mt-0.5 shrink-0" aria-hidden="true" />}
          {note}
        </p>
      )}
    </div>
  )
}
