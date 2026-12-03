'use client'

import { useEffect, useState } from 'react'

type ThemePref = 'system' | 'light' | 'dark'

const ORDER: ThemePref[] = ['system', 'light', 'dark']

const LABELS: Record<ThemePref, string> = {
  system: 'Sistema',
  light: 'Claro',
  dark: 'Escuro',
}

/** Mesma lógica do script inline em `layout.tsx`, que roda antes da hidratação. */
function readPref(): ThemePref {
  const stored = localStorage.getItem('theme')
  return stored === 'light' || stored === 'dark' ? stored : 'system'
}

function applyTheme(pref: ThemePref) {
  const dark =
    pref === 'dark' || (pref === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  const root = document.documentElement
  root.classList.toggle('dark', dark)
  root.style.colorScheme = dark ? 'dark' : 'light'
  root.dataset.themePref = pref
}

export function ThemeToggle() {
  const [pref, setPref] = useState<ThemePref>('system')

  useEffect(() => {
    setPref(readPref())

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (readPref() === 'system') applyTheme('system')
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  function cycle() {
    const next = ORDER[(ORDER.indexOf(readPref()) + 1) % ORDER.length]
    localStorage.setItem('theme', next)
    applyTheme(next)
    setPref(next)
  }

  return (
    <button
      type='button'
      className='theme-toggle'
      onClick={cycle}
      aria-label={`Tema de cores: ${LABELS[pref]}. Clique para mudar.`}
      title={`Tema: ${LABELS[pref]}`}
    >
      <svg data-icon='system' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round' aria-hidden>
        <rect x='3' y='4' width='18' height='12' rx='2' />
        <path d='M8 20h8M12 16v4' />
      </svg>
      <svg data-icon='light' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round' aria-hidden>
        <circle cx='12' cy='12' r='4' />
        <path d='M12 3v2M12 19v2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M3 12h2M19 12h2M5.6 18.4l1.4-1.4M17 7l1.4-1.4' />
      </svg>
      <svg data-icon='dark' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round' aria-hidden>
        <path d='M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z' />
      </svg>
    </button>
  )
}
