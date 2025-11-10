import { NextRequest, NextResponse } from 'next/server'
import { authService } from '@/lib/api/services/auth'
import { loginSchema } from '@/lib/schemas/auth'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate request
    const validationResult = loginSchema.safeParse(body)
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Invalid credentials', details: validationResult.error.errors },
        { status: 400 }
      )
    }

    const result = await authService.login(validationResult.data)
    return NextResponse.json(result, { status: 200 })
  } catch (error: any) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: error.message || 'Login failed' },
      { status: 401 }
    )
  }
}

