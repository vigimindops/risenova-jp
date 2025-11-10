import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'edge'
export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const { message, provider = 'gemini', history = [] } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    let response: string

    if (provider === 'gemini') {
      // Gemini API
      const geminiApiKey = process.env.GEMINI_API_KEY
      if (!geminiApiKey) {
        return NextResponse.json(
          { error: 'Gemini API key not configured' },
          { status: 500 }
        )
      }

      // Build conversation history for Gemini
      const conversationHistory = history.map((h: { role: string; content: string }) => ({
        role: h.role === 'user' ? 'user' : 'model',
        parts: [{ text: h.content }],
      }))

      const geminiResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${geminiApiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [{ 
                  text: `You are a helpful AI assistant for Risenova Japan HR, specializing in Japan immigration and visa processing. Help users with their questions about visa applications, document requirements, and immigration processes. Be professional, friendly, and accurate.\n\n${conversationHistory.map((h: any) => `${h.role === 'user' ? 'User' : 'Assistant'}: ${h.parts[0].text}`).join('\n\n')}\n\nUser: ${message}\nAssistant:` 
                }],
              },
            ],
          }),
        }
      )

      if (!geminiResponse.ok) {
        throw new Error('Gemini API error')
      }

      const geminiData = await geminiResponse.json()
      response = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not generate a response.'
    } else {
      // DeepSeek API
      const deepseekApiKey = process.env.DEEPSEEK_API_KEY
      if (!deepseekApiKey) {
        return NextResponse.json(
          { error: 'DeepSeek API key not configured' },
          { status: 500 }
        )
      }

      const deepseekResponse = await fetch(
        'https://api.deepseek.com/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${deepseekApiKey}`,
          },
          body: JSON.stringify({
            model: 'deepseek-chat',
            messages: [
              {
                role: 'system',
                content: 'You are a helpful AI assistant for Risenova Japan HR, specializing in Japan immigration and visa processing. Help users with their questions about visa applications, document requirements, and immigration processes. Be professional, friendly, and accurate.',
              },
              ...history.map((h: { role: string; content: string }) => ({
                role: h.role === 'user' ? 'user' : 'assistant',
                content: h.content,
              })),
              {
                role: 'user',
                content: message,
              },
            ],
            temperature: 0.7,
            max_tokens: 1000,
          }),
        }
      )

      if (!deepseekResponse.ok) {
        throw new Error('DeepSeek API error')
      }

      const deepseekData = await deepseekResponse.json()
      response = deepseekData.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.'
    }

    return NextResponse.json({ response })
  } catch (error: any) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to process chat request' },
      { status: 500 }
    )
  }
}

