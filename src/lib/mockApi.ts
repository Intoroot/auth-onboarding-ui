/**
 * Stand-in for your server. Replace each function with a real request and
 * throw an Error with a message people can act on. Nothing here is stored
 * or sent anywhere.
 */
const wait = (ms = 900) => new Promise((resolve) => setTimeout(resolve, ms))

/** Inputs that show the error states. Delete these with the functions below. */
const samples = { wrongPassword: 'wrongpass', takenEmail: 'taken@example.com', wrongCode: '000000' }

export async function signIn(_email: string, password: string) {
  await wait()
  if (password === samples.wrongPassword) throw new Error('That email and password don’t match. Try again or reset your password.')
}

export async function signInWith(_provider: 'Google' | 'Apple') {
  await wait()
}

export async function signUp(email: string, _password: string) {
  await wait()
  if (email.trim().toLowerCase() === samples.takenEmail) throw new Error('This email already has an account. Sign in instead.')
}

export async function sendCode(_email: string) {
  await wait(700)
}

export async function verifyCode(_email: string, code: string) {
  await wait()
  if (code === samples.wrongCode) throw new Error('That code isn’t right. Check the email and try again.')
}

export async function setNewPassword(_password: string) {
  await wait()
}

export async function finishOnboarding() {
  await wait(1100)
}
