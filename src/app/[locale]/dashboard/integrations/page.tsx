'use client'

export const dynamic = 'force-dynamic'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Cloud,
  CheckCircle2,
  XCircle,
  Settings,
  Link as LinkIcon,
  Zap,
  Database,
  Globe,
} from 'lucide-react'

const integrations = [
  { id: '1', name: 'DeepSeek AI', status: 'connected', type: 'AI Service', icon: Zap, description: 'AI-powered document processing' },
  { id: '2', name: 'Qdrant Vector DB', status: 'connected', type: 'Database', icon: Database, description: 'Vector database for embeddings' },
  { id: '3', name: 'DeepL Translation', status: 'connected', type: 'Translation', icon: Globe, description: 'Multi-language translation service' },
  { id: '4', name: 'Email Service', status: 'disconnected', type: 'Communication', icon: Cloud, description: 'Email notifications and alerts' },
]

export default function IntegrationsPage() {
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
                <h1 className="text-4xl font-bold text-white mb-2">Integrations</h1>
                <p className="text-text-secondary text-lg">Connect and manage third-party services</p>
              </div>
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                <LinkIcon className="w-5 h-5 mr-2" />
                Add Integration
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="p-8 space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: LinkIcon, label: 'Total Integrations', value: '4', color: 'from-blue-500 to-purple-500' },
              { icon: CheckCircle2, label: 'Connected', value: '3', color: 'from-green-500 to-emerald-500' },
              { icon: XCircle, label: 'Disconnected', value: '1', color: 'from-red-500 to-pink-500' },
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

          {/* Integrations List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {integrations.map((integration, index) => {
              const Icon = integration.icon
              return (
                <motion.div
                  key={integration.id}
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
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                            <Icon className="w-7 h-7 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-white mb-1">{integration.name}</h3>
                            <p className="text-sm text-text-secondary">{integration.type}</p>
                          </div>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            integration.status === 'connected'
                              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                              : 'bg-red-500/20 text-red-400 border border-red-500/30'
                          }`}
                        >
                          {integration.status === 'connected' ? (
                            <span className="flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              Connected
                            </span>
                          ) : (
                            <span className="flex items-center gap-1">
                              <XCircle className="w-3 h-3" />
                              Disconnected
                            </span>
                          )}
                        </span>
                      </div>
                      <p className="text-sm text-text-secondary mb-4">{integration.description}</p>
                      <div className="flex items-center gap-2 pt-4 border-t border-border">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 bg-background-surface border-border text-white hover:bg-background-elevated"
                        >
                          <Settings className="w-4 h-4 mr-2" />
                          Configure
                        </Button>
                        {integration.status === 'connected' ? (
                          <Button
                            variant="outline"
                            size="sm"
                            className="bg-background-surface border-border text-white hover:bg-background-elevated"
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Disconnect
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            className="bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                          >
                            <LinkIcon className="w-4 h-4 mr-2" />
                            Connect
                          </Button>
                        )}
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
  )
}

