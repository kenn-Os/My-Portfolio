'use client'

import { motion } from 'framer-motion'
import { person } from '../../lib/data'

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28"
      style={{ borderTop: '1px solid #1F2937' }}
      aria-labelledby="contact-heading"
    >
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-16">
          <span
            className="text-xs font-mono"
            style={{ color: '#FF3B30', letterSpacing: '0.15em' }}
          >
            04 — CONTACT
          </span>
          <div className="h-px" style={{ background: '#1F2937', width: '60px' }} />
        </div>

        <div className="grid grid-cols-12 gap-0">
          <div className="col-span-12 md:col-span-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              id="contact-heading"
              className="font-black leading-none mb-8"
              style={{
                fontSize: 'clamp(2.4rem, 6vw, 7rem)',
                letterSpacing: '-0.04em',
                color: '#F3F4F6',
                lineHeight: '0.92',
              }}
            >
              Let&apos;s build
              <br />
              <span style={{ color: '#FF3B30' }}>something</span>
              <br />
              real.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-sm leading-relaxed mb-12"
              style={{ color: '#9CA3AF', maxWidth: '480px' }}
            >
              Available for complex engineering projects and product
              collaborations. I take on a small number of projects at a
              time to ensure quality and focus.
            </motion.p>

            {/* Contact links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col gap-0"
              style={{ border: '1px solid #1F2937', maxWidth: '480px' }}
            >
              {[
                {
                  label: 'EMAIL',
                  value: person.email,
                  href: `mailto:${person.email}`,
                  suffix: '→',
                },
                {
                  label: 'GITHUB',
                  value: 'github.com/kenn-Os',
                  href: person.github,
                  suffix: '↗',
                },
                {
                  label: 'LINKEDIN',
                  value: 'linkedin.com/in/kenn-Os',
                  href: person.linkedin,
                  suffix: '↗',
                },
              ].map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.suffix === '↗' ? '_blank' : undefined}
                  rel={link.suffix === '↗' ? 'noopener noreferrer' : undefined}
                  className="flex items-center justify-between px-6 py-5 group transition-all duration-200"
                  style={{
                    borderBottom: i < 2 ? '1px solid #1F2937' : 'none',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(255,59,48,0.04)'
                    e.currentTarget.style.borderLeft = '2px solid #FF3B30'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.borderLeft = 'none'
                  }}
                  aria-label={`${link.label}: ${link.value}`}
                >
                  <div>
                    <div
                      className="text-xs font-mono mb-1"
                      style={{ color: '#FF3B30', letterSpacing: '0.12em' }}
                    >
                      {link.label}
                    </div>
                    <div
                      className="text-sm font-medium"
                      style={{ color: '#F3F4F6' }}
                    >
                      {link.value}
                    </div>
                  </div>
                  <span
                    className="text-lg transition-transform duration-200 group-hover:translate-x-1"
                    style={{ color: '#FF3B30' }}
                  >
                    {link.suffix}
                  </span>
                </a>
              ))}
            </motion.div>

            {/* Resume CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-8 flex items-center gap-4"
            >
              <a
                href={person.resume}
                className="flex items-center gap-2 px-6 py-3 text-sm font-mono transition-all duration-200"
                style={{
                  border: '1px solid #1F2937',
                  color: '#9CA3AF',
                  letterSpacing: '0.08em',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#F3F4F6'
                  e.currentTarget.style.color = '#F3F4F6'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = '#1F2937'
                  e.currentTarget.style.color = '#9CA3AF'
                }}
                aria-label="Download resume PDF"
              >
                ↓ DOWNLOAD RESUME
              </a>
              <span
                style={{ color: '#9CA3AF', fontSize: '0.65rem', fontFamily: 'monospace' }}
              >
                PDF · Updated 2026
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
