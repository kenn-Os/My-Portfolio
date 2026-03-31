'use client'

import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import About from './components/About'
import Terminal from './components/Terminal'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CommandMenu from './components/CommandMenu'

export default function HomePage() {
  const [cmdOpen, setCmdOpen] = useState(false)

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCmdOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <div style={{ background: '#0B0B0C', minHeight: '100vh', color: '#F3F4F6' }}>
      <Navbar onOpenCommand={() => setCmdOpen(true)} />

      <main id="main-content">
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Terminal />
        <Contact />
      </main>

      <Footer />
      <CommandMenu open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </div>
  )
}
