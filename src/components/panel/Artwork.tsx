/**
 * The logo's two sails, drawn large on a calm sea. All tones are white or
 * black over the panel color, so it follows the accent. The boat sails off
 * when `away` is set, to make room for the preview.
 */
export function Artwork({ away }: { away: boolean }) {
  return (
    <svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-0 size-full">
      <circle cx="610" cy="430" r="210" fill="#fff" opacity="0.06" />
      <circle cx="610" cy="430" r="128" fill="#fff" opacity="0.07" />
      <g className={`transition-[translate,opacity] duration-700 ease-in-out ${away ? 'translate-x-[45%] opacity-0' : ''}`}>
      <g className="origin-[50%_84%] animate-[heel_9s_ease-in-out_infinite]">
        <path d="M405 270V850H120C278 716 378 516 405 270Z" fill="#fff" opacity="0.92" />
        <path d="M405 270V850H330C382 690 402 480 405 270Z" fill="var(--panel)" opacity="0.14" />
        <path d="M452 440C468 622 560 760 716 850H452Z" fill="#fff" opacity="0.42" />
      </g>
      </g>
      <g className="animate-[swell_7s_ease-in-out_infinite]">
        <path d="M-20 826C90 800 180 800 290 826S500 852 610 826 760 806 820 820V1040H-20Z" fill="color-mix(in srgb, var(--panel) 84%, black)" />
      </g>
      <g className="animate-[swell_7s_ease-in-out_-2.5s_infinite]">
        <path d="M-20 880C80 856 200 862 300 884S520 906 640 880 770 868 820 876V1040H-20Z" fill="color-mix(in srgb, var(--panel) 72%, black)" />
      </g>
      <g className="animate-[swell_7s_ease-in-out_-4.5s_infinite]">
        <path d="M-20 940C120 916 220 926 340 944S600 956 820 930V1040H-20Z" fill="color-mix(in srgb, var(--panel) 60%, black)" />
      </g>
    </svg>
  )
}
