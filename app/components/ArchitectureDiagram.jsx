'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const nodeTypeColors = {
  client: '#FF3B30',
  frontend: '#3B82F6',
  backend: '#10B981',
  database: '#F59E0B',
  service: '#8B5CF6',
}

const nodeTypeLabels = {
  client: 'CLIENT',
  frontend: 'FRONTEND',
  backend: 'BACKEND',
  database: 'DATABASE',
  service: 'SERVICE',
}

function Node({ node, index, onHover, hovered }) {
  const color = nodeTypeColors[node.type] || '#9CA3AF'
  const isHovered = hovered === node.id

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.07 }}
      className="relative cursor-pointer"
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
      style={{ zIndex: isHovered ? 10 : 1 }}
    >
      <motion.div
        className="px-4 py-3 relative"
        style={{
          border: `1px solid ${isHovered ? color : '#1F2937'}`,
          background: isHovered ? 'rgba(255,255,255,0.03)' : 'transparent',
          minWidth: '120px',
          transition: 'border-color 0.2s, background 0.2s',
        }}
        animate={{ y: isHovered ? -2 : 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Type badge */}
        <div
          className="text-[9px] font-mono mb-1.5"
          style={{ color, letterSpacing: '0.12em' }}
        >
          {nodeTypeLabels[node.type]}
        </div>
        <div
          className="text-sm font-semibold"
          style={{ color: '#F3F4F6' }}
        >
          {node.label}
        </div>
        {/* Corner accent */}
        <div
          className="absolute top-0 right-0 w-1.5 h-1.5"
          style={{ background: color, opacity: isHovered ? 1 : 0.3 }}
        />
      </motion.div>

      {/* Tooltip */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 p-3 text-xs z-20"
            style={{
              border: `1px solid ${color}`,
              background: '#0B0B0C',
              width: '220px',
              color: '#9CA3AF',
              lineHeight: '1.6',
            }}
          >
            <div className="font-semibold mb-1" style={{ color: '#F3F4F6', fontSize: '0.7rem' }}>
              {node.label}
            </div>
            {node.description}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function DataFlowArrow({ delay = 0 }) {
  return (
    <div className="flex flex-col items-center gap-1 py-2">
      <motion.div
        className="w-px"
        style={{ background: '#FF3B30', height: '24px' }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.3, delay }}
      />
      {/* Animated data packet */}
      <motion.div
        className="w-1.5 h-1.5"
        style={{ background: '#FF3B30' }}
        animate={{ y: [0, 20, 0], opacity: [1, 0.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: delay + 0.5, ease: 'easeInOut' }}
      />
      <motion.div
        style={{
          width: 0,
          height: 0,
          borderLeft: '4px solid transparent',
          borderRight: '4px solid transparent',
          borderTop: '6px solid #FF3B30',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.3 }}
      />
    </div>
  )
}

export default function ArchitectureDiagram({ architecture }) {
  const [hovered, setHovered] = useState(null)

  if (!architecture) return null

  // Build linear flow from edges
  const { nodes, edges } = architecture

  // Create ordered sequence by following edges
  const buildSequence = () => {
    const sequence = []
    const nodeMap = {}
    nodes.forEach(n => { nodeMap[n.id] = n })

    // Find root (no incoming edges)
    const hasIncoming = new Set(edges.map(e => e.to))
    const roots = nodes.filter(n => !hasIncoming.has(n.id))

    // BFS traversal
    const visited = new Set()
    const queue = roots.map(r => r.id)
    while (queue.length > 0) {
      const id = queue.shift()
      if (visited.has(id)) continue
      visited.add(id)
      if (nodeMap[id]) sequence.push(nodeMap[id])
      const children = edges.filter(e => e.from === id).map(e => e.to)
      queue.push(...children)
    }
    return sequence
  }

  const sequence = buildSequence()

  return (
    <div className="p-6" style={{ border: '1px solid #1F2937', background: 'rgba(255,255,255,0.01)' }}>
      <div className="flex items-center gap-2 mb-6">
        <span style={{ color: '#FF3B30', fontSize: '0.65rem', fontFamily: 'monospace', letterSpacing: '0.15em' }}>
          ARCHITECTURE DIAGRAM
        </span>
        <div className="h-px flex-1" style={{ background: '#1F2937' }} />
        <span style={{ color: '#9CA3AF', fontSize: '0.65rem', fontFamily: 'monospace' }}>
          HOVER NODES FOR DETAIL
        </span>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6">
        {Object.entries(nodeTypeColors).map(([type, color]) => (
          <div key={type} className="flex items-center gap-1.5">
            <div className="w-2 h-2" style={{ background: color }} />
            <span style={{ color: '#9CA3AF', fontSize: '0.6rem', fontFamily: 'monospace', letterSpacing: '0.1em' }}>
              {nodeTypeLabels[type]}
            </span>
          </div>
        ))}
      </div>

      {/* Flow diagram */}
      <div className="flex flex-col items-start gap-0">
        {sequence.map((node, i) => (
          <div key={node.id} className="flex flex-col items-start">
            <Node
              node={node}
              index={i}
              hovered={hovered}
              onHover={setHovered}
            />
            {i < sequence.length - 1 && (
              <DataFlowArrow delay={i * 0.1 + 0.3} />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
