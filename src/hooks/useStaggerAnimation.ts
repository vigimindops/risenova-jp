'use client'

import { useReducedMotion } from 'framer-motion'

export function useStaggerAnimation(itemCount: number, baseDelay: number = 0.1) {
  const prefersReducedMotion = useReducedMotion()

  const getStaggerProps = (index: number) => {
    if (prefersReducedMotion) {
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.3 },
      }
    }

    return {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: {
        duration: 0.6,
        delay: index * baseDelay,
        ease: [0.22, 1, 0.36, 1], // Custom easing
      },
    }
  }

  return { getStaggerProps, prefersReducedMotion }
}

