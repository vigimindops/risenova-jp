'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { AlertTriangle, RefreshCw } from 'lucide-react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log critical error
    console.error('Global application error:', error)
  }, [error])

  return (
    <html>
      <body>
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
          <div className="max-w-md w-full text-center">
            <div className="mb-8">
              <div className="w-20 h-20 rounded-full bg-error/10 flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-10 h-10 text-error" />
              </div>
              <h1 className="text-4xl font-bold mb-2">Critical Error</h1>
              <p className="text-text-secondary mb-4">
                A critical error occurred. The application may not function correctly. Please refresh
                the page or contact support.
              </p>
              {error.digest && (
                <p className="text-xs text-text-tertiary mb-4">Error ID: {error.digest}</p>
              )}
            </div>
            <Button onClick={reset} variant="default" size="lg">
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </div>
        </div>
      </body>
    </html>
  )
}

