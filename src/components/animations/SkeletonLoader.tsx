'use client'

import { motion } from 'framer-motion'

interface SkeletonLoaderProps {
  className?: string
  count?: number
  height?: string
}

export function SkeletonLoader({ className = '', count = 1, height = 'h-4' }: SkeletonLoaderProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <motion.div
          key={index}
          className={`${height} bg-background-elevated rounded-lg ${className}`}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.1,
          }}
          style={{ willChange: 'opacity' }}
          aria-label="Loading"
        />
      ))}
    </>
  )
}

