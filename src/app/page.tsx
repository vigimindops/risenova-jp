import { redirect } from 'next/navigation'
import { defaultLocale } from '@/i18n/config'

// This page should redirect to the default locale
// The middleware handles the redirect, but we need this for static generation
export const dynamic = 'force-dynamic'

export default function RootPage() {
  redirect(`/${defaultLocale}`)
}

