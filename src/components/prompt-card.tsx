'use client'

import { useState } from 'react'

interface PromptCardProps {
  id: string
  text: string
  aiTool: string
  videoUrl?: string
  sourceAccount?: string
  likes: number
  views: number
  tags: string[]
  createdAt: string
}

export default function PromptCard({
  id,
  text,
  aiTool,
  videoUrl,
  sourceAccount,
  likes,
  views,
  tags,
  createdAt,
}: PromptCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const timeAgo = (date: string) => {
    const now = new Date()
    const then = new Date(date)
    const diff = Math.floor((now.getTime() - then.getTime()) / 1000)

    if (diff < 60) return '刚刚'
    if (diff < 3600) return `${Math.floor(diff / 60)}分钟前`
    if (diff < 86400) return `${Math.floor(diff / 3600)}小时前`
    return `${Math.floor(diff / 86400)}天前`
  }

  const getTagColor = (tag: string) => {
    const colors: Record<string, string> = {
      视频: 'bg-red-500/20 text-red-300',
      图像: 'bg-cyan-500/20 text-cyan-300',
      '3D': 'bg-green-500/20 text-green-300',
      动画: 'bg-purple-500/20 text-purple-300',
    }
    return colors[tag] || 'bg-slate-700/50 text-slate-300'
  }

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`bg-slate-900 border border-slate-800 rounded-xl p-5 cursor-pointer transition-all ${
        isHovered ? 'border-red-500 translate-x-1' : ''
      }`}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-bold px-2 py-1 bg-purple-500/20 text-purple-300 rounded">
          {aiTool}
        </span>
        {tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className={`text-xs font-bold px-2 py-1 rounded ${getTagColor(tag)}`}
          >
            {tag}
          </span>
        ))}
        <span className="text-xs text-slate-500 ml-auto">{timeAgo(createdAt)}</span>
      </div>

      {/* Text */}
      <p className="text-sm text-slate-300 line-clamp-2 mb-3 leading-relaxed">{text}</p>

      {/* Footer */}
      <div className="flex items-center gap-3 text-xs">
        {sourceAccount && (
          <div className="flex items-center gap-1.5 text-slate-400">
            <span className="inline-block w-3 h-3 bg-gradient-to-br from-red-500 to-cyan-500 rounded">
              T
            </span>
            {sourceAccount}
          </div>
        )}

        {videoUrl && (
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            ▶ 查看视频
          </a>
        )}

        <div className="flex gap-3 ml-auto text-slate-500">
          <span>♥ {(likes / 1000).toFixed(1)}k</span>
          <span>▷ {(views / 1000).toFixed(1)}k</span>
        </div>
      </div>
    </div>
  )
}
