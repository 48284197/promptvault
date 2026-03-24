import { NextRequest, NextResponse } from 'next/server'
import { extractTextFromImage } from '@/lib/ocr'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const extractedText = await extractTextFromImage(buffer)

    return NextResponse.json({
      text: extractedText,
      confidence: 0.95, // Placeholder
    })
  } catch (error) {
    console.error('POST /api/ocr error:', error)
    return NextResponse.json({ error: 'Failed to process image' }, { status: 500 })
  }
}
