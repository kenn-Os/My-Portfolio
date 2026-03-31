'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { person } from '../../lib/data'

export default function Navbar({ onOpenCommand }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = [
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-background/95' : 'bg-transparent'
      }`}
      style={{ borderBottom: scrolled ? '1px solid #1F2937' : '1px solid transparent' }}
    >
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group"
            aria-label="Home"
          >
            <span
              className="w-5 h-5 flex items-center justify-center border"
              style={{ borderColor: '#FF3B30', background: 'transparent' }}
            >
              <span
                className="w-2 h-2"
                style={{ background: '#FF3B30' }}
              />
            </span>
            <span
              className="text-xs font-semibold tracking-widest uppercase"
              style={{ color: '#F3F4F6', letterSpacing: '0.15em' }}
            >
              {person.name}
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-medium tracking-widest uppercase transition-colors duration-200"
                style={{ color: '#9CA3AF', letterSpacing: '0.12em' }}
                onMouseEnter={e => e.target.style.color = '#F3F4F6'}
                onMouseLeave={e => e.target.style.color = '#9CA3AF'}
              >
                {link.label}
              </a>
            ))}
            <a
              href={person.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium tracking-widest uppercase transition-colors duration-200"
              style={{ color: '#9CA3AF', letterSpacing: '0.12em' }}
              onMouseEnter={e => e.target.style.color = '#F3F4F6'}
              onMouseLeave={e => e.target.style.color = '#9CA3AF'}
              aria-label="GitHub profile"
            >
              GitHub ↗
            </a>
            <button
              onClick={onOpenCommand}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-mono transition-all duration-200"
              style={{
                border: '1px solid #1F2937',
                color: '#9CA3AF',
                background: 'transparent',
                letterSpacing: '0.05em',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#FF3B30'
                e.currentTarget.style.color = '#F3F4F6'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#1F2937'
                e.currentTarget.style.color = '#9CA3AF'
              }}
              aria-label="Open command menu"
            >
              <span>Ctrl+K</span>
            </button>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={menuOpen}
          >
            <span className="block w-5 h-px bg-foreground transition-all" />
            <span className="block w-5 h-px bg-foreground transition-all" />
            <span className="block w-3 h-px bg-foreground transition-all" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="md:hidden overflow-hidden"
            style={{ borderBottom: '1px solid #1F2937', background: '#0B0B0C' }}
          >
            <nav className="flex flex-col px-8 py-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium tracking-widest uppercase"
                  style={{ color: '#9CA3AF' }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={person.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium tracking-widest uppercase"
                style={{ color: '#9CA3AF' }}
              >
                GitHub ↗
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
