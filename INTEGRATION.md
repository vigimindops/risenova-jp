# API Integration Guide

## Overview

This document describes how to integrate the Next.js frontend with the backend APIs from Projects 1-3.

## API Client Setup

The API client is configured in `src/lib/api/client.ts` with:
- Automatic JWT token injection
- Token refresh on 401 errors
- Request/response interceptors
- Error handling

## Environment Variables

Set these in `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Available Hooks

### Authentication
```typescript
import { useAuth } from '@/lib/hooks'

const { user, login, register, logout, isLoggingIn } = useAuth()
```

### Documents (Project 1)
```typescript
import { useDocuments, useUploadDocument, useProcessDocument } from '@/lib/hooks'

const { data: documents, isLoading } = useDocuments()
const uploadMutation = useUploadDocument()
const processMutation = useProcessDocument()
```

### Scraping (Project 2)
```typescript
import { useScrapingJobs, useExecuteScraping } from '@/lib/hooks'

const { data: jobs } = useScrapingJobs()
const executeMutation = useExecuteScraping()
```

### Verification (Project 3)
```typescript
import { useVerifyDocument, useGenerateQRCode } from '@/lib/hooks'

const verifyMutation = useVerifyDocument()
const qrMutation = useGenerateQRCode()
```

## API Endpoints

### Project 1: Visa Automation
- `POST /api/v1/documents/upload` - Upload document
- `POST /api/v1/documents/{id}/process` - Process document
- `GET /api/v1/documents/{id}/status` - Get status
- `GET /api/v1/documents/{id}/download` - Download document

### Project 2: Data Scraping
- `POST /api/v1/scraping/execute` - Start scraping job
- `GET /api/v1/scraping/{id}/status` - Get job status
- `GET /api/v1/scraping/{id}/results` - Get results

### Project 3: AI Verification
- `POST /api/v1/verification/verify` - Verify document
- `POST /api/v1/verification/predict` - AI prediction
- `POST /api/v1/verification/qr/generate` - Generate QR
- `POST /api/v1/verification/qr/scan` - Scan QR

## Usage Example

```typescript
'use client'

import { useDocuments, useUploadDocument } from '@/lib/hooks'
import { Button } from '@/components/ui/button'

export function DocumentUpload() {
  const { data: documents } = useDocuments()
  const uploadMutation = useUploadDocument()

  const handleUpload = async (file: File) => {
    uploadMutation.mutate(file)
  }

  return (
    <div>
      {/* Upload UI */}
    </div>
  )
}
```

## Next.js API Routes

Next.js API routes are available for server-side proxying:
- `/api/contact` - Contact form submission
- `/api/documents/upload` - Document upload proxy
- `/api/auth/login` - Authentication proxy

These routes forward requests to the backend APIs while handling CORS and authentication.

