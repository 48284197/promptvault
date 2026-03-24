import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const prompt = await prisma.prompt.findUnique({
      where: { id },
    })

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt not found' }, { status: 404 })
    }

    return NextResponse.json(prompt)
  } catch (error) {
    console.error('GET /api/prompts/[id] error:', error)
    return NextResponse.json({ error: 'Failed to fetch prompt' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const body = await request.json()
    const { text, aiTool, videoUrl, sourceAccount, tags, likes, views } = body

    const prompt = await prisma.prompt.update({
      where: { id },
      data: {
        ...(text && { text }),
        ...(aiTool && { aiTool }),
        ...(videoUrl !== undefined && { videoUrl }),
        ...(sourceAccount !== undefined && { sourceAccount }),
        ...(tags && { tags }),
        ...(likes !== undefined && { likes }),
        ...(views !== undefined && { views }),
      },
    })

    return NextResponse.json(prompt)
  } catch (error) {
    console.error('PUT /api/prompts/[id] error:', error)
    return NextResponse.json({ error: 'Failed to update prompt' }, { status: 500 })
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    await prisma.prompt.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('DELETE /api/prompts/[id] error:', error)
    return NextResponse.json({ error: 'Failed to delete prompt' }, { status: 500 })
  }
}
