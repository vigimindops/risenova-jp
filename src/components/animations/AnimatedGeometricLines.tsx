'use client'

import { useReducedMotion } from 'framer-motion'

export function AnimatedGeometricLines() {
  const prefersReducedMotion = useReducedMotion()

  // Simplified - single static layer for better performance
  if (prefersReducedMotion) {
    return (
      <div className="absolute inset-0 geometric-lines" aria-hidden="true" />
    )
  }

  return (
    <div 
      className="absolute inset-0 overflow-hidden geometric-lines" 
      aria-hidden="true"
      style={{ 
        willChange: 'auto',
        contain: 'layout style paint'
      }}
    />
  )
}

