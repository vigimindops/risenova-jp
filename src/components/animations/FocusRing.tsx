'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface FocusRingProps {
  children: ReactNode
  className?: string
}

export function FocusRing({ children, className = '' }: FocusRingProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      whileFocus={{
        scale: 1.02,
        transition: { type: 'spring', stiffness: 400, damping: 25 },
      }}
    >
      {children}
      <motion.div
        className="absolute inset-0 rounded-lg border-2 border-primary opacity-0 focus-within:opacity-100 pointer-events-none"
        initial={{ scale: 0.95, opacity: 0 }}
        whileFocus={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.2 }}
      />
    </motion.div>
  )
}

