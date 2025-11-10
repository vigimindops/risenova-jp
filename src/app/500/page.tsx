'use client'

import { Button } from '@/components/ui/button'
import { Server, Home } from 'lucide-react'

export default function ServerError() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <div className="w-20 h-20 rounded-full bg-error/10 flex items-center justify-center mx-auto mb-4">
            <Server className="w-10 h-10 text-error" />
          </div>
          <h1 className="text-5xl font-bold mb-2">500</h1>
          <h2 className="text-2xl font-semibold mb-4">Server Error</h2>
          <p className="text-text-secondary mb-8">
            We're experiencing technical difficulties. Our team has been notified and is working on
            a fix. Please try again later.
          </p>
        </div>
        <Button onClick={() => (window.location.href = '/')} variant="default" size="lg">
          <Home className="w-4 h-4 mr-2" />
          Go Home
        </Button>
      </div>
    </div>
  )
}

