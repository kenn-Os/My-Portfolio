'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { person, projects, skills } from '../../lib/data'

// ─── Command registry ────────────────────────────────────────────────────────

const COMMANDS = {
  help: {
    description: 'List available commands',
    run: () => [
      { type: 'table', rows: Object.entries(COMMANDS).map(([cmd, def]) => ({ cmd, desc: def.description })) },
    ],
  },
  whoami: {
    description: 'Display developer info',
    run: () => [
      { type: 'line', text: `${person.name}`, style: 'accent' },
      { type: 'line', text: person.role },
      { type: 'line', text: person.location },
      { type: 'line', text: person.email },
      { type: 'blank' },
      { type: 'line', text: person.bio, style: 'muted' },
    ],
  },
  'ls projects': {
    description: 'List all projects',
    run: () => [
      { type: 'line', text: `Found ${projects.length} projects:`, style: 'muted' },
      { type: 'blank' },
      ...projects.map((p, i) => ({
        type: 'line',
        text: `  ${String(i + 1).padStart(2, '0')}  ${p.title.padEnd(20)}  ${p.category}`,
      })),
    ],
  },
  'cat about.md': {
    description: 'Read the about file',
    run: () => [
      { type: 'line', text: '# About', style: 'accent' },
      { type: 'blank' },
      { type: 'line', text: person.bio },
      { type: 'blank' },
      { type: 'line', text: '## Stack', style: 'accent' },
      ...skills.map(s => ({ type: 'line', text: `  → ${s.category}: ${s.description}` })),
    ],
  },
  skills: {
    description: 'Show engineering expertise',
    run: () => [
      ...skills.flatMap(s => [
        { type: 'line', text: `▸ ${s.category}`, style: 'accent' },
        { type: 'line', text: `  ${s.description}`, style: 'muted' },
        { type: 'line', text: `  [${s.tools.join(', ')}]`, style: 'dim' },
        { type: 'blank' },
      ]),
    ],
  },
  contact: {
    description: 'Show contact information',
    run: () => [
      { type: 'line', text: 'Contact Details', style: 'accent' },
      { type: 'blank' },
      { type: 'line', text: `  email    ${person.email}` },
      { type: 'line', text: `  github   ${person.github}` },
      { type: 'line', text: `  linkedin ${person.linkedin}` },
      { type: 'blank' },
      { type: 'line', text: person.available ? '  ● Available for new projects' : '  ○ Not currently available', style: 'success' },
    ],
  },
  clear: {
    description: 'Clear the terminal',
    run: () => '__clear__',
  },
  pwd: {
    description: 'Print working directory',
    run: () => [{ type: 'line', text: `/home/${person.name.toLowerCase().replace(' ', '')}/portfolio` }],
  },
  date: {
    description: 'Show current date',
    run: () => [{ type: 'line', text: new Date().toString() }],
  },
  exit: {
    description: 'Close the terminal (scroll up)',
    run: () => [
      { type: 'line', text: 'Goodbye. ↑ scroll back up.', style: 'muted' },
    ],
  },
  // Easter eggs
  sudo: {
    description: '',
    run: () => [{ type: 'line', text: `${person.name} is not in the sudoers file. This incident will be reported.`, style: 'error' }],
  },
  rm: {
    description: '',
    run: () => [{ type: 'line', text: 'Nice try. The portfolio stays.', style: 'error' }],
  },
  ping: {
    description: '',
    run: () => [
      { type: 'line', text: 'PING portfolio.dev (127.0.0.1)' },
      { type: 'line', text: '64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.042 ms' },
      { type: 'line', text: '64 bytes from 127.0.0.1: icmp_seq=2 ttl=64 time=0.038 ms' },
      { type: 'blank' },
      { type: 'line', text: '2 packets transmitted, 2 received, 0% packet loss', style: 'success' },
    ],
  },
}

const HINTS = ['help', 'whoami', 'ls projects', 'cat about.md', 'skills', 'contact', 'clear', 'ping', 'sudo rm -rf /']

function renderOutput(lines) {
  if (!lines || lines === '__clear__') return null
  return lines.map((line, i) => {
    if (line.type === 'blank') return <div key={i} className="h-2" />
    if (line.type === 'table') {
      return (
        <div key={i} className="mb-1">
          {line.rows.map((row, j) => (
            <div key={j} className="flex gap-4">
              <span style={{ color: '#FF3B30', fontFamily: 'monospace', minWidth: '130px', fontSize: '0.78rem' }}>{row.cmd}</span>
              <span style={{ color: '#9CA3AF', fontFamily: 'monospace', fontSize: '0.78rem' }}>{row.desc}</span>
            </div>
          ))}
        </div>
      )
    }
    const colors = {
      accent: '#FF3B30',
      muted: '#9CA3AF',
      dim: '#4B5563',
      error: '#EF4444',
      success: '#22C55E',
      default: '#F3F4F6',
    }
    return (
      <div key={i} style={{ color: colors[line.style] || colors.default, fontFamily: 'monospace', fontSize: '0.78rem', lineHeight: '1.6', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
        {line.text}
      </div>
    )
  })
}

const WELCOME = [
  { type: 'line', text: `${person.name} — Interactive Portfolio Terminal`, style: 'accent' },
  { type: 'line', text: `Version 1.0.0  •  ${new Date().toLocaleDateString()}`, style: 'muted' },
  { type: 'blank' },
  { type: 'line', text: "Type 'help' to see available commands.", style: 'muted' },
  { type: 'blank' },
]

export default function Terminal() {
  const [history, setHistory] = useState([{ input: null, output: WELCOME }])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [hint, setHint] = useState('')
  const inputRef = useRef(null)
  const bottomRef = useRef(null)

  useEffect(() => {
    if (history.length > 1) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [history])

  // Autocomplete hint
  useEffect(() => {
    if (!input.trim()) { setHint(''); return }
    const match = Object.keys(COMMANDS).find(cmd => cmd.startsWith(input) && cmd !== input)
    setHint(match ? match.slice(input.length) : '')
  }, [input])

  const runInput = useCallback((raw) => {
    const trimmed = raw.trim().toLowerCase()
    if (!trimmed) return

    setCmdHistory(h => [trimmed, ...h])
    setHistoryIdx(-1)

    const commandFn = COMMANDS[trimmed]
    let output

    if (commandFn) {
      const result = commandFn.run()
      if (result === '__clear__') {
        setHistory([{ input: null, output: WELCOME }])
        setInput('')
        return
      }
      output = result
    } else if (trimmed.startsWith('open ')) {
      const proj = projects.find(p => p.title.toLowerCase().includes(trimmed.slice(5)))
      output = proj
        ? [
            { type: 'line', text: `Opening ${proj.title}...`, style: 'success' },
            { type: 'blank' },
            { type: 'line', text: proj.description, style: 'muted' },
            { type: 'blank' },
            { type: 'line', text: `Stack: ${proj.stack.join(', ')}` },
            { type: 'line', text: `Outcome: ${proj.outcome}`, style: 'muted' },
          ]
        : [{ type: 'line', text: `Project not found: ${trimmed.slice(5)}`, style: 'error' }]
    } else {
      output = [
        { type: 'line', text: `command not found: ${trimmed}`, style: 'error' },
        { type: 'line', text: "Type 'help' for available commands.", style: 'muted' },
      ]
    }

    setHistory(h => [...h, { input: trimmed, output }])
    setInput('')
    setHint('')
  }, [])

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      runInput(input)
    } else if (e.key === 'Tab') {
      e.preventDefault()
      if (hint) setInput(input + hint)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = Math.min(historyIdx + 1, cmdHistory.length - 1)
      setHistoryIdx(next)
      if (cmdHistory[next] !== undefined) setInput(cmdHistory[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = Math.max(historyIdx - 1, -1)
      setHistoryIdx(next)
      setInput(next === -1 ? '' : cmdHistory[next] || '')
    }
  }

  return (
    <section
      id="terminal"
      className="py-28"
      style={{ borderTop: '1px solid #1F2937' }}
      aria-labelledby="terminal-heading"
    >
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-10">
          <span className="text-xs font-mono" style={{ color: '#FF3B30', letterSpacing: '0.15em' }}>
            05 — TERMINAL
          </span>
          <div className="h-px" style={{ background: '#1F2937', width: '60px' }} />
        </div>

        <div className="grid grid-cols-12 gap-6 mb-8">
          <div className="col-span-12 md:col-span-6">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              id="terminal-heading"
              className="font-black leading-none mb-4"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3.5rem)', letterSpacing: '-0.04em', color: '#F3F4F6' }}
            >
              Explore via
              <br />
              <span style={{ color: '#FF3B30' }}>command line.</span>
            </motion.h2>
            <p className="text-sm" style={{ color: '#9CA3AF' }}>
              A fully interactive terminal. Type <code style={{ color: '#FF3B30', fontSize: '0.8rem' }}>help</code> to begin, or try{' '}
              <code style={{ color: '#FF3B30', fontSize: '0.8rem' }}>whoami</code>,{' '}
              <code style={{ color: '#FF3B30', fontSize: '0.8rem' }}>ls projects</code>, or{' '}
              <code style={{ color: '#FF3B30', fontSize: '0.8rem' }}>skills</code>.
            </p>
          </div>
          <div className="col-span-12 md:col-span-6 flex flex-wrap gap-2 items-center md:justify-end">
            <span style={{ color: '#9CA3AF', fontSize: '0.65rem', fontFamily: 'monospace', marginRight: '0.5rem' }}>TRY:</span>
            {HINTS.slice(0, 5).map(h => (
              <button
                key={h}
                onClick={() => runInput(h)}
                className="text-xs font-mono px-2 py-1 transition-all duration-150"
                style={{ border: '1px solid #1F2937', color: '#9CA3AF' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#FF3B30'; e.currentTarget.style.color = '#FF3B30' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#1F2937'; e.currentTarget.style.color = '#9CA3AF' }}
              >
                {h}
              </button>
            ))}
          </div>
        </div>

        {/* Terminal window */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ border: '1px solid #1F2937', background: '#070708' }}
          onClick={() => inputRef.current?.focus()}
        >
          {/* Title bar */}
          <div
            className="flex items-center justify-between px-5 py-3"
            style={{ borderBottom: '1px solid #1F2937', background: '#0B0B0C' }}
          >
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5" style={{ background: '#FF3B30' }} />
              <div className="w-2.5 h-2.5" style={{ background: '#F59E0B', opacity: 0.5 }} />
              <div className="w-2.5 h-2.5" style={{ background: '#22C55E', opacity: 0.5 }} />
            </div>
            <span style={{ color: '#9CA3AF', fontSize: '0.65rem', fontFamily: 'monospace', letterSpacing: '0.1em' }}>
              portfolio — bash — 120×40
            </span>
            <span style={{ color: '#9CA3AF', fontSize: '0.65rem', fontFamily: 'monospace' }}>
              TAB to autocomplete · ↑↓ history
            </span>
          </div>

          {/* Output area */}
          <div
            className="px-6 py-5 overflow-y-auto"
            style={{ minHeight: '320px', maxHeight: '480px', cursor: 'text' }}
          >
            {history.map((entry, i) => (
              <div key={i} className="mb-1">
                {/* Command echo */}
                {entry.input && (
                  <div className="flex items-center gap-2 mb-1">
                    <span style={{ color: '#22C55E', fontFamily: 'monospace', fontSize: '0.78rem' }}>
                      {person.name.toLowerCase().replace(' ', '')}@portfolio
                    </span>
                    <span style={{ color: '#9CA3AF', fontFamily: 'monospace', fontSize: '0.78rem' }}>:</span>
                    <span style={{ color: '#3B82F6', fontFamily: 'monospace', fontSize: '0.78rem' }}>~</span>
                    <span style={{ color: '#9CA3AF', fontFamily: 'monospace', fontSize: '0.78rem' }}>$</span>
                    <span style={{ color: '#F3F4F6', fontFamily: 'monospace', fontSize: '0.78rem' }}>{entry.input}</span>
                  </div>
                )}
                {/* Output */}
                <div className="pl-0">
                  {renderOutput(entry.output)}
                </div>
              </div>
            ))}

            {/* Active input line */}
            <div className="flex items-center gap-2 mt-2">
              <span style={{ color: '#22C55E', fontFamily: 'monospace', fontSize: '0.78rem' }}>
                {person.name.toLowerCase().replace(' ', '')}@portfolio
              </span>
              <span style={{ color: '#9CA3AF', fontFamily: 'monospace', fontSize: '0.78rem' }}>:</span>
              <span style={{ color: '#3B82F6', fontFamily: 'monospace', fontSize: '0.78rem' }}>~</span>
              <span style={{ color: '#9CA3AF', fontFamily: 'monospace', fontSize: '0.78rem' }}>$</span>
              <div className="relative flex-1 flex items-center">
                <span style={{ color: '#F3F4F6', fontFamily: 'monospace', fontSize: '0.78rem', whiteSpace: 'pre' }}>{input}</span>
                {/* Autocomplete ghost text */}
                {hint && (
                  <span style={{ color: '#4B5563', fontFamily: 'monospace', fontSize: '0.78rem', whiteSpace: 'pre' }}>{hint}</span>
                )}
                {/* Cursor */}
                <span
                  className="inline-block w-2 h-4 ml-px"
                  style={{ background: '#FF3B30', animation: 'blink 1s step-end infinite', verticalAlign: 'text-bottom' }}
                />
                {/* Hidden real input */}
                <input
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  className="absolute inset-0 opacity-0 w-full"
                  style={{ cursor: 'text', caretColor: 'transparent' }}
                  aria-label="Terminal input"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck="false"
                />
              </div>
            </div>
            <div ref={bottomRef} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
