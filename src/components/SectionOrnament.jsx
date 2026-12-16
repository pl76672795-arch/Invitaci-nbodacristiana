import React from 'react'

export function ChristianCross({ className = 'h-6 w-5' }) {
  return (
    <svg viewBox="0 0 24 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2V30M5 10.5H19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="10.5" r="1.6" fill="currentColor" />
    </svg>
  )
}

export function BotanicalDivider({ dark = false }) {
  const line = dark
    ? 'from-transparent via-gold-light/60 to-gold-light/80'
    : 'from-transparent via-gold/50 to-gold-dark/70'
  const lineRight = dark
    ? 'from-gold-light/80 via-gold-light/60 to-transparent'
    : 'from-gold-dark/70 via-gold/50 to-transparent'
  const iconColor = dark ? 'text-gold-light' : 'text-gold-dark'

  return (
    <div className="my-5 flex items-center justify-center gap-3.5" aria-hidden="true">
      <span className={`h-[1px] w-14 bg-gradient-to-r ${line}`} />
      <ChristianCross className={`h-5 w-4 ${iconColor}`} />
      <span className={`h-[1px] w-14 bg-gradient-to-l ${lineRight}`} />
    </div>
  )
}

export function CornerFiligree({ position = 'tl', dark = false }) {
  const posClasses = {
    tl: 'left-3 top-3',
    tr: 'right-3 top-3 -scale-x-100',
    bl: 'bottom-3 left-3 -scale-y-100',
    br: 'bottom-3 right-3 -scale-x-100 -scale-y-100',
  }
  const color = dark ? 'text-gold-light/45' : 'text-gold/55'

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={`pointer-events-none absolute h-6 w-6 ${posClasses[position]} ${color}`}
      aria-hidden="true"
    >
      <path d="M2 24V6C2 3.8 3.8 2 6 2H24" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 16V8.5C7 7.7 7.7 7 8.5 7H16" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
      <circle cx="5.5" cy="5.5" r="1.2" fill="currentColor" />
    </svg>
  )
}
