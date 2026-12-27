import { LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes } from 'react'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'quiet'
  loading?: boolean
}

const variants = {
  solid: 'bg-solid text-on-solid hover:bg-solid-hover',
  outline: 'border border-field-line bg-raised text-ink hover:bg-hover',
  quiet: 'text-ink-soft hover:bg-hover hover:text-ink',
}

export function Button({ variant = 'solid', loading = false, type = 'button', className = '', children, onClick, ...rest }: Props) {
  return (
    <button
      type={type}
      // aria-disabled keeps keyboard focus on the button while it loads.
      aria-disabled={loading || undefined}
      onClick={loading ? (event) => event.preventDefault() : onClick}
      className={`inline-flex h-11 items-center justify-center gap-2.5 rounded-xl px-4 font-medium transition-[background-color,scale] duration-150 active:scale-[0.985] disabled:opacity-50 aria-disabled:cursor-default ${variants[variant]} ${className}`}
      {...rest}
    >
      {loading && <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />}
      {children}
    </button>
  )
}
