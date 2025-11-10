'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Zap, Shield, Clock, Globe, Lock, BarChart } from 'lucide-react'

const features = [
  { icon: Zap, titleKey: 'lightning.title', descriptionKey: 'lightning.description' },
  { icon: Shield, titleKey: 'security.title', descriptionKey: 'security.description' },
  { icon: Clock, titleKey: 'tracking.title', descriptionKey: 'tracking.description' },
  { icon: Globe, titleKey: 'language.title', descriptionKey: 'language.description' },
  { icon: Lock, titleKey: 'privacy.title', descriptionKey: 'privacy.description' },
  { icon: BarChart, titleKey: 'analytics.title', descriptionKey: 'analytics.description' },
]

export function FeaturesSection() {
  const t = useTranslations('features')

  return (
    <section className="py-32 md:py-40 bg-background-surface relative overflow-hidden">
      {/* Advanced Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="absolute inset-0 features-grid-pattern opacity-20" />
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section - Advanced Design */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
        >
            <span className="text-sm font-semibold text-primary px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              Why Choose Us
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
          >
            Why Choose <span className="text-gradient">Risenova</span>?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto leading-relaxed"
          >
            Experience the difference with cutting-edge technology and unmatched service quality
          </motion.p>
        </motion.div>

        {/* Features Grid - Advanced Card Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  ease: 'easeOut'
                }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <Card className="h-full advanced-feature-card border-border/50 hover:border-primary/50 transition-all duration-500 overflow-hidden relative">
                  {/* Gradient Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-secondary/0 group-hover:from-primary/5 group-hover:via-primary/5 group-hover:to-secondary/5 transition-all duration-500" />
                  
                  {/* Animated Border Glow */}
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 blur-xl" />
                  </div>

                  <CardHeader className="relative z-10 p-8">
                    {/* Icon Container - Advanced Design */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="relative mb-6"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                      <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg group-hover:shadow-primary/50 transition-shadow">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      {/* Pulse Effect */}
                      <div className="absolute inset-0 rounded-xl border-2 border-primary/30 animate-ping opacity-0 group-hover:opacity-100" />
                    </motion.div>

                    <CardTitle className="text-2xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
                      {t(feature.titleKey)}
                    </CardTitle>
                    
                    <CardDescription className="text-base text-text-secondary leading-relaxed group-hover:text-text-primary/80 transition-colors">
                      {t(feature.descriptionKey)}
                    </CardDescription>

                    {/* Decorative Line */}
                    <div className="mt-6 h-0.5 w-0 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-500" />
                  </CardHeader>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
