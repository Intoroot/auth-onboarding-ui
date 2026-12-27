import { signInWith } from '../../lib/mockApi'
import type { useRequest } from '../../hooks/useRequest'
import { Button } from './Button'

const GoogleIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M22.560 12.250c0-.78-.07-1.530-.2-2.250H12v4.260h5.920c-.26 1.370-1.040 2.530-2.210 3.310v2.770h3.570c2.080-1.920 3.280-4.740 3.280-8.090z" />
    <path fill="#34A853" d="M12 23c2.970 0 5.460-.98 7.280-2.660l-3.570-2.770c-.98.66-2.230 1.060-3.710 1.060-2.860 0-5.290-1.930-6.160-4.530H2.180v2.840C3.990 20.530 7.700 23 12 23z" />
    <path fill="#FBBC05" d="M5.840 14.090c-.22-.66-.35-1.360-.35-2.090s.13-1.430.35-2.090V7.070H2.180C1.430 8.550 1 10.220 1 12s.43 3.450 1.180 4.930l2.850-2.220.81-.62z" />
    <path fill="#EA4335" d="M12 5.380c1.620 0 3.060.56 4.210 1.640l3.150-3.150C17.450 2.090 14.970 1 12 1 7.700 1 3.990 3.470 2.180 7.070l3.660 2.840c.87-2.600 3.300-4.530 6.160-4.530z" />
  </svg>
)

const AppleIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.960-1.040-2.040.027-3.910 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.090 1.013 1.454 2.208 3.090 3.792 3.039 1.520-.065 2.090-.987 3.935-.987 1.831 0 2.350.987 3.960.948 1.637-.026 2.676-1.480 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.220-4.857-.026-3.040 2.480-4.494 2.597-4.559-1.429-2.090-3.623-2.324-4.390-2.376-2-.156-3.675 1.090-4.610 1.090zM15.530 3.830c.843-1.012 1.400-2.427 1.245-3.830-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
  </svg>
)

const providers = [
  { name: 'Google', Icon: GoogleIcon },
  { name: 'Apple', Icon: AppleIcon },
] as const

interface Props {
  request: ReturnType<typeof useRequest>
  onDone: () => void
}

export function SocialButtons({ request, onDone }: Props) {
  return (
    <>
      <div className="grid grid-cols-2 gap-2.5">
        {providers.map(({ name, Icon }) => (
          <Button
            key={name}
            variant="outline"
            aria-label={`Continue with ${name}`}
            loading={request.pending === name}
            onClick={() => request.run(() => signInWith(name), onDone, name)}
          >
            {request.pending !== name && <Icon />}
            {name}
          </Button>
        ))}
      </div>
      <div className="my-6 flex items-center gap-3 text-[13px] text-ink-mute">
        <span className="h-px flex-1 bg-line" />
        or use your email
        <span className="h-px flex-1 bg-line" />
      </div>
    </>
  )
}
