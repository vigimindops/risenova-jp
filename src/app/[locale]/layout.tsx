import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { locales } from '@/i18n/config'
import { Toaster } from '@/components/ui/toaster'
import { ConditionalLayout } from '@/components/layout/ConditionalLayout'
import { Providers } from './providers'
import { AIChatbot } from '@/components/chatbot/AIChatbot'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  // Await params in Next.js 14+
  const { locale } = await params
  
  // Ensure that the incoming `locale` is valid
  if (!locales.includes(locale as any)) {
    notFound()
  }

  // Enable static rendering
  setRequestLocale(locale)

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages()

  return (
        <NextIntlClientProvider messages={messages}>
          <Providers>
        <ConditionalLayout>{children}</ConditionalLayout>
            <AIChatbot />
            <Toaster />
          </Providers>
        </NextIntlClientProvider>
  )
}

