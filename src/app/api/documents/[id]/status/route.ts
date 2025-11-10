import { NextRequest, NextResponse } from 'next/server'
import { documentsService } from '@/lib/api/services/documents'

export const dynamic = 'force-dynamic'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const status = await documentsService.getDocumentStatus(params.id)
    return NextResponse.json(status, { status: 200 })
  } catch (error: any) {
    console.error('Document status error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to get document status' },
      { status: 500 }
    )
  }
}

