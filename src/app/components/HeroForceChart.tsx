'use client'

import { useEffect, useId, useRef } from 'react'
import {
  drag,
  forceCenter,
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  forceX,
  forceY,
  select,
  type Simulation,
  type SimulationLinkDatum,
  type SimulationNodeDatum,
} from 'd3'

type NodeKind = 'hub' | 'primary' | 'secondary'

interface ChartNode extends SimulationNodeDatum {
  id: string
  label: string
  kind: NodeKind
  r: number
}

interface ChartLink extends SimulationLinkDatum<ChartNode> {
  source: string | ChartNode
  target: string | ChartNode
}

const GRAPH_NODES: ReadonlyArray<Omit<ChartNode, keyof SimulationNodeDatum>> = [
  { id: 'unscode', label: 'Unscode', kind: 'hub', r: 42 },
  { id: 'produto', label: 'Produto', kind: 'primary', r: 24 },
  { id: 'apis', label: 'APIs', kind: 'primary', r: 22 },
  { id: 'cloud', label: 'Cloud', kind: 'primary', r: 23 },
  { id: 'ux', label: 'UX', kind: 'primary', r: 20 },
  { id: 'dados', label: 'Dados', kind: 'secondary', r: 18 },
  { id: 'devops', label: 'DevOps', kind: 'secondary', r: 19 },
  { id: 'web', label: 'Web', kind: 'secondary', r: 17 },
  { id: 'integracoes', label: 'Integrações', kind: 'secondary', r: 19 },
]

const GRAPH_LINKS: ReadonlyArray<{ source: string; target: string }> = [
  { source: 'unscode', target: 'produto' },
  { source: 'unscode', target: 'apis' },
  { source: 'unscode', target: 'cloud' },
  { source: 'unscode', target: 'ux' },
  { source: 'produto', target: 'web' },
  { source: 'apis', target: 'integracoes' },
  { source: 'apis', target: 'dados' },
  { source: 'cloud', target: 'devops' },
  { source: 'cloud', target: 'dados' },
  { source: 'ux', target: 'web' },
  { source: 'devops', target: 'integracoes' },
  { source: 'web', target: 'apis' },
]

function palette(dark: boolean) {
  return {
    link: dark ? 'rgba(252,64,85,0.22)' : 'rgba(252,64,85,0.18)',
    hubFill: dark ? 'rgba(252,64,85,0.22)' : 'rgba(252,64,85,0.14)',
    hubStroke: dark ? 'rgba(255,150,64,0.75)' : 'rgba(252,64,85,0.65)',
    primaryFill: dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.04)',
    primaryStroke: dark ? 'rgba(255,255,255,0.32)' : 'rgba(0,0,0,0.2)',
    secondaryFill: dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
    secondaryStroke: dark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.14)',
    label: dark ? 'rgba(255,255,255,0.78)' : 'rgba(0,0,0,0.68)',
    hubLabel: dark ? 'rgba(255,255,255,0.95)' : 'rgba(0,0,0,0.88)',
  }
}

export function HeroForceChart({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const reactId = useId().replace(/:/g, '')

  useEffect(() => {
    const wrap = wrapRef.current
    const svgEl = svgRef.current
    if (!wrap || !svgEl) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const darkMq = window.matchMedia('(prefers-color-scheme: dark)')
    const svg = select(svgEl)

    const nodes: ChartNode[] = GRAPH_NODES.map((n) => ({ ...n }))
    const links: ChartLink[] = GRAPH_LINKS.map((l) => ({ ...l }))

    svg.selectAll('*').remove()
    const root = svg.append('g')

    const linkSel = root
      .append('g')
      .attr('stroke-linecap', 'round')
      .selectAll<SVGLineElement, ChartLink>('line')
      .data(links)
      .join('line')
      .attr('stroke-width', 1.4)

    const nodeSel = root
      .append('g')
      .selectAll<SVGGElement, ChartNode>('g')
      .data(nodes)
      .join('g')
      .attr('cursor', reduceMotion ? 'default' : 'grab')
      .style('touch-action', 'none')

    nodeSel.append('circle').attr('r', (d) => d.r).attr('stroke-width', (d) => (d.kind === 'hub' ? 2 : 1.25))

    nodeSel
      .append('text')
      .text((d) => d.label)
      .attr('text-anchor', 'middle')
      .attr('dy', (d) => (d.kind === 'hub' ? '0.35em' : d.r + 16))
      .attr('font-size', (d) => (d.kind === 'hub' ? 14 : 12))
      .attr('font-weight', (d) => (d.kind === 'hub' ? 650 : 500))
      .attr('font-family', 'ui-sans-serif, system-ui, sans-serif')
      .attr('pointer-events', 'none')
      .style('user-select', 'none')

    const paint = () => {
      const colors = palette(darkMq.matches)
      linkSel.attr('stroke', colors.link)
      nodeSel
        .select('circle')
        .attr('fill', (d) => {
          if (d.kind === 'hub') return colors.hubFill
          if (d.kind === 'primary') return colors.primaryFill
          return colors.secondaryFill
        })
        .attr('stroke', (d) => {
          if (d.kind === 'hub') return colors.hubStroke
          if (d.kind === 'primary') return colors.primaryStroke
          return colors.secondaryStroke
        })
      nodeSel.select('text').attr('fill', (d) => (d.kind === 'hub' ? colors.hubLabel : colors.label))
    }

    paint()

    const tick = () => {
      linkSel
        .attr('x1', (d) => (d.source as ChartNode).x ?? 0)
        .attr('y1', (d) => (d.source as ChartNode).y ?? 0)
        .attr('x2', (d) => (d.target as ChartNode).x ?? 0)
        .attr('y2', (d) => (d.target as ChartNode).y ?? 0)
      nodeSel.attr('transform', (d) => `translate(${d.x ?? 0},${d.y ?? 0})`)
    }

    let width = 0
    let height = 0
    let simulation: Simulation<ChartNode, ChartLink> | null = null

    const measure = () => {
      const rect = wrap.getBoundingClientRect()
      width = Math.max(rect.width, 320)
      height = Math.max(rect.height, 240)
      svg.attr('viewBox', `0 0 ${width} ${height}`).attr('width', width).attr('height', height)
    }

    const layoutCenter = () => {
      // Bias toward the right so the graph sits behind the open visual plane.
      const desktop = width >= 1024
      return {
        x: width * (desktop ? 0.62 : 0.52),
        y: height * (desktop ? 0.5 : 0.55),
      }
    }

    const seedPositions = () => {
      const { x: cx, y: cy } = layoutCenter()
      nodes.forEach((n, i) => {
        if (n.kind === 'hub') {
          n.x = cx
          n.y = cy
          return
        }
        const angle = (i / Math.max(nodes.length - 1, 1)) * Math.PI * 2
        const radius = Math.min(width, height) * 0.42
        n.x = cx + Math.cos(angle) * radius
        n.y = cy + Math.sin(angle) * radius
      })
    }

    measure()
    seedPositions()

    const applyLayoutForces = () => {
      const { x, y } = layoutCenter()
      simulation
        ?.force('center', forceCenter(x, y))
        .force('x', forceX(x).strength(0.035))
        .force('y', forceY(y).strength(0.05))
    }

    simulation = forceSimulation(nodes)
      .force(
        'link',
        forceLink<ChartNode, ChartLink>(links)
          .id((d) => d.id)
          .distance((d) => {
            const s = d.source as ChartNode
            const t = d.target as ChartNode
            const span = Math.min(width, height)
            return s.kind === 'hub' || t.kind === 'hub' ? span * 0.34 : span * 0.22
          })
          .strength(0.45),
      )
      .force('charge', forceManyBody().strength(() => -Math.min(width, height) * 0.95))
      .force(
        'collide',
        forceCollide<ChartNode>()
          .radius((d) => d.r + (d.kind === 'hub' ? 18 : 34))
          .strength(0.8),
      )
      .alphaDecay(0.025)
      .on('tick', tick)

    applyLayoutForces()

    if (reduceMotion) {
      simulation.stop()
      for (let i = 0; i < 220; i += 1) simulation.tick()
      tick()
    } else {
      nodeSel.call(
        drag<SVGGElement, ChartNode>()
          .container(svgEl)
          .on('start', function (event, d) {
            if (!event.active) simulation?.alphaTarget(0.2).restart()
            d.fx = d.x
            d.fy = d.y
            select(this).attr('cursor', 'grabbing')
          })
          .on('drag', (event, d) => {
            d.fx = event.x
            d.fy = event.y
          })
          .on('end', function (event, d) {
            if (!event.active) simulation?.alphaTarget(0)
            d.fx = null
            d.fy = null
            select(this).attr('cursor', 'grab')
          }),
      )
    }

    const onResize = () => {
      measure()
      applyLayoutForces()
      if (reduceMotion) {
        simulation?.stop()
        for (let i = 0; i < 80; i += 1) simulation?.tick()
        tick()
      } else {
        simulation?.alpha(0.25).restart()
      }
    }

    const ro = new ResizeObserver(onResize)
    ro.observe(wrap)
    darkMq.addEventListener('change', paint)

    return () => {
      ro.disconnect()
      darkMq.removeEventListener('change', paint)
      simulation?.stop()
      svg.selectAll('*').remove()
    }
  }, [reactId])

  return (
    <div
      ref={wrapRef}
      className={className}
      role='img'
      aria-label='Grafo animado dos serviços Unscode: produto, APIs, nuvem, UX e integrações'
    >
      <svg ref={svgRef} className='block h-full w-full' aria-hidden />
    </div>
  )
}
