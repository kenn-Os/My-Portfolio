'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ArchitectureDiagram from './ArchitectureDiagram'
import ProjectExplainer from './ProjectExplainer'

export default function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [showExplainer, setShowExplainer] = useState(false)

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
        className="relative flex flex-col flex-1"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          border: `1px solid ${hovered ? '#FF3B30' : '#1F2937'}`,
          transition: 'border-color 0.25s ease',
        }}
        aria-label={`Project: ${project.title}`}
      >
        {/* Top bar */}
        <div
          className="flex items-center justify-between px-6 py-3"
          style={{ borderBottom: '1px solid #1F2937' }}
        >
          <div className="flex items-center gap-3">
            <span
              className="text-xs font-mono"
              style={{ color: '#FF3B30', letterSpacing: '0.12em' }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <span
              className="text-xs font-mono"
              style={{ color: '#9CA3AF', letterSpacing: '0.1em' }}
            >
              {project.category.toUpperCase()}
            </span>
          </div>
          <span
            className="text-xs font-mono"
            style={{ color: '#9CA3AF' }}
          >
            {project.year}
          </span>
        </div>

        {/* Main content */}
        <div className="p-6 flex flex-col flex-1">
          <h3
            className="font-black mb-3 transition-colors duration-200"
            style={{
              fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
              letterSpacing: '-0.03em',
              color: hovered ? '#FF3B30' : '#F3F4F6',
              lineHeight: '1.1',
            }}
          >
            {project.title}
          </h3>

          <p
            className="text-sm leading-relaxed mb-5"
            style={{ color: '#9CA3AF', maxWidth: '480px' }}
          >
            {project.description}
          </p>

          {/* Metrics — appear on hover */}
          <AnimatePresence>
            {hovered && project.metrics && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="mb-5 overflow-hidden"
              >
                <div
                  className="grid grid-cols-2 md:grid-cols-4 gap-0"
                  style={{ border: '1px solid #1F2937' }}
                >
                  {Object.entries(project.metrics).map(([key, val], i) => (
                    <div
                      key={key}
                      className="p-3"
                      style={{ borderRight: i < 3 ? '1px solid #1F2937' : 'none' }}
                    >
                      <div
                        className="text-base font-black"
                        style={{ color: '#FF3B30', letterSpacing: '-0.02em' }}
                      >
                        {val}
                      </div>
                      <div
                        className="text-xs font-mono"
                        style={{ color: '#9CA3AF', letterSpacing: '0.08em', textTransform: 'uppercase', fontSize: '0.6rem' }}
                      >
                        {key}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Stack tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-2 py-1"
                style={{
                  border: '1px solid #1F2937',
                  color: '#9CA3AF',
                  letterSpacing: '0.06em',
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Outcome */}
          <div
            className="flex items-start gap-2 mb-6 p-3"
            style={{ background: 'rgba(255,59,48,0.04)', border: '1px solid rgba(255,59,48,0.15)' }}
          >
            <span style={{ color: '#FF3B30', fontSize: '0.7rem', fontFamily: 'monospace', paddingTop: '0.1rem' }}>▸</span>
            <p className="text-xs leading-relaxed" style={{ color: '#9CA3AF', fontStyle: 'italic' }}>
              {project.outcome}
            </p>
          </div>

          {/* Action row */}
          <div className="flex items-center gap-3 flex-wrap mt-auto pt-2">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-2 px-4 py-2 text-xs font-mono transition-all duration-200"
              style={{
                border: '1px solid #1F2937',
                color: '#9CA3AF',
                letterSpacing: '0.08em',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#9CA3AF'
                e.currentTarget.style.color = '#F3F4F6'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#1F2937'
                e.currentTarget.style.color = '#9CA3AF'
              }}
              aria-expanded={expanded}
            >
              {expanded ? '◉ HIDE DIAGRAM' : '◈ VIEW ARCHITECTURE'}
            </button>

            <button
              onClick={() => setShowExplainer(true)}
              className="flex items-center gap-2 px-4 py-2 text-xs font-mono transition-all duration-200"
              style={{
                border: '1px solid rgba(255,59,48,0.3)',
                color: '#FF3B30',
                letterSpacing: '0.08em',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#FF3B30'
                e.currentTarget.style.color = '#F3F4F6'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = '#FF3B30'
              }}
            >
              ◇ EXPLAIN THIS PROJECT
            </button>

            {project.link && project.link !== '#' && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs font-mono transition-all duration-200"
                style={{ color: '#9CA3AF', letterSpacing: '0.08em', marginLeft: 'auto' }}
                onMouseEnter={e => e.currentTarget.style.color = '#F3F4F6'}
                onMouseLeave={e => e.currentTarget.style.color = '#9CA3AF'}
              >
                VISIT ↗
              </a>
            )}
          </div>
        </div>

        {/* Architecture diagram */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <div
                className="mx-6 mb-6"
                style={{ borderTop: '1px solid #1F2937', paddingTop: '1.5rem' }}
              >
                <ArchitectureDiagram architecture={project.architecture} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hover accent corner */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute top-0 right-0 w-3 h-3"
              style={{ background: '#FF3B30' }}
              aria-hidden="true"
            />
          )}
        </AnimatePresence>
      </motion.article>

      {/* Explainer panel */}
      <AnimatePresence>
        {showExplainer && (
          <ProjectExplainer
            project={project}
            onClose={() => setShowExplainer(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
