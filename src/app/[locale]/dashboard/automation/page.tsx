'use client'

export const dynamic = 'force-dynamic'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Zap,
  Play,
  Pause,
  Settings,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Activity,
  Bot,
} from 'lucide-react'

const automations = [
  { id: '1', name: 'Document Processing', status: 'active', runs: 1247, successRate: 98.5, lastRun: '2 minutes ago' },
  { id: '2', name: 'Form Auto-Fill', status: 'active', runs: 892, successRate: 96.2, lastRun: '5 minutes ago' },
  { id: '3', name: 'Email Notifications', status: 'paused', runs: 342, successRate: 99.1, lastRun: '1 hour ago' },
  { id: '4', name: 'Data Extraction', status: 'active', runs: 2156, successRate: 97.8, lastRun: '1 minute ago' },
]

export default function AutomationPage() {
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
                <h1 className="text-4xl font-bold text-white mb-2">Automation Center</h1>
                <p className="text-text-secondary text-lg">AI-powered workflows to streamline your processes</p>
              </div>
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                <Zap className="w-5 h-5 mr-2" />
                Create Automation
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="p-8 space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: Bot, label: 'Active Automations', value: '3', color: 'from-green-500 to-emerald-500' },
              { icon: Activity, label: 'Total Runs', value: '4,637', change: '+15%', color: 'from-blue-500 to-purple-500' },
              { icon: CheckCircle2, label: 'Success Rate', value: '97.9%', change: '+1.2%', color: 'from-purple-500 to-pink-500' },
              { icon: Clock, label: 'Time Saved', value: '342h', change: '+28%', color: 'from-orange-500 to-yellow-500' },
            ].map((stat, index) => {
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
                    <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
                    <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
                    <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
                    <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
                    <div className="absolute inset-0 gripped-lines opacity-20" />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        {stat.change && <span className="text-sm font-medium text-green-400">{stat.change}</span>}
                      </div>
                      <div className="space-y-1">
                        <p className="text-4xl font-bold text-white">{stat.value}</p>
                        <p className="text-sm text-text-secondary">{stat.label}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Automation List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {automations.map((automation, index) => (
              <motion.div
                key={automation.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.01 }}
              >
                <div className="relative gripped-feature-container p-6 h-full">
                  <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
                  <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
                  <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
                  <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
                  <div className="absolute inset-0 gripped-lines opacity-20" />
                  <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                        <Zap className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">{automation.name}</h3>
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              automation.status === 'active'
                                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                            }`}
                          >
                            {automation.status === 'active' ? (
                              <span className="flex items-center gap-1">
                                <Play className="w-3 h-3" />
                                Active
                              </span>
                            ) : (
                              <span className="flex items-center gap-1">
                                <Pause className="w-3 h-3" />
                                Paused
                              </span>
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-text-secondary hover:text-white hover:bg-background-surface">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-text-secondary mb-1">Total Runs</p>
                      <p className="text-2xl font-bold text-white">{automation.runs.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary mb-1">Success Rate</p>
                      <p className="text-2xl font-bold text-green-400">{automation.successRate}%</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-sm text-text-secondary">Last run: {automation.lastRun}</span>
                    <div className="flex gap-2">
                      {automation.status === 'active' ? (
                        <Button variant="outline" size="sm" className="bg-background-surface border-border text-white hover:bg-background-elevated">
                          <Pause className="w-4 h-4 mr-2" />
                          Pause
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" className="bg-background-surface border-border text-white hover:bg-background-elevated">
                          <Play className="w-4 h-4 mr-2" />
                          Resume
                        </Button>
                      )}
                    </div>
                  </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

