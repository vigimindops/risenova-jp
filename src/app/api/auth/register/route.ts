import { NextRequest, NextResponse } from 'next/server'
import { authService } from '@/lib/api/services/auth'
import { registerSchema } from '@/lib/schemas/auth'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate request
    const validationResult = registerSchema.safeParse(body)
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Invalid data', details: validationResult.error.errors },
        { status: 400 }
      )
    }

    const { confirmPassword, ...registerData } = validationResult.data
    const result = await authService.register(registerData)
    return NextResponse.json(result, { status: 201 })
  } catch (error: any) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: error.message || 'Registration failed' },
      { status: 400 }
    )
  }
}

