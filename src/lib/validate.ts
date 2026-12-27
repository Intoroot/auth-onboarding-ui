export const MIN_PASSWORD = 8

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

export function emailError(value: string) {
  if (!value.trim()) return 'Enter your email address.'
  if (!isEmail(value)) return 'Enter a full email address, like name@example.com.'
}

export function newPasswordError(value: string) {
  if (!value) return 'Choose a password.'
  if (value.length < MIN_PASSWORD) return `Use at least ${MIN_PASSWORD} characters.`
}

/** 0 (empty) to 4. A hint for people, not a security check. */
export function passwordStrength(value: string) {
  if (!value) return 0
  if (value.length < MIN_PASSWORD) return 1
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z\d]/].filter((kind) => kind.test(value)).length
  return Math.min(4, 1 + (kinds > 1 ? 1 : 0) + (kinds > 2 ? 1 : 0) + (value.length >= 12 ? 1 : 0))
}

export const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((word) => [...word][0] ?? '').join('').toUpperCase()
