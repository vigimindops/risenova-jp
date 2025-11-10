'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, Zap, ShieldCheck, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useLocale } from 'next-intl'

const services = [
  {
    icon: FileText,
    href: 'visa-processing',
    titleKey: 'visaProcessing.title',
    descriptionKey: 'visaProcessing.description',
  },
  {
    icon: Zap,
    href: 'document-automation',
    titleKey: 'documentAutomation.title',
    descriptionKey: 'documentAutomation.description',
  },
  {
    icon: ShieldCheck,
    href: 'ai-verification',
    titleKey: 'aiVerification.title',
    descriptionKey: 'aiVerification.description',
  },
]

export function ServicesSection() {
  const t = useTranslations('services')
  const tCommon = useTranslations('common')
  const locale = useLocale()

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">{t('title')}</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">{t('subtitle')}</p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.href}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full flex flex-col group hover:border-primary/50">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl mb-2">{t(service.titleKey)}</CardTitle>
                    <CardDescription className="text-base">{t(service.descriptionKey)}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <Button variant="ghost" className="w-full group/btn mt-auto" asChild>
                      <Link href={`/${locale}/services/${service.href}`}>
                        {tCommon('learnMore')}
                        <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
