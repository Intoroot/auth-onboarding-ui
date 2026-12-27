import { useState } from 'react'

export const CODE_LENGTH = 6

interface Props {
  value: string
  onChange: (value: string) => void
  onComplete: (value: string) => void
  invalid?: boolean
  describedBy?: string
}

/**
 * One real input under six drawn boxes, so pasting, autofill from messages
 * and screen readers all work as they do in a normal field.
 */
export function CodeInput({ value, onChange, onComplete, invalid = false, describedBy }: Props) {
  const [focused, setFocused] = useState(false)
  const active = Math.min(value.length, CODE_LENGTH - 1)

  function handle(text: string) {
    const code = text.replace(/\D/g, '').slice(0, CODE_LENGTH)
    onChange(code)
    if (code.length === CODE_LENGTH && code !== value) onComplete(code)
  }

  return (
    <div className="relative">
      <input
        data-first
        aria-label={`${CODE_LENGTH}-digit code`}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        inputMode="numeric"
        autoComplete="one-time-code"
        name="code"
        value={value}
        onChange={(event) => handle(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        // Typing always continues at the end, where the highlighted box is.
        onSelect={(event) => {
          const field = event.currentTarget
          const end = field.value.length
          if (field.selectionStart === field.selectionEnd && field.selectionEnd !== end) field.setSelectionRange(end, end)
        }}
        className="absolute inset-0 z-10 size-full cursor-text text-base opacity-0"
      />
      <div aria-hidden="true" className="grid grid-cols-6 gap-2">
        {Array.from({ length: CODE_LENGTH }, (_, i) => (
          <span
            key={i}
            className={`grid h-13 place-items-center rounded-xl border bg-raised text-lg font-semibold tabular-nums transition-[border-color,box-shadow] duration-150 ${
              invalid ? 'border-danger' : focused && i === active ? 'border-accent-text ring-3 ring-accent-text/20' : 'border-field-line'
            }`}
          >
            {value[i] ?? ''}
          </span>
        ))}
      </div>
    </div>
  )
}
