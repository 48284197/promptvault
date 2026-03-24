'use client'

import { useState, useEffect } from 'react'
import PromptCard from '@/components/prompt-card'

interface Prompt {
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

export default function DashboardPage() {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [stats, setStats] = useState({
    totalPrompts: 0,
    totalVideos: 0,
    totalTags: 0,
    ocrAccuracy: 96,
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchPrompts()
  }, [])

  const fetchPrompts = async () => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/prompts?limit=4')
      const data = await response.json()
      setPrompts(data.data)
      setStats({
        totalPrompts: data.pagination.total,
        totalVideos: Math.floor(data.pagination.total * 0.36),
        totalTags: 34,
        ocrAccuracy: 96,
      })
    } catch (error) {
      console.error('Failed to fetch prompts:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight">
            数据概览 <span className="text-red-500">·</span>
          </h1>
          <p className="text-slate-400 mt-1">今日已采集 12 条提示词 · 抖音视频 89 个</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors">
            ⬇ 导出数据
          </button>
          <a
            href="/upload"
            className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
          >
            ⊕ 录入提示词
          </a>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-red-500"></div>
          <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
            提示词总数
          </div>
          <div className="text-3xl font-black tracking-tight mb-1">{stats.totalPrompts}</div>
          <div className="text-xs text-green-400">↑ +12 今日新增</div>
          <div className="absolute right-6 top-6 text-2xl opacity-30">✦</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-purple-500"></div>
          <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
            视频素材
          </div>
          <div className="text-3xl font-black tracking-tight mb-1">{stats.totalVideos}</div>
          <div className="text-xs text-green-400">↑ +5 今日新增</div>
          <div className="absolute right-6 top-6 text-2xl opacity-30">▶</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
          <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
            标签分类
          </div>
          <div className="text-3xl font-black tracking-tight mb-1">{stats.totalTags}</div>
          <div className="text-xs text-green-400">↑ +2 本周新增</div>
          <div className="absolute right-6 top-6 text-2xl opacity-30">◈</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-green-500"></div>
          <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
            OCR识别率
          </div>
          <div className="text-3xl font-black tracking-tight mb-1">{stats.ocrAccuracy}%</div>
          <div className="text-xs text-green-400">↑ 准确率稳定</div>
          <div className="absolute right-6 top-6 text-2xl opacity-30">⬡</div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-3 gap-8">
        {/* Left: Prompts */}
        <div className="col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">最新提示词</h2>
            <a href="/prompts" className="text-sm text-slate-400 hover:text-slate-200">
              查看全部 →
            </a>
          </div>

          {isLoading ? (
            <div className="text-center py-8 text-slate-400">加载中...</div>
          ) : prompts.length > 0 ? (
            <div className="space-y-3">
              {prompts.map((prompt, i) => (
                <div key={prompt.id} style={{ animationDelay: `${i * 50}ms` }} className="animate-fade-in">
                  <PromptCard {...prompt} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-400">暂无数据</div>
          )}
        </div>

        {/* Right: Activity */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-bold mb-4">最近动态</h3>

          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-2 h-2 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <div>
                <div className="text-sm">新增提示词 <strong>Sora 赛车场景</strong></div>
                <div className="text-xs text-slate-500 mt-1">2分钟前</div>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <div>
                <div className="text-sm">OCR识别完成，置信度 <strong>98%</strong></div>
                <div className="text-xs text-slate-500 mt-1">15分钟前</div>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-2 h-2 bg-cyan-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <div>
                <div className="text-sm">新增视频素材 <strong>@runway_magic</strong></div>
                <div className="text-xs text-slate-500 mt-1">1小时前</div>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5 flex-shrink-0 animate-pulse"></div>
              <div>
                <div className="text-sm">自动任务完成，采集 <strong>5条</strong> 新内容</div>
                <div className="text-xs text-slate-500 mt-1">2小时前</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
