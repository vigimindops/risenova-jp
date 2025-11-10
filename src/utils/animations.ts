/**
 * Animation Utilities
 * Performance-optimized animation helpers with accessibility support
 */

export const animationVariants = {
  // Fade animations
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  
  // Slide animations
  slideUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },
  
  slideDown: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
  },
  
  slideLeft: {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  },
  
  slideRight: {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
  },
  
  // Scale animations
  scaleIn: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
  },
  
  // Rotate animations
  rotateIn: {
    initial: { opacity: 0, rotate: -180 },
    animate: { opacity: 1, rotate: 0 },
    exit: { opacity: 0, rotate: 180 },
  },
}

export const transitionPresets = {
  smooth: {
    type: 'tween',
    ease: [0.22, 1, 0.36, 1],
    duration: 0.6,
  },
  
  spring: {
    type: 'spring',
    stiffness: 400,
    damping: 25,
  },
  
  bounce: {
    type: 'spring',
    stiffness: 500,
    damping: 15,
  },
  
  fast: {
    type: 'tween',
    ease: 'easeOut',
    duration: 0.3,
  },
  
  slow: {
    type: 'tween',
    ease: 'easeInOut',
    duration: 1,
  },
}

export const hoverPresets = {
  lift: {
    scale: 1.05,
    y: -4,
    transition: transitionPresets.spring,
  },
  
  glow: {
    scale: 1.02,
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
    transition: transitionPresets.smooth,
  },
  
  rotate: {
    rotate: 5,
    scale: 1.05,
    transition: transitionPresets.spring,
  },
}

export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

/**
 * Get animation props based on reduced motion preference
 */
export function getAnimationProps(reducedMotion: boolean) {
  if (reducedMotion) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.3 },
    }
  }
  
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: transitionPresets.smooth,
  }
}

