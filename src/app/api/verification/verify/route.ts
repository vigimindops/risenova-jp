import { NextRequest, NextResponse } from 'next/server'
import { verificationService } from '@/lib/api/services/verification'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const result = await verificationService.verifyDocument(body)
    return NextResponse.json(result, { status: 200 })
  } catch (error: any) {
    console.error('Verification error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to verify document' },
      { status: 500 }
    )
  }
}

