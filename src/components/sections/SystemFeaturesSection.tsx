'use client'

import { motion } from 'framer-motion'
import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  LayoutDashboard,
  FileText,
  Brain,
  Shield,
  Zap,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Globe,
  Lock,
} from 'lucide-react'

const systemFeatures = [
  {
    icon: LayoutDashboard,
    title: 'Enterprise Dashboard',
    description: 'Professional dashboard with real-time analytics, performance metrics, and comprehensive data visualization.',
    href: '/dashboard',
    color: 'from-purple-500 to-indigo-500',
    features: ['Real-time Analytics', 'Performance Tracking', 'Data Visualization'],
  },
  {
    icon: FileText,
    title: 'Visa Processing System',
    description: 'AI-powered visa application processing with automated document generation, katakana conversion, and success probability analysis.',
    href: '/dashboard/visa-processing',
    color: 'from-blue-500 to-cyan-500',
    features: ['AI Analysis', 'Auto Document Generation', 'Katakana Conversion'],
  },
  {
    icon: Brain,
    title: 'AI-Powered Analysis',
    description: 'Advanced AI analysis with success probability calculation, risk assessment, and personalized recommendations.',
    href: '/dashboard',
    color: 'from-green-500 to-emerald-500',
    features: ['Success Prediction', 'Risk Assessment', 'Smart Recommendations'],
  },
  {
    icon: Shield,
    title: 'Document Verification',
    description: 'Bank-level security with automated document verification, fraud detection, and compliance checking.',
    href: '/dashboard/verification',
    color: 'from-orange-500 to-red-500',
    features: ['Fraud Detection', 'Compliance Check', 'Secure Processing'],
  },
  {
    icon: Zap,
    title: 'Automation Engine',
    description: 'Streamline workflows with intelligent automation, reducing processing time by up to 50%.',
    href: '/dashboard/automation',
    color: 'from-yellow-500 to-amber-500',
    features: ['Workflow Automation', 'Time Savings', 'Efficiency Boost'],
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Comprehensive analytics dashboard with insights, trends, and performance metrics.',
    href: '/dashboard/analytics',
    color: 'from-pink-500 to-rose-500',
    features: ['Trend Analysis', 'Performance Metrics', 'Data Insights'],
  },
]

export function SystemFeaturesSection() {
  const t = useTranslations('home')
  const locale = useLocale()

  return (
    <section className="py-32 md:py-40 bg-background-surface relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="absolute inset-0 features-grid-pattern opacity-20" />
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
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
            <span className="text-sm font-semibold text-primary px-4 py-2 rounded-full bg-primary/10 border border-primary/20 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              New System Features
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
          >
            Professional <span className="text-gradient">Enterprise System</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto leading-relaxed"
          >
            Experience our cutting-edge platform with AI-powered automation, real-time analytics, and comprehensive visa processing capabilities
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {systemFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: 'easeOut',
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
                    {/* Icon Container */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="relative mb-6"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity`} />
                      <div className={`relative w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg group-hover:shadow-primary/50 transition-shadow`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      {/* Pulse Effect */}
                      <div className="absolute inset-0 rounded-xl border-2 border-primary/30 animate-ping opacity-0 group-hover:opacity-100" />
                    </motion.div>

                    <CardTitle className="text-2xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
                      {feature.title}
                    </CardTitle>

                    <CardDescription className="text-base text-text-secondary leading-relaxed group-hover:text-text-primary/80 transition-colors mb-4">
                      {feature.description}
                    </CardDescription>

                    {/* Features List */}
                    <ul className="space-y-2 mb-6">
                      {feature.features.map((item, idx) => (
                        <li key={idx} className="flex items-center text-sm text-text-secondary">
                          <CheckCircle2 className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <Button
                      asChild
                      variant="secondary"
                      className="w-full group/btn"
                    >
                      <Link href={`/${locale}${feature.href}`}>
                        Explore Feature
                        <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </Button>

                    {/* Decorative Line */}
                    <div className="mt-6 h-0.5 w-0 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-500" />
                  </CardHeader>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <Button size="lg" className="group" asChild>
            <Link href={`/${locale}/dashboard`}>
              <LayoutDashboard className="mr-2 w-5 h-5" />
              Access Dashboard
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

