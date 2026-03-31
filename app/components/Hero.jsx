'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const stagger = {
  container: {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.2 },
    },
  },
  item: {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
  },
}

function GridBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }}
    />
  )
}

export default function Hero() {
  const headlineWords = ['I design', 'and engineer', 'production-grade', 'web systems.']

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ paddingTop: '7rem' }}
      aria-label="Hero section"
    >
      <GridBackground />

      {/* Subtle vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(0,0,0,0.6) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-8 w-full">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="flex items-center gap-3 mb-12"
        >
          <span style={{ color: '#FF3B30', fontFamily: 'monospace', fontSize: '0.65rem', letterSpacing: '0.15em' }}>
            00 — HERO
          </span>
          <div className="h-px w-12" style={{ background: '#1F2937' }} />
          <span
            className="w-2 h-2 animate-pulse"
            style={{ background: '#FF3B30', display: 'inline-block' }}
          />
          <span style={{ color: '#9CA3AF', fontSize: '0.7rem', fontFamily: 'monospace', letterSpacing: '0.1em' }}>
            AVAILABLE FOR WORK
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.div
          variants={stagger.container}
          initial="hidden"
          animate="show"
          className="mb-10"
        >
          {headlineWords.map((word, i) => (
            <motion.div key={i} variants={stagger.item} className="overflow-hidden">
              <span
                className="block font-black leading-none"
                style={{
                  fontSize: 'clamp(2.8rem, 7vw, 8.5rem)',
                  letterSpacing: '-0.04em',
                  lineHeight: '0.92',
                  color: i === 2 ? '#FF3B30' : '#F3F4F6',
                  paddingBottom: '0.08em',
                }}
              >
                {word}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Animated accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.7, ease: 'easeOut' }}
          className="origin-left mb-10"
          style={{ height: '1px', background: '#FF3B30', width: '100%', maxWidth: '480px' }}
          aria-hidden="true"
        />

        {/* Subheading + CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.75, ease: 'easeOut' }}
          className="grid md:grid-cols-12 gap-6 items-end"
        >
          <div className="md:col-span-6">
            <p
              className="text-base leading-relaxed"
              style={{ color: '#9CA3AF', maxWidth: '480px' }}
            >
              Full-stack developer focused on scalable platforms,
              developer tooling, and high-performance web applications.
              I build systems that are fast, maintainable, and honest.
            </p>
          </div>
          <div className="md:col-span-3 md:col-start-10 flex flex-col gap-3">
            <a
              href="#projects"
              className="flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold tracking-wider uppercase transition-all duration-200"
              style={{
                background: '#FF3B30',
                color: '#F3F4F6',
                letterSpacing: '0.1em',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#cc2f26'}
              onMouseLeave={e => e.currentTarget.style.background = '#FF3B30'}
            >
              View Work
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-wider uppercase transition-all duration-200"
              style={{
                border: '1px solid #1F2937',
                color: '#9CA3AF',
                letterSpacing: '0.1em',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#9CA3AF'
                e.currentTarget.style.color = '#F3F4F6'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#1F2937'
                e.currentTarget.style.color = '#9CA3AF'
              }}
            >
              Get in Touch
            </a>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.0 }}
          className="mt-20 pt-8 grid grid-cols-2 md:grid-cols-3 gap-0"
          style={{ borderTop: '1px solid #1F2937' }}
        >
          {[
            { value: '5+', label: 'Years Building' },
            { value: '10+', label: 'Projects Delivered' },
            { value: '100%', label: 'Client Satisfaction' },
          ].map((stat, i) => (
            <div
              key={i}
              className="py-6 pr-8"
              style={{ borderRight: i < 2 ? '1px solid #1F2937' : 'none', paddingLeft: i > 0 ? '2rem' : 0 }}
            >
              <div
                className="text-3xl font-black mb-1"
                style={{ color: '#F3F4F6', letterSpacing: '-0.03em' }}
              >
                {stat.value}
              </div>
              <div style={{ color: '#9CA3AF', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'monospace' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-8 flex items-center gap-2"
        aria-hidden="true"
      >
        <div className="flex flex-col gap-1">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="w-px"
              style={{ height: '8px', background: '#FF3B30', opacity: 1 - i * 0.3 }}
              animate={{ opacity: [1 - i * 0.3, 0.1, 1 - i * 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
        <span style={{ color: '#9CA3AF', fontSize: '0.6rem', letterSpacing: '0.15em', fontFamily: 'monospace' }}>
          SCROLL
        </span>
      </motion.div>
    </section>
  )
}
