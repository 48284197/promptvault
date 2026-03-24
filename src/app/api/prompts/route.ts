import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get('search') || ''
    const aiTool = searchParams.get('aiTool') || ''
    const tag = searchParams.get('tag') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')

    const skip = (page - 1) * limit

    const where: any = {}

    if (search) {
      where.text = {
        contains: search,
        mode: 'insensitive',
      }
    }

    if (aiTool) {
      where.aiTool = aiTool
    }

    if (tag) {
      where.tags = {
        has: tag,
      }
    }

    const [prompts, total] = await Promise.all([
      prisma.prompt.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.prompt.count({ where }),
    ])

    return NextResponse.json({
      data: prompts,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('GET /api/prompts error:', error)
    return NextResponse.json({ error: 'Failed to fetch prompts' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { text, aiTool, videoUrl, sourceAccount, screenshotUrl, tags, likes, views } = body

    if (!text || !aiTool) {
      return NextResponse.json(
        { error: 'Missing required fields: text, aiTool' },
        { status: 400 }
      )
    }

    const prompt = await prisma.prompt.create({
      data: {
        text,
        aiTool,
        videoUrl: videoUrl || null,
        sourceAccount: sourceAccount || null,
        screenshotUrl: screenshotUrl || null,
        tags: tags || [],
        likes: likes || 0,
        views: views || 0,
      },
    })

    return NextResponse.json(prompt, { status: 201 })
  } catch (error) {
    console.error('POST /api/prompts error:', error)
    return NextResponse.json({ error: 'Failed to create prompt' }, { status: 500 })
  }
}
