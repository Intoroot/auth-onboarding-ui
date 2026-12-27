import { brand } from '../../config'
import type { Route } from '../../hooks/useRoute'
import type { Draft } from '../../types'
import { AppPreview } from './AppPreview'
import { Artwork } from './Artwork'

/** Decoration beside the form, on screens 1024px and wider. */
export function Panel({ draft, step, onboarding }: { draft: Draft; step: Route; onboarding: boolean }) {
  return (
    <aside aria-hidden="true" className="sticky top-0 hidden h-dvh p-3 lg:block">
      <div className="relative h-full overflow-hidden rounded-3xl bg-panel text-white transition-colors duration-500">
        <Artwork away={onboarding} />
        {onboarding ? (
          <div className="absolute top-[max(3rem,calc(50%-17rem))] left-[10%] animate-window">
            <AppPreview draft={draft} step={step} />
          </div>
        ) : (
          <div className="relative max-w-lg p-10 xl:p-12">
            <p className="text-3xl leading-tight font-semibold tracking-tight text-balance">{brand.headline}</p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/85">{brand.subline}</p>
          </div>
        )}
      </div>
    </aside>
  )
}
