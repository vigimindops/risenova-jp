'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { 
  Cpu, 
  Database, 
  Zap, 
  Shield, 
  Sparkles, 
  Activity, 
  CheckCircle2, 
  Clock,
  FileText,
  Brain,
  Server,
  Network,
  TrendingUp
} from 'lucide-react'
import { ProcessingFlowDiagram } from '@/components/diagrams/ProcessingFlowDiagram'

interface ProcessingNode {
  id: string
  name: string
  icon: typeof Cpu
  status: 'processing' | 'success' | 'idle'
  progress: number
  color: string
}

export function ProcessingCoreSystem() {
  const [nodes, setNodes] = useState<ProcessingNode[]>([
    { id: '1', name: 'AI Engine', icon: Brain, status: 'processing', progress: 85, color: 'from-purple-500 to-indigo-500' },
    { id: '2', name: 'Document Parser', icon: FileText, status: 'processing', progress: 72, color: 'from-blue-500 to-cyan-500' },
    { id: '3', name: 'Verification', icon: Shield, status: 'success', progress: 100, color: 'from-green-500 to-emerald-500' },
    { id: '4', name: 'Database', icon: Database, status: 'processing', progress: 60, color: 'from-orange-500 to-red-500' },
    { id: '5', name: 'API Gateway', icon: Network, status: 'processing', progress: 90, color: 'from-pink-500 to-rose-500' },
    { id: '6', name: 'Analytics', icon: TrendingUp, status: 'idle', progress: 0, color: 'from-yellow-500 to-amber-500' },
  ])

  const [stats, setStats] = useState({
    applications: 10000,
    successRate: 98.5,
    timeSaved: 50,
    activeProcesses: 247,
    throughput: 342,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setNodes(prev => prev.map(node => {
        if (node.status === 'processing') {
          const newProgress = Math.min(100, node.progress + Math.random() * 5)
          return {
            ...node,
            progress: newProgress,
            status: newProgress >= 100 ? 'success' : 'processing'
          }
        } else if (node.status === 'success') {
          return { ...node, status: 'idle', progress: 0 }
        } else {
          return { ...node, status: 'processing', progress: Math.random() * 20 }
        }
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        applications: prev.applications + Math.floor(Math.random() * 3),
        activeProcesses: prev.activeProcesses + Math.floor(Math.random() * 5) - 2,
        throughput: prev.throughput + Math.floor(Math.random() * 2),
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full py-16">
      {/* System Header */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background-elevated/80 backdrop-blur-sm border border-primary/20 mb-4"
        >
          <Server className="w-4 h-4 text-primary" />
          <span className="text-sm text-text-secondary font-mono">PROCESSING_CORE_SYSTEM v2.4.1</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold mb-2"
        >
          <span className="text-gradient">Core Processing System</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-text-secondary text-lg"
        >
          Real-time AI-powered processing infrastructure
        </motion.p>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12 max-w-6xl mx-auto px-4">
        {[
          { icon: FileText, label: 'Applications', value: stats.applications.toLocaleString(), color: 'text-primary' },
          { icon: CheckCircle2, label: 'Success Rate', value: `${stats.successRate}%`, color: 'text-success' },
          { icon: Clock, label: 'Time Saved', value: `${stats.timeSaved}%`, color: 'text-secondary' },
          { icon: Activity, label: 'Active', value: stats.activeProcesses, color: 'text-warning' },
          { icon: Zap, label: 'Throughput', value: `${stats.throughput}/min`, color: 'text-primary' },
        ].map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background-elevated/50 backdrop-blur-sm border border-border rounded-xl p-4 text-center"
            >
              <Icon className={`w-5 h-5 ${stat.color} mx-auto mb-2`} />
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-text-tertiary">{stat.label}</div>
            </motion.div>
          )
        })}
      </div>

      {/* Processing Nodes Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {nodes.map((node, index) => {
          const Icon = node.icon
          return (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative bg-background-elevated/80 backdrop-blur-sm border border-border rounded-2xl p-6 overflow-hidden group"
            >
              {/* Status Indicator */}
              <div className="absolute top-4 right-4">
                <div className={`w-3 h-3 rounded-full ${
                  node.status === 'processing' ? 'bg-warning animate-pulse' :
                  node.status === 'success' ? 'bg-success' :
                  'bg-text-tertiary'
                }`} />
              </div>

              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${node.color} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-shadow`}>
                <Icon className="w-8 h-8 text-white" />
              </div>

              {/* Node Name */}
              <h3 className="text-lg font-bold text-white mb-2">{node.name}</h3>

              {/* Progress Bar */}
              <div className="w-full bg-background-surface rounded-full h-2 mb-2 overflow-hidden">
                <motion.div
                  className={`h-full bg-gradient-to-r ${node.color} rounded-full`}
                  initial={{ width: 0 }}
                  animate={{ width: `${node.progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              {/* Progress Text */}
              <div className="flex items-center justify-between text-xs">
                <span className="text-text-secondary">
                  {node.status === 'processing' ? 'Processing...' :
                   node.status === 'success' ? 'Complete' :
                   'Idle'}
                </span>
                <span className="text-text-tertiary font-mono">{Math.round(node.progress)}%</span>
              </div>

              {/* Animated Connection Lines */}
              {node.status === 'processing' && (
                <div className="absolute inset-0 pointer-events-none">
                  <motion.div
                    className="absolute top-0 left-0 w-full h-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.3, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${node.color} opacity-20 blur-xl`} />
                  </motion.div>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Advanced Processing Flow Diagram */}
      <div className="mt-12 max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2 text-center justify-center">
            <Activity className="w-5 h-5 text-primary" />
            Processing Flow
          </h3>
          <ProcessingFlowDiagram />
        </motion.div>
      </div>
    </div>
  )
}

