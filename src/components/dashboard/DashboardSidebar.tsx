'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import {
  LayoutDashboard,
  FileText,
  Shield,
  BarChart3,
  Settings,
  Users,
  Bell,
  HelpCircle,
  LogOut,
  Menu,
  X,
  Zap,
  Globe,
  Lock,
  TrendingUp,
  Activity,
  Database,
  Cloud,
} from 'lucide-react'
import { cn } from '@/lib/utils/cn'

const menuItems = [
  { icon: LayoutDashboard, label: 'overview', href: '/dashboard', badge: null },
  { icon: FileText, label: 'visaProcessing', href: '/dashboard/visa-processing', badge: null },
  { icon: FileText, label: 'documents', href: '/dashboard/documents', badge: '12' },
  { icon: Shield, label: 'verification', href: '/dashboard/verification', badge: '3' },
  { icon: Zap, label: 'automation', href: '/dashboard/automation', badge: null },
  { icon: BarChart3, label: 'analytics', href: '/dashboard/analytics', badge: null },
  { icon: Activity, label: 'activity', href: '/dashboard/activity', badge: '5' },
  { icon: Database, label: 'data', href: '/dashboard/data', badge: null },
  { icon: Cloud, label: 'integrations', href: '/dashboard/integrations', badge: null },
]

const bottomMenuItems = [
  { icon: Settings, label: 'settings', href: '/dashboard/settings' },
  { icon: HelpCircle, label: 'help', href: '/dashboard/help' },
  { icon: LogOut, label: 'logout', href: '/logout' },
]

export function DashboardSidebar() {
  const [isOpen, setIsOpen] = useState(true)
  const pathname = usePathname()
  const locale = useLocale()
  const t = useTranslations('dashboard')

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-background-elevated border border-border shadow-lg"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: isOpen ? '280px' : '80px',
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
              className={cn(
                'fixed left-0 top-0 h-screen bg-background-elevated backdrop-blur-2xl border-r border-border z-40 flex flex-col shadow-2xl',
                'lg:relative lg:translate-x-0',
                !isOpen && 'lg:translate-x-0'
              )}
      >
        {/* Logo/Brand Section */}
              <div className="h-20 flex items-center justify-between px-6 border-b border-border">
          <motion.div
            animate={{ opacity: isOpen ? 1 : 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            {isOpen && (
              <div>
                <h2 className="text-lg font-bold text-white">Risenova</h2>
                <p className="text-xs text-text-tertiary">Enterprise Dashboard</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 overflow-y-auto py-6 px-4">
          <div className="space-y-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon
              const isActive = pathname?.includes(item.href) || (item.href === '/dashboard' && pathname === `/${locale}/dashboard`)
              
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={`/${locale}${item.href}`}
                           className={cn(
                             'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative',
                             isActive
                               ? 'bg-primary/10 text-white border-l-4 border-primary shadow-lg'
                               : 'text-text-secondary hover:bg-background-surface hover:text-white'
                           )}
                  >
                           <Icon className={cn(
                             'w-5 h-5 flex-shrink-0',
                             isActive ? 'text-white' : 'text-text-secondary group-hover:text-white'
                           )} />
                    {isOpen && (
                      <>
                        <span className="flex-1 text-sm font-medium">{t(item.label)}</span>
                               {item.badge && (
                                 <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-primary/20 text-primary border border-primary/30">
                                   {item.badge}
                                 </span>
                               )}
                      </>
                    )}
                    {isActive && isOpen && (
                             <motion.div
                               layoutId="activeIndicator"
                               className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-secondary rounded-r-full"
                               transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                             />
                    )}
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </nav>

        {/* Bottom Menu */}
              <div className="border-t border-border py-4 px-4 space-y-2">
          {bottomMenuItems.map((item) => {
            const Icon = item.icon
            return (
                     <Link
                       key={item.href}
                       href={`/${locale}${item.href}`}
                       className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:bg-background-surface hover:text-white transition-all duration-200 group"
                     >
                       <Icon className="w-5 h-5 flex-shrink-0 text-text-secondary group-hover:text-white" />
                {isOpen && (
                  <span className="text-sm font-medium">{t(item.label)}</span>
                )}
              </Link>
            )
          })}
        </div>

        {/* User Profile Section */}
        {isOpen && (
                 <motion.div
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   className="border-t border-border p-4"
                 >
                   <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-background-surface backdrop-blur-sm border border-border">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center shadow-lg">
                <Users className="w-5 h-5 text-white" />
              </div>
                     <div className="flex-1 min-w-0">
                       <p className="text-sm font-semibold text-white truncate">Enterprise User</p>
                       <p className="text-xs text-text-tertiary truncate">admin@risenova.jp</p>
                     </div>
            </div>
          </motion.div>
        )}
      </motion.aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-background/80 backdrop-blur-sm z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}

