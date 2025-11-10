'use client'

import { motion } from 'framer-motion'
import { SkeletonLoader } from './SkeletonLoader'

interface LoadingStateProps {
  message?: string
  skeletonCount?: number
}

export function LoadingState({ message = 'Loading...', skeletonCount = 3 }: LoadingStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4 p-6"
    >
      <div className="flex items-center gap-3">
        <motion.div
          className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          style={{ willChange: 'transform' }}
        />
        <span className="text-text-secondary">{message}</span>
      </div>
      <div className="space-y-2">
        <SkeletonLoader count={skeletonCount} />
      </div>
    </motion.div>
  )
}

