'use client'

export const dynamic = 'force-dynamic'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import {
  Activity,
  CheckCircle2,
  AlertCircle,
  Clock,
  FileText,
  Users,
  Zap,
  Shield,
} from 'lucide-react'

const activities = [
  { id: '1', type: 'success', icon: CheckCircle2, title: 'Document Verified', description: 'Visa Application #V-2024-001', time: '2 minutes ago', user: 'System' },
  { id: '2', type: 'info', icon: Activity, title: 'Processing Started', description: 'Document Automation #DA-2024-045', time: '15 minutes ago', user: 'AI Bot' },
  { id: '3', type: 'warning', icon: AlertCircle, title: 'Review Required', description: 'Application #APP-2024-089', time: '1 hour ago', user: 'Admin' },
  { id: '4', type: 'success', icon: CheckCircle2, title: 'Batch Completed', description: '50 documents processed', time: '2 hours ago', user: 'System' },
  { id: '5', type: 'info', icon: FileText, title: 'Document Uploaded', description: 'Passport copy uploaded', time: '3 hours ago', user: 'John Doe' },
  { id: '6', type: 'success', icon: Shield, title: 'Verification Passed', description: 'Educational certificate verified', time: '4 hours ago', user: 'AI Bot' },
  { id: '7', type: 'info', icon: Zap, title: 'Automation Triggered', description: 'Form auto-fill completed', time: '5 hours ago', user: 'System' },
  { id: '8', type: 'warning', icon: AlertCircle, title: 'Action Required', description: 'Missing document detected', time: '6 hours ago', user: 'System' },
]

export default function ActivityPage() {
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
                <h1 className="text-4xl font-bold text-white mb-2">Activity Log</h1>
                <p className="text-text-secondary text-lg">Real-time updates and system activities</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="p-8 space-y-8">
          {/* Activity Feed */}
          <div className="relative gripped-feature-container p-8 overflow-hidden">
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
            <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
            <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
            <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
            <div className="absolute inset-0 gripped-lines opacity-20" />
            
            <div className="relative z-10">
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-white mb-2">Recent Activity</h2>
                <p className="text-text-secondary">Latest updates and notifications</p>
              </div>
              <div className="space-y-4">
                {activities.map((activity, index) => {
                  const Icon = activity.icon
                  return (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ x: 5 }}
                      className="relative gripped-feature-container p-4"
                    >
                      <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-primary/30 rounded-tl-sm" />
                      <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-primary/30 rounded-tr-sm" />
                      <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-primary/30 rounded-bl-sm" />
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-primary/30 rounded-br-sm" />
                      <div className="flex items-start gap-4 relative z-10">
                        <div
                          className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 border ${
                            activity.type === 'success'
                              ? 'bg-green-500/20 text-green-400 border-green-500/30'
                              : activity.type === 'warning'
                              ? 'bg-orange-500/20 text-orange-400 border-orange-500/30'
                              : 'bg-primary/20 text-primary border-primary/30'
                          }`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <p className="font-semibold text-white text-lg">{activity.title}</p>
                            <span className="text-xs text-text-tertiary">{activity.time}</span>
                          </div>
                          <p className="text-sm text-text-secondary mb-2">{activity.description}</p>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-text-tertiary" />
                            <span className="text-xs text-text-tertiary">{activity.user}</span>
                          </div>
                        </div>
                      </div>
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

