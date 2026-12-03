'use client'

import { useEffect, useState } from 'react'

const PHRASES = [
  'produtos digitais',
  'aplicações na nuvem',
  'software sob medida',
  'integrações robustas',
] as const

const INTERVAL_MS = 3200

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
    <span className='hero-phrase'>
      <span key={text} className='hero_phrase_anim inline-block'>
        <span className='hero-phrase-text'>{text}</span>
        <span className='hero-phrase-rule' aria-hidden />
      </span>
    </span>
  )
}
