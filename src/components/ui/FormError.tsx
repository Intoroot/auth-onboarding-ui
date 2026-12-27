import { CircleAlert } from 'lucide-react'

/** A problem with the whole form, read out as soon as it appears. */
export function FormError({ children, id }: { children?: string; id?: string }) {
  return (
    <div role="alert" id={id}>
      {children && (
        <p className="flex animate-rise items-start gap-2 rounded-xl border border-danger/30 bg-danger/10 px-3.5 py-2.5 text-[13px] leading-relaxed text-danger">
          <CircleAlert size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          {children}
        </p>
      )}
    </div>
  )
}
