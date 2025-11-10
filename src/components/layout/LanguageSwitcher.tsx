'use client'

import { useLocale } from 'next-intl'
import { usePathname, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Globe } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils/cn'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { locales } from '@/i18n/config'

const languageNames: Record<string, string> = {
  en: 'English',
  ja: '日本語',
  bn: 'বাংলা',
}

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const switchLocale = (newLocale: string) => {
    // Remove current locale from pathname
    const pathWithoutLocale = pathname.replace(`/${locale}`, '') || '/'
    // Navigate to new locale
    router.push(`/${newLocale}${pathWithoutLocale}`)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button 
            variant="ghost" 
            size="sm" 
            className="gap-2 rounded-xl hover:bg-background-elevated hover:text-white border border-transparent hover:border-border transition-all"
          >
            <Globe className="w-4 h-4" />
            <span className="font-medium">{languageNames[locale] || locale}</span>
          </Button>
        </motion.div>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end" 
        className="bg-background-elevated/98 backdrop-blur-2xl border-border/50 shadow-2xl rounded-xl p-2 min-w-[140px]"
      >
        {locales.map((loc) => (
          <DropdownMenuItem
            key={loc}
            onClick={() => switchLocale(loc)}
            className={cn(
              'rounded-lg px-3 py-2.5 cursor-pointer transition-all',
              locale === loc 
                ? 'bg-primary/10 text-primary border border-primary/30 font-medium' 
                : 'text-text-secondary hover:text-white hover:bg-background-surface'
            )}
          >
            {languageNames[loc]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

