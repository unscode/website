'use client'

import { useEffect, useState } from 'react'

const PHRASES = [
  'produtos digitais',
  'aplicações na nuvem',
  'software sob medida',
  'integrações robustas',
] as const

const INTERVAL_MS = 3200

/** Mesmas cores do gradiente do logótipo Unscode (`icons/Unscode.tsx`). */
const brandPhraseText = 'text-[#e31587] dark:text-[#ff7a9a]'
const brandPhraseRule =
  'bg-gradient-to-r from-[#ff9640] via-[#fc4055] to-[#e31587]'

export function HeaderRotatingPhrase() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) return

    const id = window.setInterval(() => {
      setIndex((n) => (n + 1) % PHRASES.length)
    }, INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [])

  const text = PHRASES[index]

  return (
    <span className='inline-block min-w-[16ch] pb-1 text-left align-baseline sm:min-w-[18ch]'>
      <span key={text} className={`hero_phrase_anim inline-block font-semibold ${brandPhraseText}`}>
        {text}
        <span className={`mt-1 block h-0.5 w-full rounded-full ${brandPhraseRule}`} aria-hidden />
      </span>
    </span>
  )
}
