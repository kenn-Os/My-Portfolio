'use client'

import { motion } from 'framer-motion'
import { skills } from '../../lib/data'

const allTools = [
  'React 18', 'Next.js 16', 'Node.js', 'PostgreSQL', 'Supabase',
  'Redis', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Canva',
  'Adobe XD', 'GitHub Actions', 'Vercel', 'Prisma', 'GraphQL',
  'WebSockets', 'FHIR', 'Figma', 'REST APIs',
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-28"
      style={{ borderTop: '1px solid #1F2937' }}
      aria-labelledby="skills-heading"
    >
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-16">
          <span
            className="text-xs font-mono"
            style={{ color: '#FF3B30', letterSpacing: '0.15em' }}
          >
            02 — ENGINEERING EXPERTISE
          </span>
          <div className="h-px" style={{ background: '#1F2937', width: '60px' }} />
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-12 gap-0">
          {/* Headline */}
          <div className="col-span-12 md:col-span-5 mb-12 md:mb-0 md:pr-12">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              id="skills-heading"
              className="font-black leading-none mb-6"
              style={{
                fontSize: 'clamp(2rem, 4vw, 4rem)',
                letterSpacing: '-0.04em',
                color: '#F3F4F6',
              }}
            >
              Full-stack.
              <br />
              <span style={{ color: '#FF3B30' }}>End-to-end.</span>
              <br />
              <span style={{ color: '#9CA3AF' }}>At scale.</span>
            </motion.h2>
            <p
              className="text-sm leading-relaxed"
              style={{ color: '#9CA3AF' }}
            >
              From zero to production, I own the full technical surface area —
              architecture decisions, frontend systems, backend APIs, and
              deployment infrastructure.
            </p>

            {/* Tech ticker */}
            <div className="mt-10 overflow-hidden" style={{ borderTop: '1px solid #1F2937', paddingTop: '1.5rem' }}>
              <div style={{ color: '#9CA3AF', fontSize: '0.6rem', fontFamily: 'monospace', letterSpacing: '0.15em', marginBottom: '0.75rem' }}>
                TOOLS & TECHNOLOGIES
              </div>
              <div className="flex flex-wrap gap-2">
                {allTools.map((tool, i) => (
                  <motion.span
                    key={tool}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.03 }}
                    className="text-xs font-mono px-2 py-1"
                    style={{
                      border: '1px solid #1F2937',
                      color: '#9CA3AF',
                    }}
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>

          {/* Skills list */}
          <div
            className="col-span-12 md:col-span-7"
            style={{ borderLeft: '1px solid #1F2937', paddingLeft: '3rem' }}
          >
            {skills.map((skill, i) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group py-8 relative"
                style={{
                  borderBottom: i < skills.length - 1 ? '1px solid #1F2937' : 'none',
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="text-xs font-mono"
                        style={{ color: '#FF3B30', letterSpacing: '0.12em' }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3
                        className="font-bold"
                        style={{
                          fontSize: '1.1rem',
                          letterSpacing: '-0.02em',
                          color: '#F3F4F6',
                        }}
                      >
                        {skill.category}
                      </h3>
                    </div>
                    <p
                      className="text-sm mb-4"
                      style={{ color: '#9CA3AF', lineHeight: '1.6' }}
                    >
                      {skill.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {skill.tools.map((tool) => (
                        <span
                          key={tool}
                          className="text-xs font-mono px-2 py-0.5"
                          style={{
                            background: 'rgba(255,59,48,0.06)',
                            border: '1px solid rgba(255,59,48,0.15)',
                            color: '#FF3B30',
                          }}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  {/* Animated bar */}
                  <div className="hidden md:block flex-shrink-0">
                    <motion.div
                      className="w-0.5"
                      style={{ background: '#FF3B30', originY: 0 }}
                      initial={{ height: 0 }}
                      whileInView={{ height: '60px' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
