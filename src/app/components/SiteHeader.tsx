'use client'

import { useEffect, useRef, useState } from 'react'
import Unscode from './icons/Unscode'
import { NAV_LINKS } from './navLinks'
import { ThemeToggle } from './ThemeToggle'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node
      if (!panelRef.current?.contains(target) && !toggleRef.current?.contains(target)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className='wrap header-inner'>
        <a href='/' className='header-brand'>
          <Unscode aria-hidden />
          <span className='sr-only'>Unscode — início</span>
        </a>

        <nav className='nav-links' aria-label='Seções'>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className='nav-actions'>
          <ThemeToggle />
          <a href='#contact' className='btn btn-primary'>
            Fale conosco ↗
          </a>
          <button
            ref={toggleRef}
            type='button'
            className='nav-menu-toggle'
            aria-expanded={menuOpen}
            aria-controls='nav-menu-panel'
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <>
                <span className='nav-menu-x' aria-hidden>
                  ×
                </span>
                Fechar
              </>
            ) : (
              <>
                <span className='nav-menu-burger' aria-hidden>
                  <i />
                  <i />
                  <i />
                </span>
                Menu
              </>
            )}
          </button>
        </div>

        {menuOpen && (
          <div ref={panelRef} id='nav-menu-panel' className='nav-menu-panel'>
            <span className='nav-menu-kicker'>Navegação</span>
            <nav className='nav-menu-links' aria-label='Seções'>
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} onClick={closeMenu}>
                  <span>{link.label}</span>
                  <span aria-hidden>→</span>
                </a>
              ))}
            </nav>
            <a href='#contact' className='btn btn-primary' onClick={closeMenu}>
              Fale conosco ↗
            </a>
            <div className='nav-menu-divider' />
            <div className='nav-menu-footer'>
              <span>Tema</span>
              <ThemeToggle />
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
