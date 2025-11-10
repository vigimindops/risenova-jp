import { NextRequest, NextResponse } from 'next/server'
import { authService } from '@/lib/api/services/auth'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const user = await authService.getCurrentUser()
    return NextResponse.json(user, { status: 200 })
  } catch (error: any) {
    console.error('Get user error:', error)
    return NextResponse.json(
      { error: error.message || 'Unauthorized' },
      { status: 401 }
    )
  }
}

