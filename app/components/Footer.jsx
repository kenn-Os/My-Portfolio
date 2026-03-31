'use client'

import { person } from '../../lib/data'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="py-8"
      style={{ borderTop: '1px solid #1F2937' }}
      role="contentinfo"
    >
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span
              className="text-xs font-mono"
              style={{ color: '#9CA3AF', letterSpacing: '0.1em' }}
            >
              © {year} {person.name}
            </span>
            <span
              className="w-1 h-1"
              style={{ background: '#FF3B30', display: 'inline-block' }}
            />
            <span
              className="text-xs font-mono"
              style={{ color: '#9CA3AF', letterSpacing: '0.08em' }}
            >
              Built with Next.js + Framer Motion
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={person.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono transition-colors duration-200"
              style={{ color: '#9CA3AF', letterSpacing: '0.1em' }}
              onMouseEnter={e => e.currentTarget.style.color = '#F3F4F6'}
              onMouseLeave={e => e.currentTarget.style.color = '#9CA3AF'}
              aria-label="GitHub"
            >
              GITHUB ↗
            </a>
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono transition-colors duration-200"
              style={{ color: '#9CA3AF', letterSpacing: '0.1em' }}
              onMouseEnter={e => e.currentTarget.style.color = '#F3F4F6'}
              onMouseLeave={e => e.currentTarget.style.color = '#9CA3AF'}
              aria-label="LinkedIn"
            >
              LINKEDIN ↗
            </a>
            <span
              className="text-xs font-mono"
              style={{ color: '#1F2937', letterSpacing: '0.06em', userSelect: 'none' }}
              title="Open command menu with Ctrl+K"
            >
              Ctrl+K
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
