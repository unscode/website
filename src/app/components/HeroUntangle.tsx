import type { CSSProperties } from 'react'

/**
 * Ilustração do hero: fios emaranhados (requisitos, legado, APIs soltas) entram no
 * núcleo </> e saem organizados até cada área de entrega. Puramente decorativa.
 */

const TANGLE = [
  'M-20 60 C90 20 150 250 250 210 S360 40 440 110 S510 135 540 135',
  'M-20 300 C80 320 130 90 230 120 S330 300 420 230 S500 150 540 149',
  'M-20 170 C60 120 120 30 200 70 S300 260 380 200 S480 160 540 163',
  'M-20 230 C100 260 170 330 270 280 S330 110 430 150 S500 180 540 177',
  'M-20 110 C70 160 160 180 210 260 S340 300 400 250 S490 190 540 191',
  'M-20 20 C120 40 200 160 300 140 S380 300 460 240 S520 205 540 205',
] as const

const GLYPHS = [
  { text: '{ }', x: 70, y: 150 },
  { text: '//todo', x: 150, y: 300 },
  { text: 'if(', x: 330, y: 52 },
  { text: '=>', x: 250, y: 168 },
  { text: 'null', x: 40, y: 250 },
  { text: ';;', x: 400, y: 300 },
  { text: '0x1F', x: 180, y: 96 },
  { text: '?:', x: 455, y: 72 },
] as const

const LANES = [
  { y: 50, from: 142, label: 'Web', meta: 'next.js' },
  { y: 110, from: 156, label: 'APIs', meta: '200 ok' },
  { y: 170, from: 170, label: 'Dados', meta: 'etl' },
  { y: 230, from: 184, label: 'Cloud', meta: 'deploy' },
  { y: 290, from: 198, label: 'UX', meta: 'a11y' },
] as const

const lanePath = (from: number, y: number) =>
  from === y ? `M660 ${from} L1000 ${y}` : `M660 ${from} C760 ${from} 780 ${y} 880 ${y} L1000 ${y}`

const vars = (v: Record<string, string | number>) => v as CSSProperties

export function HeroUntangle() {
  return (
    <svg viewBox='0 -26 1200 366' fill='none' xmlns='http://www.w3.org/2000/svg' aria-hidden focusable='false'>
      <defs>
        <linearGradient id='uf-brand' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stopColor='#ff9640' />
          <stop offset='60%' stopColor='#fc4055' />
          <stop offset='100%' stopColor='#e31587' />
        </linearGradient>
        <linearGradient id='uf-out' x1='660' y1='0' x2='1000' y2='0' gradientUnits='userSpaceOnUse'>
          <stop offset='0%' stopColor='#e31587' stopOpacity='0.9' />
          <stop offset='100%' stopColor='#ff9640' stopOpacity='0.55' />
        </linearGradient>
        <radialGradient id='uf-glow'>
          <stop offset='0%' stopColor='#fc4055' stopOpacity='0.35' />
          <stop offset='100%' stopColor='#fc4055' stopOpacity='0' />
        </radialGradient>
      </defs>

      <text className='uf-label' x='0' y='-6'>
        IDEIAS · LEGADO · APIS SOLTAS
      </text>
      <text className='uf-label' x='1154' y='-6' textAnchor='end'>
        SOFTWARE EM PRODUÇÃO
      </text>

      {GLYPHS.map((g, i) => (
        <text key={g.text} className='uf-glyph' x={g.x} y={g.y} style={vars({ '--i': i })}>
          {g.text}
        </text>
      ))}

      {TANGLE.map((d, i) => (
        <path key={d} id={`uf-in-${i}`} className='uf-tangle' d={d} />
      ))}

      {LANES.map((lane, i) => (
        <path
          key={lane.label}
          id={`uf-lane-${i}`}
          className='uf-lane'
          d={lanePath(lane.from, lane.y)}
          style={vars({ '--i': i })}
        />
      ))}

      {[0, 2, 4, 5].map((i, n) => (
        <circle key={`in-${i}`} className='uf-pulse-in' r='3'>
          <animateMotion dur='3.6s' repeatCount='indefinite' begin={`${n * 0.9}s`}>
            <mpath href={`#uf-in-${i}`} />
          </animateMotion>
        </circle>
      ))}

      {LANES.map((lane, i) => (
        <circle key={`out-${lane.label}`} className='uf-pulse-out' r='3.5'>
          <animateMotion dur='2.2s' repeatCount='indefinite' begin={`${2 + i * 0.45}s`}>
            <mpath href={`#uf-lane-${i}`} />
          </animateMotion>
        </circle>
      ))}

      <circle className='uf-hub-glow' cx='600' cy='170' r='120' fill='url(#uf-glow)' />
      <circle className='uf-hub-ring' cx='600' cy='170' r='84' />
      <rect className='uf-hub' x='540' y='110' width='120' height='120' rx='28' />
      <path className='uf-code' d='M582 148 L560 170 L582 192 M618 148 L640 170 L618 192 M607 142 L593 198' />

      {LANES.map((lane, i) => (
        <g key={`chip-${lane.label}`} className='uf-chip' style={vars({ '--i': i })}>
          <rect x='1004' y={lane.y - 18} width='150' height='36' rx='18' />
          <circle cx='1024' cy={lane.y} r='4' style={vars({ '--i': i })} />
          <text x='1038' y={lane.y + 5}>
            {lane.label}
          </text>
          <text className='uf-meta' x='1140' y={lane.y + 4} textAnchor='end'>
            {lane.meta}
          </text>
        </g>
      ))}
    </svg>
  )
}
