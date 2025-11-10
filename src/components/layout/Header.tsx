'use client'

import { useState, useEffect } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Menu, X, Home, Briefcase, Info, Mail, LayoutDashboard, Zap, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { LanguageSwitcher } from './LanguageSwitcher'

export function Header() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navigation = [
    { name: t('home'), href: `/${locale}`, icon: Home },
    { name: t('services'), href: `/${locale}/services`, icon: Briefcase },
    { name: t('about'), href: `/${locale}/about`, icon: Info },
    { name: t('contact'), href: `/${locale}/contact`, icon: Mail },
    { name: t('dashboard'), href: `/${locale}/dashboard`, icon: LayoutDashboard },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-background-elevated/95 backdrop-blur-2xl border-b border-border/50 shadow-2xl shadow-primary/5'
          : 'bg-transparent'
      )}
    >
      {/* Premium Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
      
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-24">
          {/* Premium Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
          >
            <Link href={`/${locale}`} className="flex items-center gap-3 group">
              <motion.div
                className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-primary via-purple-600 to-secondary flex items-center justify-center shadow-lg group-hover:shadow-primary/50 transition-all duration-300"
                whileHover={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <Zap className="w-6 h-6 text-white relative z-10" />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                  Risenova
                </span>
                <span className="text-xs text-text-tertiary font-medium">JP</span>
              </div>
            </Link>
          </motion.div>

          {/* Premium Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {navigation.map((item, index) => {
              const Icon = item.icon
              const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
              
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      'relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 group',
                      isActive
                        ? 'text-white bg-primary/10 border border-primary/30'
                        : 'text-text-secondary hover:text-white hover:bg-background-elevated'
                    )}
                  >
                    {/* Active Indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 border border-primary/30"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                    
                    {/* Icon */}
                    <Icon className={cn(
                      'w-4 h-4 relative z-10 transition-colors',
                      isActive ? 'text-primary' : 'text-text-secondary group-hover:text-primary'
                    )} />
                    
                    {/* Text */}
                    <span className="relative z-10">{item.name}</span>
                    
                    {/* Hover Glow */}
                    {!isActive && (
                      <motion.div
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity"
                        initial={false}
                      />
                    )}
                  </Link>
                </motion.div>
              )
            })}
            
            {/* Language Switcher */}
            <div className="ml-2">
              <LanguageSwitcher />
            </div>
            
            {/* Premium CTA Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="ml-2"
            >
              <Button 
                size="sm" 
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-lg shadow-primary/30 border-0"
                asChild
              >
                <Link href={`/${locale}/contact`}>
                  <Sparkles className="w-4 h-4 mr-2" />
                  {t('contact')}
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button - Premium */}
          <motion.button
            className="lg:hidden relative w-10 h-10 rounded-xl bg-background-elevated/80 backdrop-blur-sm border border-border flex items-center justify-center text-text-primary hover:text-white hover:bg-background-elevated transition-all"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Premium Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-border/50 bg-background-elevated/98 backdrop-blur-2xl overflow-hidden"
            >
              <div className="py-4 space-y-1">
                {navigation.map((item, index) => {
                  const Icon = item.icon
                  const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
                  
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          'flex items-center gap-3 px-4 py-3 mx-2 rounded-xl text-text-secondary hover:text-white transition-all group',
                          isActive && 'bg-primary/10 text-white border border-primary/30'
                        )}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <Icon className={cn(
                          'w-5 h-5',
                          isActive ? 'text-primary' : 'text-text-secondary group-hover:text-primary'
                        )} />
                        <span className="font-medium">{item.name}</span>
                        {isActive && (
                          <motion.div
                            className="ml-auto w-2 h-2 rounded-full bg-primary"
                            layoutId="mobileActiveIndicator"
                          />
                        )}
                      </Link>
                    </motion.div>
                  )
                })}
                <div className="px-4 pt-4 space-y-2">
                  <LanguageSwitcher />
                  <Button 
                    size="sm" 
                    className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-lg shadow-primary/30"
                    asChild
                  >
                    <Link href={`/${locale}/dashboard`}>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Get Started
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}

