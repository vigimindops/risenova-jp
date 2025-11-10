'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Zap, Shield, Clock, Globe, Lock, BarChart } from 'lucide-react'

const features = [
  { 
    icon: Zap, 
    titleKey: 'lightning.title', 
    descriptionKey: 'lightning.description',
    professionalTitle: 'Lightning-Fast Processing',
    professionalDescription: 'Experience unprecedented speed with our AI-powered automation. What used to take weeks now happens in hours, giving you more time to focus on what matters most.'
  },
  { 
    icon: Shield, 
    titleKey: 'security.title', 
    descriptionKey: 'security.description',
    professionalTitle: 'Bank-Level Security',
    professionalDescription: 'Your sensitive immigration documents are protected with military-grade encryption. We treat your data with the same care we\'d want for our own—complete privacy and absolute security.'
  },
  { 
    icon: Clock, 
    titleKey: 'tracking.title', 
    descriptionKey: 'tracking.description',
    professionalTitle: 'Real-Time Tracking',
    professionalDescription: 'Stay informed every step of the way. Get instant updates on your application status, so you\'re never left wondering. Transparency isn\'t just a feature—it\'s our promise.'
  },
  { 
    icon: Globe, 
    titleKey: 'language.title', 
    descriptionKey: 'language.description',
    professionalTitle: 'Multi-Language Support',
    professionalDescription: 'We speak your language—literally. Our platform supports English, Japanese, and Bengali, ensuring clear communication and understanding throughout your journey.'
  },
  { 
    icon: Lock, 
    titleKey: 'privacy.title', 
    descriptionKey: 'privacy.description',
    professionalTitle: 'Complete Privacy Control',
    professionalDescription: 'Your information belongs to you. We provide full control over your data with industry-leading privacy settings. You decide what\'s shared and what stays private.'
  },
  { 
    icon: BarChart, 
    titleKey: 'analytics.title', 
    descriptionKey: 'analytics.description',
    professionalTitle: 'Smart Analytics Dashboard',
    professionalDescription: 'Make informed decisions with comprehensive insights. Track your application progress, understand timelines, and optimize your immigration strategy with data-driven intelligence.'
  },
]

export function GrippedFeaturesSection() {
  const t = useTranslations('features')

  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="absolute inset-0 features-grid-pattern opacity-20" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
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
                whileHover={{ y: -5 }}
                className="group"
              >
                {/* Gripped Container for Each Feature */}
                <div className="relative gripped-feature-container h-full">
                  {/* Decorative Corner Elements */}
                  <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
                  <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
                  <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
                  <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
                  
                  {/* Grip Lines */}
                  <div className="absolute inset-0 gripped-lines opacity-20" />
                  
                  {/* Content */}
                  <div className="relative px-6 md:px-8 py-8 md:py-10 flex flex-col h-full">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="relative mb-5 inline-block w-fit"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-secondary/40 rounded-xl blur-xl opacity-60 group-hover:opacity-80 transition-opacity" />
                      <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg group-hover:shadow-primary/50 transition-all duration-300">
                        <Icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                      </div>
                    </motion.div>

                    {/* Title */}
                    <motion.h3
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                      className="text-xl md:text-2xl font-bold mb-3 leading-tight"
                    >
                      <span className="gripped-feature-title">
                        {feature.professionalTitle}
                      </span>
                    </motion.h3>
                    
                    {/* Description */}
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                      className="text-sm md:text-base text-text-secondary/80 leading-relaxed flex-grow group-hover:text-text-secondary transition-colors"
                      style={{ lineHeight: '1.7' }}
                    >
                      {feature.professionalDescription}
                    </motion.p>

                    {/* Decorative Line */}
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: index * 0.1 + 0.5, ease: 'easeOut' }}
                      className="mt-5 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
                    />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

