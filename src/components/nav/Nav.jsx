import React, { useEffect, useRef, useState } from 'react'
import './nav.css'

const links = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

const Nav = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    // Closing the disclosure when switching to desktop avoids a stale mobile menu.
    if (!window.matchMedia) return
    const desktop = window.matchMedia('(min-width: 769px)')
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }
    if (desktop.addEventListener) {
      desktop.addEventListener('change', onChange)
      return () => desktop.removeEventListener('change', onChange)
    }
    desktop.addListener(onChange)
    return () => desktop.removeListener(onChange)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onOutsidePointer = (event) => {
      if (!navRef.current?.contains(event.target)) setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onOutsidePointer)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onOutsidePointer)
    }
  }, [open])

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''} ${open ? 'site-nav--open' : ''}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <a href="#main-content" className="site-nav__skip" onClick={() => setOpen(false)}>
        Skip to main content
      </a>
      <div className="site-nav__inner">
        <a href="#home" className="site-nav__brand" onClick={() => setOpen(false)}>
          Steven Egnaczyk
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="site-nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-navigation-links"
          onClick={() => setOpen((current) => !current)}
        >
          <span />
          <span />
        </button>

        <ul className="site-nav__links" id="site-navigation-links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
            </li>
          ))}
          <li>
            <a href="mailto:stevenegnaczyk@gmail.com" className="site-nav__cta" onClick={() => setOpen(false)}>
              Email me
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Nav
