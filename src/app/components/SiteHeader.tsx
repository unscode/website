'use client'

import { useEffect, useState } from 'react'
import Unscode from './icons/Unscode'
import { NAV_LINKS } from './navLinks'
import { ThemeToggle } from './ThemeToggle'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className='container header-inner'>
        <a href='/' className='header-brand'>
          <Unscode aria-hidden />
          <span className='sr-only'>Unscode — início</span>
        </a>

        <nav className='header-nav' aria-label='Seções'>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className='header-actions'>
          <ThemeToggle />
          <a href='#contact' className='btn btn-primary'>
            Fale conosco
          </a>
        </div>
      </div>
    </header>
  )
}
