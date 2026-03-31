'use client'

import { motion } from 'framer-motion'
import { person } from '../../lib/data'

const timeline = [
  { year: '2026', role: 'Full Stack Engineer', company: 'Independent / Freelance', note: 'Building high-impact products for tech startups and scale-ups.' },
  { year: '2026', role: 'Full Stack Developer', company: 'HealthTech Startup', note: 'Designed and shipped FHIR-compliant patient portal from scratch.' },
  { year: '2025', role: 'Graphic Designer / Web Designer', company: 'Freelance', note: 'Crafted brand identities, marketing materials, and responsive web designs for clients.' },
  { year: '2024', role: 'UI/UX Designer', company: 'Freelance', note: 'Designed intuitive user interfaces and experiences using Canva and Adobe XD.' },
  { year: '2024', role: 'Frontend Developer', company: 'Freelance', note: 'Built responsive, accessible web interfaces and reusable component libraries.' },
]

export default function About() {
  return (
    <section
      id="about"
      className="py-28"
      style={{ borderTop: '1px solid #1F2937' }}
      aria-labelledby="about-heading"
    >
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-16">
          <span
            className="text-xs font-mono"
            style={{ color: '#FF3B30', letterSpacing: '0.15em' }}
          >
            03 — ABOUT
          </span>
          <div className="h-px" style={{ background: '#1F2937', width: '60px' }} />
        </div>

        <div className="grid grid-cols-12 gap-0">
          {/* Left: bio */}
          <div className="col-span-12 md:col-span-6 md:pr-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2
                className="font-black leading-none mb-8"
                id="about-heading"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 4.5rem)',
                  letterSpacing: '-0.04em',
                  color: '#F3F4F6',
                }}
              >
                Engineering
                <br />
                <span style={{ color: '#FF3B30' }}>with intent.</span>
              </h2>

              <div className="flex flex-col gap-4">
                {[
                  'I specialise in building technical products where engineering precision and product clarity meet.',
                  'My work focuses on scalable architecture, high-performance interfaces, and systems designed for long-term maintainability.',
                  'I think in systems, not features. Every architectural decision is made with the next 3 years in mind, not just the next sprint.',
                  'When I\'m not building, I\'m writing about distributed systems, contributing to open source, and studying how the best engineering teams operate.',
                ].map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="text-sm leading-relaxed"
                    style={{ color: i === 0 ? '#F3F4F6' : '#9CA3AF', lineHeight: '1.8' }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              {/* Location / availability */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-10 flex items-center gap-6"
              >
                <div>
                  <div style={{ color: '#9CA3AF', fontSize: '0.6rem', fontFamily: 'monospace', letterSpacing: '0.15em', marginBottom: '0.25rem' }}>
                    LOCATION
                  </div>
                  <div style={{ color: '#F3F4F6', fontSize: '0.85rem', fontFamily: 'monospace' }}>
                    {person.location}
                  </div>
                </div>
                <div className="w-px h-8" style={{ background: '#1F2937' }} />
                <div>
                  <div style={{ color: '#9CA3AF', fontSize: '0.6rem', fontFamily: 'monospace', letterSpacing: '0.15em', marginBottom: '0.25rem' }}>
                    STATUS
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 animate-pulse"
                      style={{ background: '#22C55E', display: 'inline-block' }}
                    />
                    <span style={{ color: '#22C55E', fontSize: '0.85rem', fontFamily: 'monospace' }}>
                      Available
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right: Timeline */}
          <div
            className="col-span-12 md:col-span-6 mt-12 md:mt-0"
            style={{ borderLeft: '1px solid #1F2937', paddingLeft: '3rem' }}
          >
            <div style={{ color: '#9CA3AF', fontSize: '0.6rem', fontFamily: 'monospace', letterSpacing: '0.15em', marginBottom: '2rem' }}>
              EXPERIENCE TIMELINE
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div
                className="absolute left-0 top-0 bottom-0 w-px"
                style={{ background: '#1F2937', left: '-1.5rem' }}
              />

              <div className="flex flex-col gap-0">
                {timeline.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="relative py-6"
                    style={{ borderBottom: i < timeline.length - 1 ? '1px solid #1F2937' : 'none' }}
                  >
                    {/* Timeline dot */}
                    <div
                      className="absolute w-2 h-2"
                      style={{
                        background: i === 0 ? '#FF3B30' : '#1F2937',
                        border: '1px solid #FF3B30',
                        left: '-1.875rem',
                        top: '1.75rem',
                      }}
                    />

                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3
                          className="font-semibold"
                          style={{ color: '#F3F4F6', fontSize: '0.95rem', letterSpacing: '-0.01em' }}
                        >
                          {item.role}
                        </h3>
                        <div style={{ color: '#FF3B30', fontSize: '0.8rem', fontFamily: 'monospace', marginTop: '0.15rem' }}>
                          {item.company}
                        </div>
                      </div>
                      <span
                        className="flex-shrink-0 text-xs font-mono"
                        style={{ color: '#9CA3AF', background: '#1F2937', padding: '0.2rem 0.5rem' }}
                      >
                        {item.year}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: '#9CA3AF' }}>
                      {item.note}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
