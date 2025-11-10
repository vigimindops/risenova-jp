'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { useTranslations } from 'next-intl'

const stats = [
  { id: '1', value: '10,000+', labelKey: 'stats.applications' },
  { id: '2', value: '98.5', labelKey: 'stats.successRate', suffix: '%' },
  { id: '3', value: '50', labelKey: 'stats.timeSaved', suffix: '%' },
  { id: '4', value: '24/7', labelKey: 'stats.support' },
]

function AnimatedCounter({ value, suffix }: { value: string; suffix: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const numericValue = value.replace(/[^0-9.]/g, '')
  const isNumeric = numericValue !== ''

  if (!isNumeric) {
    return (
      <span ref={ref} className="text-5xl md:text-6xl font-bold text-gradient">
        {value}
      </span>
    )
  }

  return (
    <span ref={ref} className="text-5xl md:text-6xl font-bold text-gradient">
      {isInView ? value : '0'}
      {suffix && <span className="text-3xl">{suffix}</span>}
    </span>
  )
}

export function StatsSection() {
  const t = useTranslations('home')

  return (
    <section className="py-24 bg-gradient-to-b from-background to-background-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(139,92,246,0.1),transparent_50%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="mb-4">
                <AnimatedCounter value={stat.value} suffix={stat.suffix || ''} />
              </div>
              <p className="text-lg text-text-secondary font-medium">{t(stat.labelKey)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
