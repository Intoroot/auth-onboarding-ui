import { initials } from '../../lib/validate'

export function Avatar({ name, photo, className = '' }: { name: string; photo?: string; className?: string }) {
  const shape = `shrink-0 rounded-full ${className}`
  if (photo) return <img src={photo} alt="" className={`object-cover ${shape}`} />
  return (
    <span aria-hidden="true" className={`grid place-items-center bg-panel font-semibold text-white ${shape}`}>
      {initials(name) || '?'}
    </span>
  )
}
