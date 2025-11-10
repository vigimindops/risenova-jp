'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Zap, Shield, FileText } from 'lucide-react'
import Link from 'next/link'
import { useLocale } from 'next-intl'
import { AnimatedGeometricLines } from '@/components/animations/AnimatedGeometricLines'
import { useStaggerAnimation } from '@/hooks/useStaggerAnimation'
import { useHoverAnimation } from '@/hooks/useHoverAnimation'
import { ProcessingCoreSystem } from './ProcessingCoreSystem'

export function HeroSection() {
  const t = useTranslations('home')
  const tCommon = useTranslations('common')
  const locale = useLocale()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Geometric Agency-Style Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Base Professional Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent" />

        {/* Geometric Grid Pattern */}
        <div className="absolute inset-0 geometric-grid" />
        
        {/* Geometric Shapes - Optimized (Reduced for Performance) */}
        <div className="absolute inset-0 geometric-shapes">
          <div className="absolute top-20 left-10 w-64 h-64 geometric-triangle-1" />
          <div className="absolute bottom-32 left-1/4 w-72 h-72 geometric-square-1" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 geometric-hexagon-1" />
        </div>
        
        {/* Animated Geometric Lines - Optimized */}
        <AnimatedGeometricLines />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background-elevated/80 backdrop-blur-sm border border-border mb-8"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-text-secondary">{t('trustBadge')}</span>
          </motion.div>

          {/* Main Headline - Terminal Style Deep Background */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl lg:text-3xl font-mono font-medium mb-6 relative z-0 opacity-30"
          >
            <span className="text-terminal-title">{t('title')}</span>
          </motion.h1>

          {/* Subheadline - Terminal Style Deep Background */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xs md:text-sm lg:text-base font-mono text-terminal-text mb-12 max-w-3xl mx-auto leading-relaxed relative z-0 opacity-30"
          >
            <span className="text-success/50">$</span>{' '}
            <span className="text-primary/30">risenova</span>{' '}
            <span className="text-text-tertiary/40">--process</span>{' '}
            <span className="text-terminal-content">{t('subtitle')}</span>
            <span className="inline-block w-2 h-4 bg-success/30 ml-1 animate-pulse" />
          </motion.p>

          {/* CTA Buttons with Enhanced Animations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              style={{ willChange: 'transform' }}
          >
            <Button size="lg" className="group" asChild>
                <Link href={`/${locale}/dashboard`}>
                {tCommon('getStarted')}
                  <motion.span
                    className="inline-block ml-2"
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 500 }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.span>
              </Link>
            </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              style={{ willChange: 'transform' }}
            >
            <Button size="lg" variant="secondary" asChild>
              <Link href={`/${locale}/services`}>{tCommon('learnMore')}</Link>
            </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              style={{ willChange: 'transform' }}
            >
              <Button size="lg" variant="outline" className="group" asChild>
                <Link href={`/${locale}/dashboard/visa-processing`}>
                  <FileText className="mr-2 w-5 h-5" />
                  Visa Processing
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Processing Core System - Interactive */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="w-full"
          >
            <ProcessingCoreSystem />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-text-tertiary rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-text-tertiary rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  )
}
