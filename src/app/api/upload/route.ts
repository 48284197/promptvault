import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // For now, we'll store the file path locally
    // In production, you'd upload to Vercel Blob or similar
    const filename = `${Date.now()}-${file.name}`
    const url = `/uploads/${filename}`

    return NextResponse.json({
      url,
      filename,
    })
  } catch (error) {
    console.error('POST /api/upload error:', error)
    return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 })
  }
}
