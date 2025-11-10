'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations, useLocale } from 'next-intl'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'
import { contactSchema, type ContactFormData } from '@/lib/schemas/auth'
import { useToast } from '@/hooks/use-toast'

const contactInfo = [
  {
    icon: Mail,
    titleKey: 'email',
    value: 'info@risenova.jp',
    link: 'mailto:info@risenova.jp',
  },
  {
    icon: Phone,
    titleKey: 'phone',
    value: '+81-3-1234-5678',
    link: 'tel:+81312345678',
  },
  {
    icon: MapPin,
    titleKey: 'address',
    value: { en: 'Tokyo, Japan', ja: '東京都、日本', bn: 'টোকিও, জাপান' },
    link: '#',
  },
]

export default function ContactPage() {
  const t = useTranslations('contact')
  const tCommon = useTranslations('common')
  const locale = useLocale()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) throw new Error('Failed to send message')

      toast({
        title: tCommon('success'),
        description: t('form.success'),
        variant: 'success',
      })
      reset()
    } catch (error) {
      toast({
        title: tCommon('error'),
        description: t('form.error'),
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-gradient">{t('title')}</span>
            </h1>
            <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-background-surface">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>{t('form.title')}</CardTitle>
                  <CardDescription>{t('form.description')}</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <Input
                        {...register('name')}
                        placeholder={t('form.name')}
                        className={errors.name ? 'border-error' : ''}
                      />
                      {errors.name && (
                        <p className="text-sm text-error mt-1">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <Input
                        {...register('email')}
                        type="email"
                        placeholder={t('form.email')}
                        className={errors.email ? 'border-error' : ''}
                      />
                      {errors.email && (
                        <p className="text-sm text-error mt-1">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <Input
                        {...register('phone')}
                        type="tel"
                        placeholder={t('form.phone')}
                        className={errors.phone ? 'border-error' : ''}
                      />
                    </div>

                    <div>
                      <Input
                        {...register('subject')}
                        placeholder={t('form.subject')}
                        className={errors.subject ? 'border-error' : ''}
                      />
                      {errors.subject && (
                        <p className="text-sm text-error mt-1">{errors.subject.message}</p>
                      )}
                    </div>

                    <div>
                      <Textarea
                        {...register('message')}
                        rows={6}
                        placeholder={t('form.message')}
                        className={errors.message ? 'border-error' : ''}
                      />
                      {errors.message && (
                        <p className="text-sm text-error mt-1">{errors.message.message}</p>
                      )}
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        t('form.sending')
                      ) : (
                        <>
                          {t('form.send')}
                          <Send className="ml-2 w-4 h-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-3xl font-bold mb-6">{t('info.title')}</h2>
                <p className="text-text-secondary mb-8">{t('info.subtitle')}</p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon
                  const displayValue =
                    typeof info.value === 'object' 
                      ? (info.value[locale as 'en' | 'ja' | 'bn'] || info.value.en)
                      : info.value
                  return (
                    <Card key={index} className="hover:border-primary/50 transition-all">
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold mb-1">{t(`info.${info.titleKey}`)}</h3>
                            <a
                              href={info.link}
                              className="text-text-secondary hover:text-primary transition-colors"
                            >
                              {displayValue}
                            </a>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-2">{t('info.businessHours')}</h3>
                      <p className="text-text-secondary">{t('info.hours')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
