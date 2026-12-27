import { Moon, Sun } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Panel } from './components/panel/Panel'
import { Logo } from './components/ui/Logo'
import { brand } from './config'
import { go, useRoute, type Route } from './hooks/useRoute'
import { useTheme } from './hooks/useTheme'
import { ForgotPassword } from './screens/auth/ForgotPassword'
import { NewPassword } from './screens/auth/NewPassword'
import { SignIn } from './screens/auth/SignIn'
import { SignUp } from './screens/auth/SignUp'
import { Verify } from './screens/auth/Verify'
import { Done } from './screens/Done'
import { Profile } from './screens/onboarding/Profile'
import { Steps, steps } from './screens/onboarding/Steps'
import { Team } from './screens/onboarding/Team'
import { Use } from './screens/onboarding/Use'
import { Workspace } from './screens/onboarding/Workspace'
import type { Draft } from './types'

const emptyDraft: Draft = { name: '', workspace: '', accent: 'violet', invites: [] }

const titles: Record<Route, string> = {
  'sign-in': 'Sign in',
  'sign-up': 'Create your account',
  'forgot-password': 'Reset your password',
  verify: 'Check your email',
  'new-password': 'Choose a new password',
  profile: 'Your profile',
  workspace: 'Your workspace',
  use: 'What you’ll use it for',
  team: 'Invite teammates',
  done: 'All set',
}

export default function App() {
  const route = useRoute()
  const { theme, toggle } = useTheme()
  const [draft, setDraft] = useState(emptyDraft)
  const [email, setEmail] = useState('')
  /** What the emailed code is for. */
  const [purpose, setPurpose] = useState<'sign-up' | 'forgot-password'>('sign-up')
  const [isNew, setIsNew] = useState(true)
  const [notice, setNotice] = useState('')
  const main = useRef<HTMLElement>(null)
  const lastRoute = useRef(route)

  const update = (patch: Partial<Draft>) => setDraft((current) => ({ ...current, ...patch }))
  const inOnboarding = steps.includes(route)

  useEffect(() => {
    document.documentElement.dataset.accent = draft.accent
  }, [draft.accent])

  // On a new screen, move focus to its first field, or to its title on small
  // screens so the keyboard doesn't cover the page.
  useEffect(() => {
    document.title = `${titles[route]} · ${brand.name}`
    if (lastRoute.current === route) return
    lastRoute.current = route
    if (route !== 'sign-in') setNotice('')
    scrollTo(0, 0)
    const field = matchMedia('(min-width: 1024px)').matches ? main.current?.querySelector<HTMLElement>('[data-first]') : null
    ;(field ?? main.current?.querySelector('h1'))?.focus()
  }, [route])

  function startCode(address: string, reason: typeof purpose) {
    setEmail(address)
    setPurpose(reason)
    go('verify')
  }

  function signedIn() {
    setIsNew(false)
    go('done')
  }

  function startOnboarding() {
    setIsNew(true)
    go('profile')
  }

  const screens: Record<Route, () => ReactNode> = {
    'sign-in': () => <SignIn notice={notice} onDone={signedIn} />,
    'sign-up': () => <SignUp onEmail={(address) => startCode(address, 'sign-up')} onSocial={startOnboarding} />,
    'forgot-password': () => <ForgotPassword onSent={(address) => startCode(address, 'forgot-password')} />,
    verify: () => <Verify email={email} from={purpose} onDone={() => (purpose === 'sign-up' ? startOnboarding() : go('new-password'))} />,
    'new-password': () => <NewPassword onDone={() => { setNotice('Your password is changed. Sign in with the new one.'); go('sign-in') }} />,
    profile: () => <Profile draft={draft} update={update} />,
    workspace: () => <Workspace draft={draft} update={update} />,
    use: () => <Use draft={draft} update={update} />,
    team: () => <Team draft={draft} update={update} onDone={() => { setIsNew(true); go('done') }} />,
    done: () => <Done draft={draft} isNew={isNew} />,
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex min-w-0 flex-col px-5 py-5 sm:px-8">
        <header className="flex items-center justify-between">
          <span className="flex items-center gap-2.5 text-base font-semibold tracking-tight"><Logo /> {brand.name}</span>
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === 'dark' ? 'Use the light theme' : 'Use the dark theme'}
            className="grid size-11 place-items-center rounded-xl text-ink-mute hover:bg-hover hover:text-ink"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </header>
        <main ref={main} className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          {inOnboarding && <Steps current={route} />}
          <div key={route} className="animate-rise">{screens[route]()}</div>
        </main>
      </div>
      <Panel draft={draft} step={route} onboarding={inOnboarding || (route === 'done' && isNew)} />
    </div>
  )
}
