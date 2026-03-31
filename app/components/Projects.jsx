'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../../lib/data'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const categories = ['all', ...new Set(projects.map(p => p.category))]
  const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter)

  return (
    <section
      id="projects"
      className="py-28"
      style={{ borderTop: '1px solid #1F2937' }}
      aria-labelledby="projects-heading"
    >
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Section header */}
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 md:col-span-8">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="text-xs font-mono"
                style={{ color: '#FF3B30', letterSpacing: '0.15em' }}
              >
                01 — SELECTED WORK
              </span>
              <div className="h-px flex-1" style={{ background: '#1F2937', maxWidth: '60px' }} />
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              id="projects-heading"
              className="font-black leading-none"
              style={{
                fontSize: 'clamp(2.2rem, 5vw, 5rem)',
                letterSpacing: '-0.04em',
                color: '#F3F4F6',
              }}
            >
              Built for scale,
              <br />
              <span style={{ color: '#9CA3AF' }}>designed to last.</span>
            </motion.h2>
          </div>
          <div className="col-span-12 md:col-span-4 flex flex-col justify-end">
            <p
              className="text-sm leading-relaxed"
              style={{ color: '#9CA3AF' }}
            >
              A selection of production systems, developer tools, and data
              platforms engineered for real-world complexity.
            </p>
          </div>
        </div>

        {/* Filter tabs */}
        <div
          className="flex items-center gap-0 mb-10 overflow-x-auto"
          style={{ borderBottom: '1px solid #1F2937' }}
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              role="tab"
              aria-selected={filter === cat}
              className="px-5 py-3 text-xs font-mono transition-all duration-200 whitespace-nowrap"
              style={{
                borderBottom: filter === cat ? '2px solid #FF3B30' : '2px solid transparent',
                color: filter === cat ? '#F3F4F6' : '#9CA3AF',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '-1px',
                background: 'transparent',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0" style={{ alignItems: 'stretch' }}>
          {filtered.map((project, i) => (
            <div
              key={project.id}
              className="flex flex-col"
              style={{
                borderRight: i % 2 === 0 ? '1px solid #1F2937' : 'none',
              }}
            >
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>

        {/* Bottom cta */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 pt-8 flex items-center gap-4"
          style={{ borderTop: '1px solid #1F2937' }}
        >
          <span style={{ color: '#9CA3AF', fontSize: '0.8rem', fontFamily: 'monospace' }}>
            All projects feature interactive architecture diagrams and AI explanations →
          </span>
        </motion.div>
      </div>
    </section>
  )
}
