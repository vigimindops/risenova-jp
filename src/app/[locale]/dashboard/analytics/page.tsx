'use client'

export const dynamic = 'force-dynamic'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  FileText,
  Clock,
  Target,
  Award,
} from 'lucide-react'

const analytics = [
  { label: 'Applications Processed', value: '1,247', change: '+12.5%', trend: 'up', color: 'text-green-400' },
  { label: 'Processing Time', value: '2.4h', change: '-15%', trend: 'down', color: 'text-blue-400' },
  { label: 'Success Rate', value: '98.5%', change: '+2.1%', trend: 'up', color: 'text-purple-400' },
  { label: 'User Satisfaction', value: '4.9/5', change: '+0.3', trend: 'up', color: 'text-yellow-400' },
]

export default function AnalyticsPage() {
  const t = useTranslations('dashboard')

  return (
    <div className="min-h-screen relative overflow-hidden bg-background">
      {/* Gripped Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="absolute inset-0 features-grid-pattern opacity-20" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background-elevated/80 backdrop-blur-2xl border-b border-border">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Analytics Dashboard</h1>
                <p className="text-text-secondary text-lg">Comprehensive insights and performance metrics</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="p-8 space-y-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {analytics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="relative gripped-feature-container p-6">
                  <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
                  <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
                  <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
                  <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
                  <div className="absolute inset-0 gripped-lines opacity-20" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
                        <BarChart3 className="w-7 h-7 text-white" />
                      </div>
                      <div className={`flex items-center gap-1 ${metric.color}`}>
                        {metric.trend === 'up' ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        <span className="text-sm font-medium">{metric.change}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-4xl font-bold text-white">{metric.value}</p>
                      <p className="text-sm text-text-secondary">{metric.label}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="relative gripped-feature-container p-8">
              <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
              <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
              <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
              <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
              <div className="absolute inset-0 gripped-lines opacity-20" />
              <div className="relative z-10">
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-white mb-2">Performance Overview</h2>
                  <p className="text-text-secondary">System performance metrics over time</p>
                </div>
                <div className="h-64 flex items-center justify-center bg-background-surface rounded-xl border border-border">
                  <div className="text-center">
                    <BarChart3 className="w-16 h-16 text-text-tertiary mx-auto mb-4" />
                    <p className="text-text-tertiary">Chart visualization will be implemented here</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative gripped-feature-container p-8">
              <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
              <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
              <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
              <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
              <div className="absolute inset-0 gripped-lines opacity-20" />
              <div className="relative z-10">
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-white mb-2">Usage Statistics</h2>
                  <p className="text-text-secondary">User activity and engagement metrics</p>
                </div>
                <div className="h-64 flex items-center justify-center bg-background-surface rounded-xl border border-border">
                  <div className="text-center">
                    <Users className="w-16 h-16 text-text-tertiary mx-auto mb-4" />
                    <p className="text-text-tertiary">Chart visualization will be implemented here</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Stats */}
          <div className="relative gripped-feature-container p-8">
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
            <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
            <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
            <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
            <div className="absolute inset-0 gripped-lines opacity-20" />
            <div className="relative z-10">
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-white mb-2">Detailed Analytics</h2>
                <p className="text-text-secondary">Breakdown of key performance indicators</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { icon: Target, label: 'Goal Completion', value: '87%', description: 'On track for monthly targets' },
                  { icon: Award, label: 'Quality Score', value: '4.9/5', description: 'Excellent user satisfaction' },
                  { icon: Clock, label: 'Avg Response Time', value: '2.4h', description: 'Faster than industry average' },
                ].map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative gripped-feature-container p-6"
                    >
                      <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-primary/30 rounded-tl-sm" />
                      <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-primary/30 rounded-tr-sm" />
                      <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-primary/30 rounded-bl-sm" />
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-primary/30 rounded-br-sm" />
                      <Icon className="w-8 h-8 text-primary mb-4 relative z-10" />
                      <p className="text-3xl font-bold text-white mb-2 relative z-10">{stat.value}</p>
                      <p className="text-lg font-semibold text-white mb-1 relative z-10">{stat.label}</p>
                      <p className="text-sm text-text-secondary relative z-10">{stat.description}</p>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

