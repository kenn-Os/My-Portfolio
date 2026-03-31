'use client'

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { person } from '../../lib/data'

const commands = [
  {
    id: 'projects',
    label: 'Go to Projects',
    description: 'View selected work',
    icon: '◈',
    group: 'Navigate',
    action: () => { document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
  },
  {
    id: 'about',
    label: 'Go to About',
    description: 'Learn more about me',
    icon: '◉',
    group: 'Navigate',
    action: () => { document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
  },
  {
    id: 'contact',
    label: 'Go to Contact',
    description: 'Get in touch',
    icon: '◇',
    group: 'Navigate',
    action: () => { document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
  },
  {
    id: 'terminal',
    label: 'Open Terminal',
    description: 'Interactive developer terminal',
    icon: '>_',
    group: 'Navigate',
    action: () => { document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth' }) },
  },
  {
    id: 'github',
    label: 'Open GitHub',
    description: 'View open source work',
    icon: '↗',
    group: 'Social',
    action: () => window.open(person.github, '_blank'),
  },
  {
    id: 'linkedin',
    label: 'Open LinkedIn',
    description: 'Connect professionally',
    icon: '↗',
    group: 'Social',
    action: () => window.open(person.linkedin, '_blank'),
  },
  {
    id: 'email',
    label: 'Send Email',
    description: person.email,
    icon: '→',
    group: 'Social',
    action: () => window.open(`mailto:${person.email}`, '_blank'),
  },
  {
    id: 'resume',
    label: 'Download Resume',
    description: 'PDF · Updated 2026',
    icon: '↓',
    group: 'Files',
    action: () => window.open(person.resume, '_blank'),
  },
  {
    id: 'top',
    label: 'Scroll to Top',
    description: 'Return to hero',
    icon: '↑',
    group: 'Navigate',
    action: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
  },
]

export default function CommandMenu({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef(null)

  // Filtered, grouped, and indexed — computed once per render cycle with useMemo
  const { groups, flat } = useMemo(() => {
    const filtered = query.trim()
      ? commands.filter(
          c =>
            c.label.toLowerCase().includes(query.toLowerCase()) ||
            c.description?.toLowerCase().includes(query.toLowerCase())
        )
      : commands

    const grouped = filtered.reduce((acc, cmd) => {
      if (!acc[cmd.group]) acc[cmd.group] = []
      acc[cmd.group].push(cmd)
      return acc
    }, {})

    const flatList = Object.values(grouped).flat()

    // Attach stable flatIndex to each cmd before render — no mutable variable in JSX
    let counter = 0
    const indexedGroups = Object.entries(grouped).map(([group, cmds]) => ({
      group,
      cmds: cmds.map(cmd => ({ ...cmd, flatIndex: counter++ })),
    }))

    return { groups: indexedGroups, flat: flatList }
  }, [query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelected(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  const runCommand = useCallback((cmd) => {
    onClose()
    setTimeout(() => cmd.action(), 100)
  }, [onClose])

  useEffect(() => {
    const handler = (e) => {
      if (!open) return
      if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s + 1, flat.length - 1)) }
      if (e.key === 'ArrowUp')   { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)) }
      if (e.key === 'Enter') { const cmd = flat[selected]; if (cmd) runCommand(cmd) }
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, flat, selected, runCommand, onClose])

  useEffect(() => { setSelected(0) }, [query])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center"
          style={{ paddingTop: 'min(15vh, 120px)', background: 'rgba(0,0,0,0.75)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={e => { if (e.target === e.currentTarget) onClose() }}
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: -12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full overflow-hidden"
            style={{
              maxWidth: '560px',
              border: '1px solid #1F2937',
              background: '#0B0B0C',
              boxShadow: '0 25px 80px rgba(0,0,0,0.85)',
            }}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: '1px solid #1F2937' }}>
              <span style={{ color: '#FF3B30', fontSize: '1rem', fontFamily: 'monospace' }}>⌘</span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent text-sm outline-none"
                style={{ color: '#F3F4F6', caretColor: '#FF3B30', fontFamily: 'monospace', letterSpacing: '0.02em' }}
                aria-label="Search commands"
                aria-autocomplete="list"
                aria-controls="command-list"
              />
              <button
                onClick={onClose}
                className="text-xs font-mono px-2 py-1 transition-colors duration-150"
                style={{ border: '1px solid #1F2937', color: '#9CA3AF' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#FF3B30'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#1F2937'}
                aria-label="Close"
              >
                ESC
              </button>
            </div>

            {/* Results list */}
            <div id="command-list" className="overflow-y-auto" style={{ maxHeight: '360px' }} role="listbox">
              {groups.length === 0 ? (
                <div className="px-5 py-10 text-center text-sm font-mono" style={{ color: '#9CA3AF' }}>
                  No results for &quot;{query}&quot;
                </div>
              ) : (
                groups.map(({ group, cmds }) => (
                  <div key={group}>
                    <div
                      className="px-5 py-2 text-xs font-mono"
                      style={{ color: '#9CA3AF', letterSpacing: '0.15em', background: 'rgba(255,255,255,0.01)', borderBottom: '1px solid #1F2937' }}
                    >
                      {group.toUpperCase()}
                    </div>
                    {cmds.map((cmd) => {
                      const isSelected = cmd.flatIndex === selected
                      return (
                        <button
                          key={cmd.id}
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => runCommand(cmd)}
                          onMouseEnter={() => setSelected(cmd.flatIndex)}
                          className="w-full flex items-center gap-4 px-5 py-3.5 text-left transition-all duration-100"
                          style={{
                            background: isSelected ? 'rgba(255,59,48,0.07)' : 'transparent',
                            borderBottom: '1px solid #1F2937',
                            borderLeft: isSelected ? '2px solid #FF3B30' : '2px solid transparent',
                          }}
                        >
                          <span className="flex-shrink-0 w-6 text-center text-xs font-mono" style={{ color: isSelected ? '#FF3B30' : '#9CA3AF' }}>
                            {cmd.icon}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium" style={{ color: '#F3F4F6' }}>{cmd.label}</div>
                            {cmd.description && (
                              <div className="text-xs truncate" style={{ color: '#9CA3AF', fontFamily: 'monospace' }}>{cmd.description}</div>
                            )}
                          </div>
                          {isSelected && (
                            <span className="flex-shrink-0 text-xs font-mono px-1.5 py-0.5" style={{ border: '1px solid rgba(255,59,48,0.3)', color: '#FF3B30' }}>
                              ↵
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center gap-4 px-5 py-3" style={{ borderTop: '1px solid #1F2937' }}>
              {[['↑↓', 'navigate'], ['↵', 'select'], ['esc', 'close']].map(([keys, action]) => (
                <div key={action} className="flex items-center gap-1.5">
                  <kbd className="px-1.5 py-0.5 text-xs font-mono" style={{ border: '1px solid #1F2937', color: '#9CA3AF', background: 'rgba(255,255,255,0.03)' }}>{keys}</kbd>
                  <span style={{ color: '#9CA3AF', fontSize: '0.65rem', fontFamily: 'monospace' }}>{action}</span>
                </div>
              ))}
              <span className="ml-auto text-xs font-mono" style={{ color: '#9CA3AF', opacity: 0.4 }}>{flat.length} commands</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
