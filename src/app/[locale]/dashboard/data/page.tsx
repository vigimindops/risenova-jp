'use client'

export const dynamic = 'force-dynamic'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Database,
  Download,
  Upload,
  Trash2,
  Search,
  Filter,
  FileText,
  Archive,
  RefreshCw,
} from 'lucide-react'

const dataItems = [
  { id: '1', name: 'Client Database', type: 'Database', records: 1247, size: '45.2 MB', lastUpdated: '2024-01-17' },
  { id: '2', name: 'Document Archive', type: 'Archive', records: 3421, size: '128.5 MB', lastUpdated: '2024-01-16' },
  { id: '3', name: 'Application Records', type: 'Records', records: 892, size: '32.1 MB', lastUpdated: '2024-01-17' },
  { id: '4', name: 'Verification Logs', type: 'Logs', records: 2156, size: '18.7 MB', lastUpdated: '2024-01-17' },
]

export default function DataPage() {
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
                <h1 className="text-4xl font-bold text-white mb-2">Data Management</h1>
                <p className="text-text-secondary text-lg">Manage, export, and archive your data</p>
              </div>
              <div className="flex gap-4">
                <Button variant="outline" className="bg-background-surface border-border text-white hover:bg-background-elevated">
                  <Upload className="w-5 h-5 mr-2" />
                  Import Data
                </Button>
                <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                  <Download className="w-5 h-5 mr-2" />
                  Export Data
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="p-8 space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: Database, label: 'Total Records', value: '7,716', color: 'from-blue-500 to-purple-500' },
              { icon: Archive, label: 'Archived', value: '1,234', color: 'from-purple-500 to-pink-500' },
              { icon: FileText, label: 'Total Size', value: '224.5 MB', color: 'from-green-500 to-emerald-500' },
              { icon: RefreshCw, label: 'Last Backup', value: '2h ago', color: 'from-orange-500 to-yellow-500' },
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

          {/* Data Tables */}
          <div className="relative gripped-feature-container p-8 overflow-hidden">
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
            <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
            <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
            <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
            <div className="absolute inset-0 gripped-lines opacity-20" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">Data Collections</h2>
                  <p className="text-text-secondary">Manage your data collections and archives</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="text-text-secondary hover:text-white hover:bg-background-surface">
                    <Search className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-text-secondary hover:text-white hover:bg-background-surface">
                    <Filter className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="space-y-4">
                {dataItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative gripped-feature-container p-6"
                  >
                    <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-primary/30 rounded-tl-sm" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-primary/30 rounded-tr-sm" />
                    <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-primary/30 rounded-bl-sm" />
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-primary/30 rounded-br-sm" />
                    <div className="flex items-center justify-between relative z-10">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                          <Database className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-white mb-1">{item.name}</h3>
                          <div className="flex items-center gap-4 text-sm text-text-secondary">
                            <span>Type: {item.type}</span>
                            <span>Records: {item.records.toLocaleString()}</span>
                            <span>Size: {item.size}</span>
                            <span>Updated: {item.lastUpdated}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="text-text-secondary hover:text-white hover:bg-background-surface">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-text-secondary hover:text-white hover:bg-background-surface">
                          <Archive className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-text-secondary hover:text-white hover:bg-background-surface">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

