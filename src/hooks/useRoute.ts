import { useSyncExternalStore } from 'react'

export const routes = [
  'sign-in', 'sign-up', 'forgot-password', 'verify', 'new-password',
  'profile', 'workspace', 'use', 'team', 'done',
] as const
export type Route = (typeof routes)[number]

const read = (): Route => {
  const path = location.hash.replace(/^#\/?/, '')
  return routes.find((route) => route === path) ?? 'sign-in'
}

const subscribe = (onChange: () => void) => {
  addEventListener('hashchange', onChange)
  return () => removeEventListener('hashchange', onChange)
}

/** Hash routes work on any static host, with the Back button. */
export const useRoute = () => useSyncExternalStore(subscribe, read)

export const go = (route: Route) => {
  location.hash = `/${route}`
}
