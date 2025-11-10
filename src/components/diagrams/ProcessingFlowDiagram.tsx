'use client'

import { motion } from 'framer-motion'
import { 
  FileText, 
  Brain, 
  Shield, 
  Database, 
  CheckCircle2,
  Zap,
  Globe,
  Lock,
  Activity,
  Cloud,
  Server,
  QrCode,
  Link2,
  Hash,
  Network,
  Cpu
} from 'lucide-react'

interface FlowNode {
  id: string
  label: string
  icon: typeof FileText
  type: 'main' | 'tool' | 'condition'
  position: { x: number; y: number }
  color: string
  action?: string
  subtitle?: string
}

interface Connection {
  from: string
  to: string
  type: 'solid' | 'dashed'
  condition?: 'true' | 'false'
}

export function ProcessingFlowDiagram() {
  const mainNodes: FlowNode[] = [
    {
      id: 'input',
      label: 'Document Upload',
      icon: FileText,
      type: 'main',
      position: { x: 100, y: 320 },
      color: 'from-blue-500 to-cyan-500',
      subtitle: 'Form Submission',
    },
    {
      id: 'ai-process',
      label: 'AI Processing Engine',
      icon: Brain,
      type: 'main',
      position: { x: 420, y: 320 },
      color: 'from-purple-500 to-indigo-500',
      subtitle: 'Intelligent Agent',
    },
    {
      id: 'verify',
      label: 'Verification System',
      icon: Shield,
      type: 'main',
      position: { x: 740, y: 320 },
      color: 'from-green-500 to-emerald-500',
      subtitle: 'Security Check',
    },
    {
      id: 'store',
      label: 'Data Storage',
      icon: Database,
      type: 'main',
      position: { x: 1060, y: 320 },
      color: 'from-orange-500 to-red-500',
      subtitle: 'Persistent Layer',
    },
    {
      id: 'output',
      label: 'Result Delivery',
      icon: CheckCircle2,
      type: 'main',
      position: { x: 1380, y: 320 },
      color: 'from-pink-500 to-rose-500',
      subtitle: 'Final Output',
    },
  ]

  const toolNodes: FlowNode[] = [
    {
      id: 'chat-model',
      label: 'Chat Model',
      icon: Brain,
      type: 'tool',
      position: { x: 420, y: 120 },
      color: 'from-purple-400 to-indigo-400',
      action: 'process: query',
    },
    {
      id: 'memory',
      label: 'Chat Memory',
      icon: Database,
      type: 'tool',
      position: { x: 600, y: 320 },
      color: 'from-gray-400 to-gray-500',
      action: 'store: context',
    },
    {
      id: 'qr-system',
      label: 'QR Code System',
      icon: QrCode,
      type: 'tool',
      position: { x: 740, y: 120 },
      color: 'from-green-400 to-emerald-400',
      action: 'generate: qr',
    },
    {
      id: 'blockchain',
      label: 'Blockchain Hash',
      icon: Hash,
      type: 'tool',
      position: { x: 740, y: 520 },
      color: 'from-yellow-400 to-amber-400',
      action: 'create: hash',
    },
    {
      id: 'live-server',
      label: 'Live Server',
      icon: Server,
      type: 'tool',
      position: { x: 1060, y: 120 },
      color: 'from-orange-400 to-red-400',
      action: 'serve: data',
    },
    {
      id: 'blockchain-storage',
      label: 'Blockchain Storage',
      icon: Link2,
      type: 'tool',
      position: { x: 1060, y: 520 },
      color: 'from-blue-400 to-purple-400',
      action: 'store: chain',
    },
    {
      id: 'api-gateway',
      label: 'API Gateway',
      icon: Network,
      type: 'tool',
      position: { x: 420, y: 520 },
      color: 'from-cyan-400 to-blue-400',
      action: 'route: request',
    },
    {
      id: 'compute-engine',
      label: 'Compute Engine',
      icon: Cpu,
      type: 'tool',
      position: { x: 1380, y: 120 },
      color: 'from-pink-400 to-rose-400',
      action: 'execute: task',
    },
  ]

  const connections: Connection[] = [
    // Main flow (solid lines)
    { from: 'input', to: 'ai-process', type: 'solid' },
    { from: 'ai-process', to: 'verify', type: 'solid' },
    { from: 'verify', to: 'store', type: 'solid' },
    { from: 'store', to: 'output', type: 'solid' },
    // Tool connections (dashed lines)
    { from: 'ai-process', to: 'chat-model', type: 'dashed' },
    { from: 'ai-process', to: 'memory', type: 'dashed' },
    { from: 'ai-process', to: 'api-gateway', type: 'dashed' },
    { from: 'verify', to: 'qr-system', type: 'dashed' },
    { from: 'verify', to: 'blockchain', type: 'dashed' },
    { from: 'store', to: 'live-server', type: 'dashed' },
    { from: 'store', to: 'blockchain-storage', type: 'dashed' },
    { from: 'output', to: 'compute-engine', type: 'dashed' },
  ]

  const drawConnection = (conn: Connection) => {
    const fromNode = [...mainNodes, ...toolNodes].find(n => n.id === conn.from)
    const toNode = [...mainNodes, ...toolNodes].find(n => n.id === conn.to)
    
    if (!fromNode || !toNode) return null

    // Calculate connection points
    let fromX, fromY, toX, toY
    
    if (fromNode.type === 'main') {
      fromX = fromNode.position.x + 280 // Right edge
      fromY = fromNode.position.y + 50 // Center Y
    } else {
      fromX = fromNode.position.x + 50 // Center X
      fromY = fromNode.position.y + 50 // Center Y
    }
    
    if (toNode.type === 'main') {
      toX = toNode.position.x // Left edge
      toY = toNode.position.y + 50 // Center Y
    } else {
      toX = toNode.position.x + 50 // Center X
      toY = toNode.position.y + 50 // Center Y
    }

    // For horizontal connections, use straight line
    // For vertical/diagonal, use curved line
    const isHorizontal = Math.abs(fromY - toY) < 20
    const isVertical = Math.abs(fromX - toX) < 20

    let path: string
    if (isHorizontal) {
      path = `M ${fromX} ${fromY} L ${toX} ${toY}`
    } else if (isVertical) {
      path = `M ${fromX} ${fromY} L ${toX} ${toY}`
    } else {
      const midX = (fromX + toX) / 2
      const midY = (fromY + toY) / 2
      path = `M ${fromX} ${fromY} Q ${midX} ${fromY} ${midX} ${midY} T ${toX} ${toY}`
    }

    return (
      <motion.path
        key={`${conn.from}-${conn.to}`}
        d={path}
        fill="none"
        stroke={conn.type === 'solid' ? 'rgba(139, 92, 246, 0.7)' : 'rgba(139, 92, 246, 0.25)'}
        strokeWidth={conn.type === 'solid' ? 2.5 : 1.5}
        strokeDasharray={conn.type === 'dashed' ? '6,4' : '0'}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: conn.type === 'solid' ? 0.7 : 0.25 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        markerEnd={conn.type === 'solid' ? 'url(#arrowhead)' : undefined}
      />
    )
  }

  return (
    <div className="w-full py-12">
      <div className="bg-background-elevated/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(20, 20, 30, 0.95) 100%)',
      }}>
        {/* Background Grid Pattern - Subtle */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }} />

        {/* SVG Container */}
        <div className="relative" style={{ minHeight: '700px' }}>
          <svg
            width="100%"
            height="700"
            viewBox="0 0 1800 700"
            className="overflow-visible"
            style={{ filter: 'drop-shadow(0 0 20px rgba(139, 92, 246, 0.1))' }}
          >
            {/* Gradient Definitions */}
            <defs>
              <linearGradient id="gradientSolid" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="gradientDashed" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              {/* Arrow Marker */}
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon
                  points="0 0, 10 3, 0 6"
                  fill="rgba(139, 92, 246, 0.7)"
                />
              </marker>
              {/* Node Gradients - Main Flow */}
              <linearGradient id="nodeGradient0" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.25)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.15)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
              </linearGradient>
              <linearGradient id="nodeGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.25)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.15)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
              </linearGradient>
              <linearGradient id="nodeGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.25)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.15)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
              </linearGradient>
              <linearGradient id="nodeGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.25)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.15)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
              </linearGradient>
              <linearGradient id="nodeGradient4" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.25)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.15)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
              </linearGradient>
              {/* Tool Gradients */}
              <linearGradient id="toolGradient0" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.2)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.15)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
              </linearGradient>
              <linearGradient id="toolGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.2)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.15)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
              </linearGradient>
              <linearGradient id="toolGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.2)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.15)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
              </linearGradient>
              <linearGradient id="toolGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.2)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.15)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
              </linearGradient>
              <linearGradient id="toolGradient4" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.2)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.15)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
              </linearGradient>
              <linearGradient id="toolGradient5" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.2)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.15)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
              </linearGradient>
              <linearGradient id="toolGradient6" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.2)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.15)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
              </linearGradient>
            </defs>

            {/* Background System Engines - Subtle */}
            <g opacity="0.12">
              {/* Input Engine Background */}
              <rect x="100" y="320" width="280" height="120" rx="8" fill="rgba(59, 130, 246, 0.08)" stroke="rgba(59, 130, 246, 0.15)" strokeWidth="1" strokeDasharray="4,4" />
              <text x="240" y="380" textAnchor="middle" fill="rgba(59, 130, 246, 0.3)" fontSize="16" fontFamily="monospace" fontWeight="600">INPUT ENGINE</text>
              
              {/* AI Engine Background */}
              <rect x="420" y="320" width="280" height="120" rx="8" fill="rgba(139, 92, 246, 0.08)" stroke="rgba(139, 92, 246, 0.15)" strokeWidth="1" strokeDasharray="4,4" />
              <text x="560" y="380" textAnchor="middle" fill="rgba(139, 92, 246, 0.3)" fontSize="16" fontFamily="monospace" fontWeight="600">AI PROCESSING ENGINE</text>
              
              {/* Verification Engine Background */}
              <rect x="740" y="320" width="280" height="120" rx="8" fill="rgba(34, 197, 94, 0.08)" stroke="rgba(34, 197, 94, 0.15)" strokeWidth="1" strokeDasharray="4,4" />
              <text x="880" y="380" textAnchor="middle" fill="rgba(34, 197, 94, 0.3)" fontSize="16" fontFamily="monospace" fontWeight="600">VERIFICATION ENGINE</text>
              
              {/* Storage Engine Background */}
              <rect x="1060" y="320" width="280" height="120" rx="8" fill="rgba(249, 115, 22, 0.08)" stroke="rgba(249, 115, 22, 0.15)" strokeWidth="1" strokeDasharray="4,4" />
              <text x="1200" y="380" textAnchor="middle" fill="rgba(249, 115, 22, 0.3)" fontSize="16" fontFamily="monospace" fontWeight="600">STORAGE ENGINE</text>
              
              {/* Output Engine Background */}
              <rect x="1380" y="320" width="280" height="120" rx="8" fill="rgba(236, 72, 153, 0.08)" stroke="rgba(236, 72, 153, 0.15)" strokeWidth="1" strokeDasharray="4,4" />
              <text x="1520" y="380" textAnchor="middle" fill="rgba(236, 72, 153, 0.3)" fontSize="16" fontFamily="monospace" fontWeight="600">OUTPUT ENGINE</text>
            </g>

            {/* Draw Connections */}
            {connections.map(conn => drawConnection(conn))}

            {/* Main Flow Nodes */}
            {mainNodes.map((node, index) => {
              const Icon = node.icon
              return (
                <g key={node.id}>
                  <motion.rect
                    x={node.position.x}
                    y={node.position.y}
                    width="280"
                    height="120"
                    rx="12"
                    fill="rgba(20, 20, 30, 0.95)"
                    stroke="rgba(139, 92, 246, 0.6)"
                    strokeWidth="2"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    style={{ 
                      filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.4))',
                      backdropFilter: 'blur(10px)',
                    }}
                  />
                  <foreignObject
                    x={node.position.x}
                    y={node.position.y}
                    width="280"
                    height="120"
                  >
                    <div className="flex flex-col items-center justify-center h-full gap-2 px-3">
                      <motion.div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-br ${node.color} flex items-center justify-center shadow-lg`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </motion.div>
                      <span className="text-base font-bold text-white text-center leading-tight">{node.label}</span>
                      {node.subtitle && (
                        <span className="text-sm text-text-tertiary text-center leading-tight font-medium">{node.subtitle}</span>
                      )}
                    </div>
                  </foreignObject>
                </g>
              )
            })}

            {/* Tool Nodes (Circular) */}
            {toolNodes.map((node, index) => {
              const Icon = node.icon
              return (
                <g key={node.id}>
                  <motion.circle
                    cx={node.position.x + 50}
                    cy={node.position.y + 50}
                    r="60"
                    fill="rgba(20, 20, 30, 0.95)"
                    stroke="rgba(139, 92, 246, 0.5)"
                    strokeWidth="2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: (mainNodes.length * 0.15) + (index * 0.08) }}
                    style={{ 
                      filter: 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.4))',
                      backdropFilter: 'blur(10px)',
                    }}
                  />
                  <foreignObject
                    x={node.position.x}
                    y={node.position.y}
                    width="100"
                    height="100"
                  >
                    <div className="flex flex-col items-center justify-center h-full gap-1.5 px-2">
                      <motion.div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${node.color} flex items-center justify-center shadow-md`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.4, delay: (mainNodes.length * 0.15) + (index * 0.08) + 0.2 }}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <span className="text-xs font-semibold text-white text-center leading-tight">{node.label}</span>
                      {node.action && (
                        <span className="text-[10px] text-text-tertiary text-center leading-tight font-mono">{node.action}</span>
                      )}
                    </div>
                  </foreignObject>
                </g>
              )
            })}

            {/* Animated Flow Indicators - Subtle */}
            {mainNodes.slice(0, -1).map((node, index) => {
              const nextNode = mainNodes[index + 1]
              const fromX = node.position.x + 280
              const fromY = node.position.y + 60
              const toX = nextNode.position.x
              const toY = nextNode.position.y + 60
              
              return (
                <g key={`flow-${index}`}>
                  <motion.circle
                    r="3"
                    fill="#8b5cf6"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: [0, 0.8, 0.8, 0],
                      cx: [fromX, (fromX + toX) / 2, toX, toX],
                      cy: [fromY, fromY, toY, toY],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.8,
                      ease: 'easeInOut',
                    }}
                    style={{ filter: 'drop-shadow(0 0 4px rgba(139, 92, 246, 0.6))' }}
                  />
                </g>
              )
            })}
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-8 flex items-center justify-center gap-8 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500" />
            <span className="text-xs text-text-secondary">Main Flow</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-gradient-to-r from-purple-500/40 to-blue-500/40 border-dashed border-t-2" />
            <span className="text-xs text-text-secondary">Tool Connection</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500" />
            <span className="text-xs text-text-secondary">AI Tools</span>
          </div>
        </div>
      </div>
    </div>
  )
}

