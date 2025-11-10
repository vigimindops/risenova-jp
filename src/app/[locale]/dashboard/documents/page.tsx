'use client'

export const dynamic = 'force-dynamic'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  FileText,
  Upload,
  Download,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileCheck,
  FileX,
  Eye,
  Trash2,
  MoreVertical,
} from 'lucide-react'

const documents = [
  { id: '1', name: 'Passport Copy', type: 'Passport', status: 'verified', uploadedAt: '2024-01-15', size: '2.4 MB' },
  { id: '2', name: 'Visa Application Form', type: 'Form', status: 'pending', uploadedAt: '2024-01-16', size: '1.2 MB' },
  { id: '3', name: 'Educational Certificate', type: 'Certificate', status: 'verified', uploadedAt: '2024-01-14', size: '3.1 MB' },
  { id: '4', name: 'Employment Letter', type: 'Letter', status: 'rejected', uploadedAt: '2024-01-13', size: '1.8 MB' },
  { id: '5', name: 'Bank Statement', type: 'Financial', status: 'pending', uploadedAt: '2024-01-17', size: '4.2 MB' },
  { id: '6', name: 'Medical Certificate', type: 'Certificate', status: 'verified', uploadedAt: '2024-01-12', size: '2.1 MB' },
]

export default function DocumentsPage() {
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
                <h1 className="text-4xl font-bold text-white mb-2">Document Management</h1>
                <p className="text-text-secondary text-lg">Upload, manage, and track all your immigration documents</p>
              </div>
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                <Upload className="w-5 h-5 mr-2" />
                Upload Document
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="p-8 space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: FileText, label: 'Total Documents', value: '12', color: 'from-blue-500 to-purple-500' },
              { icon: CheckCircle2, label: 'Verified', value: '8', color: 'from-green-500 to-emerald-500' },
              { icon: Clock, label: 'Pending', value: '3', color: 'from-orange-500 to-yellow-500' },
              { icon: AlertCircle, label: 'Rejected', value: '1', color: 'from-red-500 to-pink-500' },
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

          {/* Search and Filter */}
          <div className="relative gripped-feature-container p-6">
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
            <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
            <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
            <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
            <div className="absolute inset-0 gripped-lines opacity-20" />
            
            <div className="flex flex-col md:flex-row gap-4 relative z-10">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-tertiary" />
                <input
                  type="text"
                  placeholder="Search documents..."
                  className="w-full pl-10 pr-4 py-3 bg-background-surface border border-border rounded-xl text-white placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <Button variant="outline" className="bg-background-surface border-border text-white hover:bg-background-elevated">
                <Filter className="w-5 h-5 mr-2" />
                Filter
              </Button>
            </div>
          </div>

          {/* Documents Table */}
          <div className="relative gripped-feature-container p-8 overflow-hidden">
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
            <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
            <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
            <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
            <div className="absolute inset-0 gripped-lines opacity-20" />
            
            <div className="relative z-10">
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-white mb-2">All Documents</h2>
                <p className="text-text-secondary">Manage and track your document status</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-4 px-4 text-sm font-semibold text-text-secondary">Document Name</th>
                      <th className="text-left py-4 px-4 text-sm font-semibold text-text-secondary">Type</th>
                      <th className="text-left py-4 px-4 text-sm font-semibold text-text-secondary">Status</th>
                      <th className="text-left py-4 px-4 text-sm font-semibold text-text-secondary">Uploaded</th>
                      <th className="text-left py-4 px-4 text-sm font-semibold text-text-secondary">Size</th>
                      <th className="text-right py-4 px-4 text-sm font-semibold text-text-secondary">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {documents.map((doc, index) => (
                      <motion.tr
                        key={doc.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-border/50 hover:bg-background-surface/50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5 text-primary" />
                            <span className="text-white font-medium">{doc.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-text-secondary">{doc.type}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              doc.status === 'verified'
                                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                : doc.status === 'pending'
                                ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                                : 'bg-red-500/20 text-red-400 border border-red-500/30'
                            }`}
                          >
                            {doc.status === 'verified' ? (
                              <span className="flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" />
                                Verified
                              </span>
                            ) : doc.status === 'pending' ? (
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                Pending
                              </span>
                            ) : (
                              <span className="flex items-center gap-1">
                                <FileX className="w-3 h-3" />
                                Rejected
                              </span>
                            )}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-text-secondary">{doc.uploadedAt}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-text-secondary">{doc.size}</span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="sm" className="text-text-secondary hover:text-white hover:bg-background-surface">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-text-secondary hover:text-white hover:bg-background-surface">
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-text-secondary hover:text-white hover:bg-background-surface">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
