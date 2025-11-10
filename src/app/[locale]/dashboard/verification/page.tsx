'use client'

export const dynamic = 'force-dynamic'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Shield,
  CheckCircle2,
  XCircle,
  Clock,
  QrCode,
  FileCheck,
  AlertTriangle,
  TrendingUp,
  Scan,
  Download,
} from 'lucide-react'

const verifications = [
  { id: '1', document: 'Passport Copy', status: 'verified', confidence: 98, verifiedAt: '2024-01-15 10:30', method: 'AI Analysis' },
  { id: '2', document: 'Visa Application', status: 'pending', confidence: null, verifiedAt: null, method: 'Manual Review' },
  { id: '3', document: 'Educational Certificate', status: 'verified', confidence: 95, verifiedAt: '2024-01-14 14:20', method: 'QR Code' },
  { id: '4', document: 'Employment Letter', status: 'rejected', confidence: 45, verifiedAt: '2024-01-13 09:15', method: 'AI Analysis' },
  { id: '5', document: 'Bank Statement', status: 'verified', confidence: 99, verifiedAt: '2024-01-12 16:45', method: 'AI Analysis' },
]

export default function VerificationPage() {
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
                <h1 className="text-4xl font-bold text-white mb-2">Document Verification</h1>
                <p className="text-text-secondary text-lg">AI-powered verification with QR code integration</p>
              </div>
              <div className="flex gap-4">
                <Button variant="outline" className="bg-background-surface border-border text-white hover:bg-background-elevated">
                  <QrCode className="w-5 h-5 mr-2" />
                  Generate QR Code
                </Button>
                <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                  <Scan className="w-5 h-5 mr-2" />
                  Scan Document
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
              { icon: Shield, label: 'Total Verified', value: '3', change: '+12%', color: 'from-green-500 to-emerald-500' },
              { icon: CheckCircle2, label: 'Success Rate', value: '98.5%', change: '+2.1%', color: 'from-blue-500 to-purple-500' },
              { icon: Clock, label: 'Pending', value: '1', change: '-1', color: 'from-orange-500 to-yellow-500' },
              { icon: XCircle, label: 'Rejected', value: '1', change: '0%', color: 'from-red-500 to-pink-500' },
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
                        <span className="text-sm font-medium text-green-400">{stat.change}</span>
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

          {/* Verification List */}
          <div className="relative gripped-feature-container p-8">
            {/* Corner Decorations */}
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t border-l border-primary/30 rounded-tl-sm" />
            <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t border-r border-primary/30 rounded-tr-sm" />
            <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b border-l border-primary/30 rounded-bl-sm" />
            <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b border-r border-primary/30 rounded-br-sm" />
            {/* Grip Lines */}
            <div className="absolute inset-0 gripped-lines opacity-20" />
            
            <div className="relative z-10">
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-white mb-2">Verification History</h2>
                <p className="text-text-secondary">Track all document verification activities</p>
              </div>
              <div className="space-y-4">
                {verifications.map((verification, index) => (
                  <motion.div
                    key={verification.id}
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
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            verification.status === 'verified'
                              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                              : verification.status === 'pending'
                              ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                              : 'bg-red-500/20 text-red-400 border border-red-500/30'
                          }`}
                        >
                          {verification.status === 'verified' ? (
                            <CheckCircle2 className="w-6 h-6" />
                          ) : verification.status === 'pending' ? (
                            <Clock className="w-6 h-6" />
                          ) : (
                            <XCircle className="w-6 h-6" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-white mb-1">{verification.document}</h3>
                          <div className="flex items-center gap-4 text-sm text-text-secondary">
                            <span>Method: {verification.method}</span>
                            {verification.confidence && (
                              <span>Confidence: {verification.confidence}%</span>
                            )}
                            {verification.verifiedAt && <span>Verified: {verification.verifiedAt}</span>}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {verification.status === 'verified' && verification.confidence && (
                          <div className="px-4 py-2 rounded-lg bg-green-500/20 border border-green-500/30">
                            <span className="text-green-400 font-semibold">{verification.confidence}%</span>
                          </div>
                        )}
                        <Button variant="ghost" size="sm" className="text-text-secondary hover:text-white hover:bg-background-surface">
                          <Download className="w-4 h-4" />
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
