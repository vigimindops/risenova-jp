'use client'

import React, { memo, Suspense, lazy, useMemo, useCallback } from 'react'
import { motion, MotionProps } from 'framer-motion'
import { cn } from '@/lib/utils/cn'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { AlertCircle, Loader2 } from 'lucide-react'

/**
 * Design Tokens - Following atomic design principles
 */
const designTokens = {
  colors: {
    primary: 'hsl(var(--primary))',
    secondary: 'hsl(var(--secondary))',
    background: 'hsl(var(--background))',
    foreground: 'hsl(var(--foreground))',
    border: 'hsl(var(--border))',
  },
  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem',
  },
  typography: {
    fontFamily: {
      sans: 'var(--font-sans)',
      display: 'var(--font-display)',
      mono: 'var(--font-mono)',
    },
    sizes: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
    },
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
  transitions: {
    default: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    fast: 'all 0.15s ease-out',
    slow: 'all 0.5s ease-in-out',
  },
} as const

/**
 * Feature Card Variants
 */
export type FeatureCardVariant = 'default' | 'highlighted' | 'minimal' | 'gradient'

/**
 * Feature Card Size
 */
export type FeatureCardSize = 'sm' | 'md' | 'lg'

/**
 * Icon Component Type - Flexible to support Lucide icons and custom icons
 */
export type IconComponent = React.ComponentType<{ className?: string; size?: number | string }>

/**
 * Props Interface for FeatureCard Component
 * 
 * @interface FeatureCardProps
 * @property {string} title - Required: Main title of the feature card
 * @property {string} description - Required: Description text for the feature
 * @property {IconComponent} icon - Required: Icon component (from lucide-react or custom)
 * @property {FeatureCardVariant} variant - Optional: Visual variant style (default: 'default')
 * @property {FeatureCardSize} size - Optional: Size variant (default: 'md')
 * @property {string} href - Optional: Link URL for navigation
 * @property {string} buttonText - Optional: Text for action button
 * @property {() => void} onClick - Optional: Click handler function
 * @property {boolean} loading - Optional: Loading state indicator
 * @property {boolean} disabled - Optional: Disabled state
 * @property {string} className - Optional: Additional CSS classes
 * @property {string} 'data-testid' - Optional: Test identifier for testing
 * @property {React.ReactNode} children - Optional: Additional content to render
 * @property {boolean} showBadge - Optional: Show badge indicator
 * @property {string} badgeText - Optional: Badge text content
 * @property {MotionProps} motionProps - Optional: Framer Motion animation props
 * @property {boolean} lazyLoad - Optional: Enable lazy loading for icon
 */
export interface FeatureCardProps {
  /** Main title of the feature card */
  title: string
  /** Description text for the feature */
  description: string
  /** Icon component (from lucide-react or custom) */
  icon: IconComponent
  /** Visual variant style */
  variant?: FeatureCardVariant
  /** Size variant */
  size?: FeatureCardSize
  /** Link URL for navigation */
  href?: string
  /** Text for action button */
  buttonText?: string
  /** Click handler function */
  onClick?: () => void
  /** Loading state indicator */
  loading?: boolean
  /** Disabled state */
  disabled?: boolean
  /** Additional CSS classes */
  className?: string
  /** Test identifier for testing */
  'data-testid'?: string
  /** Additional content to render */
  children?: React.ReactNode
  /** Show badge indicator */
  showBadge?: boolean
  /** Badge text content */
  badgeText?: string
  /** Framer Motion animation props */
  motionProps?: MotionProps
  /** Enable lazy loading for icon */
  lazyLoad?: boolean
}


/**
 * Loading Skeleton Component
 */
const LoadingSkeleton: React.FC<{ size?: FeatureCardSize }> = ({ size = 'md' }) => {
  const heightClass = {
    sm: 'h-32',
    md: 'h-40',
    lg: 'h-48',
  }[size]

  return (
    <Card className={heightClass}>
      <CardHeader>
        <div className="flex items-start gap-4">
          <Skeleton className="w-12 h-12 rounded-lg" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
      </CardHeader>
    </Card>
  )
}

/**
 * Lazy Icon Component
 */
const LazyIcon: React.FC<{ icon: IconComponent; className?: string; size?: number }> = ({
  icon: Icon,
  className,
  size = 24,
}) => {
  const LazyIconComponent = useMemo(
    () =>
      lazy(() =>
        Promise.resolve({
          default: Icon,
        })
      ),
    [Icon]
  )

  return (
    <Suspense fallback={<Loader2 className={className} size={size} />}>
      <LazyIconComponent className={className} size={size} />
    </Suspense>
  )
}

/**
 * FeatureCard Component
 * 
 * A comprehensive, production-ready feature card component with:
 * - Mobile-first responsive design
 * - Full accessibility support (ARIA labels, keyboard navigation)
 * - Error boundaries and loading states
 * - Performance optimizations (memoization, lazy loading)
 * - Design system integration
 * - Multiple variants and sizes
 * 
 * @example
 * ```tsx
 * <FeatureCard
 *   title="Fast Processing"
 *   description="Process applications in minutes"
 *   icon={Zap}
 *   variant="highlighted"
 *   href="/features/fast"
 *   buttonText="Learn More"
 * />
 * ```
 * 
 * @param {FeatureCardProps} props - Component props
 * @returns {JSX.Element} FeatureCard component
 */
const FeatureCardComponent: React.FC<FeatureCardProps> = ({
  title,
  description,
  icon: Icon,
  variant = 'default',
  size = 'md',
  href,
  buttonText,
  onClick,
  loading = false,
  disabled = false,
  className,
  'data-testid': testId,
  children,
  showBadge = false,
  badgeText,
  motionProps,
  lazyLoad = false,
}) => {
  // Memoized variant styles
  const variantStyles = useMemo(() => {
    const baseStyles = 'transition-all duration-300'
    const variants = {
      default: 'border-border bg-background-elevated hover:border-primary/50',
      highlighted: 'border-primary/50 bg-primary/5 hover:bg-primary/10 hover:border-primary',
      minimal: 'border-transparent bg-transparent hover:bg-background-elevated',
      gradient: 'border-transparent bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent hover:from-primary/20 hover:via-secondary/10',
    }
    return cn(baseStyles, variants[variant])
  }, [variant])

  // Memoized size styles
  const sizeStyles = useMemo(() => {
    const sizes = {
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    }
    return sizes[size]
  }, [size])

  // Memoized icon size
  const iconSize = useMemo(() => {
    const sizes = {
      sm: 20,
      md: 24,
      lg: 32,
    }
    return sizes[size]
  }, [size])

  // Memoized click handler
  const handleClick = useCallback(() => {
    if (!disabled && !loading && onClick) {
      onClick()
    }
  }, [disabled, loading, onClick])

  // Memoized keyboard handler
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.key === 'Enter' || e.key === ' ') && !disabled && !loading) {
        e.preventDefault()
        handleClick()
      }
    },
    [disabled, loading, handleClick]
  )

  // Render icon with lazy loading support
  const renderIcon = () => {
    if (lazyLoad) {
      return <LazyIcon icon={Icon} className="w-6 h-6 text-primary" size={iconSize} />
    }
    return <Icon className="w-6 h-6 text-primary" size={iconSize} aria-hidden="true" />
  }

  // Base card content
  const cardContent = (
    <Card
      className={cn(
        variantStyles,
        sizeStyles,
        disabled && 'opacity-50 cursor-not-allowed',
        loading && 'pointer-events-none',
        className
      )}
      data-testid={testId || 'feature-card'}
      role="article"
      aria-label={title}
      aria-busy={loading}
      aria-disabled={disabled}
    >
      <CardHeader className="relative">
        {showBadge && badgeText && (
          <div
            className="absolute top-2 right-2 px-2 py-1 text-xs font-semibold rounded-full bg-primary/20 text-primary border border-primary/30"
            aria-label={`Badge: ${badgeText}`}
          >
            {badgeText}
          </div>
        )}

        <div className="flex items-start gap-4">
          <div
            className={cn(
              'flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg transition-transform duration-300',
              !disabled && 'group-hover:scale-110 group-hover:rotate-3'
            )}
            aria-hidden="true"
          >
            {loading ? (
              <Loader2 className="w-6 h-6 text-white animate-spin" aria-label="Loading" />
            ) : (
              renderIcon()
            )}
          </div>

          <div className="flex-1 min-w-0">
            <CardTitle
              className={cn(
                'text-foreground mb-2',
                size === 'sm' && 'text-lg',
                size === 'md' && 'text-xl',
                size === 'lg' && 'text-2xl'
              )}
            >
              {title}
            </CardTitle>
            <CardDescription
              className={cn(
                'text-text-secondary leading-relaxed',
                size === 'sm' && 'text-sm',
                size === 'md' && 'text-base',
                size === 'lg' && 'text-lg'
              )}
            >
              {description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      {children && <CardContent>{children}</CardContent>}

      {(buttonText || href) && (
        <CardFooter className="pt-4">
          {href ? (
            <Button
              asChild
              variant={variant === 'highlighted' ? 'default' : 'outline'}
              size={size === 'lg' ? 'lg' : 'default'}
              disabled={disabled || loading}
              className="w-full sm:w-auto"
              aria-label={`${buttonText || 'Learn more'} about ${title}`}
            >
              <a href={href} onClick={handleClick} onKeyDown={handleKeyDown}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                    Loading...
                  </>
                ) : (
                  buttonText || 'Learn More'
                )}
              </a>
            </Button>
          ) : (
            <Button
              variant={variant === 'highlighted' ? 'default' : 'outline'}
              size={size === 'lg' ? 'lg' : 'default'}
              onClick={handleClick}
              onKeyDown={handleKeyDown}
              disabled={disabled || loading}
              className="w-full sm:w-auto"
              aria-label={buttonText || `Action for ${title}`}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  Loading...
                </>
              ) : (
                buttonText || 'Learn More'
              )}
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  )

  // Wrap with motion if motionProps provided
  if (motionProps) {
    return (
      <motion.div
        {...motionProps}
        className="group"
        role="group"
        aria-label={`Feature card: ${title}`}
      >
        {cardContent}
      </motion.div>
    )
  }

  return (
    <div className="group" role="group" aria-label={`Feature card: ${title}`}>
      {cardContent}
    </div>
  )
}

/**
 * FeatureCard with Error Boundary and Loading State
 * 
 * Wraps the FeatureCard component with error boundary and loading state handling
 */
export const FeatureCard: React.FC<FeatureCardProps> = (props) => {
  if (props.loading) {
    return <LoadingSkeleton size={props.size} />
  }

  return (
    <ErrorBoundary
      onError={(error, errorInfo) => {
        // Log error to error tracking service (e.g., Sentry)
        console.error('FeatureCard Error:', error, errorInfo)
      }}
      resetKeys={[props.title, props.description]}
    >
      <FeatureCardComponent {...props} />
    </ErrorBoundary>
  )
}

// Memoize component for performance
FeatureCard.displayName = 'FeatureCard'

export default memo(FeatureCard)

