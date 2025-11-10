'use client'

import { useReducedMotion } from 'framer-motion'
import { useState } from 'react'

export function useHoverAnimation() {
  const prefersReducedMotion = useReducedMotion()
  const [isHovered, setIsHovered] = useState(false)

  const hoverProps = prefersReducedMotion
    ? {}
    : {
        whileHover: {
          scale: 1.02,
          y: -4,
          transition: {
            type: 'spring',
            stiffness: 400,
            damping: 25,
          },
        },
        whileTap: {
          scale: 0.98,
        },
      }

  return {
    hoverProps,
    isHovered,
    setIsHovered,
    prefersReducedMotion,
  }
}

