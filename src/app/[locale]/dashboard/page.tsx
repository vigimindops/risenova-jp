'use client'

// Force dynamic rendering
export const dynamic = 'force-dynamic'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import {
  TrendingUp,
  FileText,
  Shield,
  Users,
  Clock,
  CheckCircle2,
  AlertCircle,
  Activity,
  BarChart3,
  Zap,
  ArrowUpRight,
  Target,
  Award,
} from 'lucide-react'

const stats = [
  { icon: FileText, label: 'Total Documents', value: '1,247', change: '+12.5%', trend: 'up', color: 'from-blue-500 to-purple-500' },
  { icon: Shield, label: 'Verified', value: '1,189', change: '+8.2%', trend: 'up', color: 'from-green-500 to-emerald-500' },
  { icon: Users, label: 'Active Users', value: '342', change: '+5.1%', trend: 'up', color: 'from-purple-500 to-pink-500' },
  { icon: Clock, label: 'Avg Processing', value: '2.4h', change: '-15%', trend: 'down', color: 'from-orange-500 to-red-500' },
]

const recentActivities = [
  { type: 'success', icon: CheckCircle2, title: 'Document Verified', description: 'Visa Application #V-2024-001', time: '2 minutes ago' },
  { type: 'info', icon: Activity, title: 'Processing Started', description: 'Document Automation #DA-2024-045', time: '15 minutes ago' },
  { type: 'warning', icon: AlertCircle, title: 'Review Required', description: 'Application #APP-2024-089', time: '1 hour ago' },
  { type: 'success', icon: CheckCircle2, title: 'Batch Completed', description: '50 documents processed', time: '2 hours ago' },
]

// Circular Gauge Component
function CircularGauge({ value, max = 100 }: { value: number; max?: number }) {
  const percentage = (value / max) * 100
  const circumference = 2 * Math.PI * 45
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className="relative w-32 h-32">
      <svg className="transform -rotate-90 w-32 h-32">
        <circle
          cx="64"
          cy="64"
          r="45"
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          className="text-border"
        />
        <circle
          cx="64"
          cy="64"
          r="45"
          stroke="url(#gradient)"
          strokeWidth="8"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--secondary))" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-3xl font-bold text-white">{value}%</div>
        </div>
      </div>
    </div>
  )
}

// Progress Bar Component
function ProgressBar({ before, after, label }: { before: number; after: number; label: string }) {
  const progress = (after / 100) * 100
  const beforeProgress = (before / 100) * 100

  return (
    <div className="space-y-2">
      <p className="text-sm text-text-secondary">{label}</p>
      <div className="w-full bg-background-surface rounded-full h-2.5 relative overflow-hidden border border-border/50">
        <motion.div
          className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary to-secondary rounded-full"
          initial={{ width: `${beforeProgress}%` }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </div>
      <div className="flex justify-between text-xs text-text-tertiary">
        <span>Before: {before}%</span>
        <span>After: {after}%</span>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const t = useTranslations('dashboard')

  return (
    <div className="min-h-screen relative overflow-hidden bg-background">
      {/* Gripped Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="absolute inset-0 features-grid-pattern opacity-20" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Premium Header with Gripped Style */}
        <header className="sticky top-0 z-30 bg-background-elevated/80 backdrop-blur-2xl border-b border-border">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Track & Boost Your Application Performance</h1>
                <p className="text-text-secondary text-lg">See exactly how your applications perform. Take precise actions to boost efficiency.</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative gripped-feature-container px-5 py-2.5">
                  <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-primary/30 rounded-tl-sm" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-primary/30 rounded-tr-sm" />
                  <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-primary/30 rounded-bl-sm" />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-primary/30 rounded-br-sm" />
                  <span className="text-sm text-text-secondary">Last updated: </span>
                  <span className="text-sm font-semibold text-white">Just now</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="p-8 space-y-8">
          {/* Premium Stats Grid with Gripped Design */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="relative gripped-feature-container p-6">
                    {/* Corner Decorations */}
                    <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
                    <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
                    <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
                    <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
                    {/* Grip Lines */}
                    <div className="absolute inset-0 gripped-lines opacity-20" />
                    
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        {stat.trend === 'up' ? (
                          <div className="flex items-center gap-1 text-green-400 bg-green-500/20 px-2.5 py-1 rounded-lg border border-green-500/30">
                            <ArrowUpRight className="w-4 h-4" />
                            <span className="text-xs font-semibold">{stat.change}</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-orange-400 bg-orange-500/20 px-2.5 py-1 rounded-lg border border-orange-500/30">
                            <TrendingUp className="w-4 h-4 rotate-180" />
                            <span className="text-xs font-semibold">{stat.change}</span>
                          </div>
                        )}
                      </div>
                      <div className="space-y-1">
                        <p className="text-3xl font-bold text-white">{stat.value}</p>
                        <p className="text-sm text-text-secondary font-medium">{stat.label}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Premium Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Progress Visualization */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-1"
            >
              <div className="relative gripped-feature-container p-6 h-full">
                {/* Corner Decorations */}
                <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
                <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
                <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
                <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
                {/* Grip Lines */}
                <div className="absolute inset-0 gripped-lines opacity-20" />
                
                <div className="relative z-10">
                  <h3 className="text-lg font-bold text-white mb-6">Application Progress</h3>
                  <ProgressBar before={32} after={65} label="Success Rate" />
                </div>
              </div>
            </motion.div>

            {/* Right: Main Dashboard Card with Gauge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="lg:col-span-2 relative"
            >
              <div className="relative gripped-feature-container p-8 overflow-hidden">
                {/* Corner Decorations */}
                <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
                <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
                <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
                <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
                {/* Grip Lines */}
                <div className="absolute inset-0 gripped-lines opacity-20" />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">Application Visibility</h3>
                      <p className="text-text-secondary">Overall performance metrics</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Circular Gauge */}
                    <div className="flex flex-col items-center">
                      <CircularGauge value={65} />
                      <div className="mt-6 text-center">
                        <div className="text-4xl font-bold text-white mb-1">65%</div>
                        <div className="flex items-center justify-center gap-2 text-green-400">
                          <span className="text-lg font-semibold">+33%</span>
                          <TrendingUp className="w-5 h-5" />
                        </div>
                      </div>
                    </div>

                    {/* Key Metrics */}
                    <div className="space-y-4">
                      <div className="relative gripped-feature-container p-4">
                        <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-primary/30 rounded-tl-sm" />
                        <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-primary/30 rounded-tr-sm" />
                        <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-primary/30 rounded-bl-sm" />
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-primary/30 rounded-br-sm" />
                        <div className="flex items-center justify-between relative z-10">
                          <span className="text-sm font-medium text-text-secondary">Overall Success Rate</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xl font-bold text-white">65%</span>
                            <span className="text-sm font-semibold text-green-400">+33%</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="relative gripped-feature-container p-4">
                        <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-primary/30 rounded-tl-sm" />
                        <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-primary/30 rounded-tr-sm" />
                        <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-primary/30 rounded-bl-sm" />
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-primary/30 rounded-br-sm" />
                        <div className="flex items-center justify-between relative z-10">
                          <span className="text-sm font-medium text-text-secondary">Market Position</span>
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-bold text-white">#2</span>
                            <span className="text-xs font-semibold text-green-400 bg-green-500/20 px-2 py-1 rounded border border-green-500/30">↑2 Spots</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="relative gripped-feature-container p-4">
                        <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-primary/30 rounded-tl-sm" />
                        <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-primary/30 rounded-tr-sm" />
                        <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-primary/30 rounded-bl-sm" />
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-primary/30 rounded-br-sm" />
                        <div className="flex items-center justify-between relative z-10">
                          <span className="text-sm font-medium text-text-secondary">New Applications</span>
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-bold text-white">127</span>
                            <span className="text-xs font-semibold text-green-400 bg-green-500/20 px-2 py-1 rounded border border-green-500/30">+45</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="relative gripped-feature-container p-8">
              {/* Corner Decorations */}
              <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
              <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
              <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
              <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
              {/* Grip Lines */}
              <div className="absolute inset-0 gripped-lines opacity-20" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white">Recent Activity</h3>
                    <p className="text-text-secondary mt-1">Latest updates and notifications</p>
                  </div>
                  <Activity className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-3">
                  {recentActivities.map((activity, index) => {
                    const Icon = activity.icon
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 + index * 0.1 }}
                        className="relative gripped-feature-container p-4"
                      >
                        <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-primary/30 rounded-tl-sm" />
                        <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-primary/30 rounded-tr-sm" />
                        <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-primary/30 rounded-bl-sm" />
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-primary/30 rounded-br-sm" />
                        <div className="flex items-start gap-4 relative z-10">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            activity.type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                            activity.type === 'warning' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                            'bg-primary/20 text-primary border border-primary/30'
                          }`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-white">{activity.title}</p>
                            <p className="text-sm text-text-secondary mt-1">{activity.description}</p>
                            <p className="text-xs text-text-tertiary mt-2">{activity.time}</p>
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
