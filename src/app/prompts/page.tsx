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

export default function PromptsPage() {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [aiTool, setAiTool] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    fetchPrompts()
  }, [search, aiTool, page])

  const fetchPrompts = async () => {
    try {
      setIsLoading(true)
      const params = new URLSearchParams()
      if (search) params.append('search', search)
      if (aiTool) params.append('aiTool', aiTool)
      params.append('page', page.toString())
      params.append('limit', '20')

      const response = await fetch(`/api/prompts?${params}`)
      const data = await response.json()
      setPrompts(data.data)
      setTotal(data.pagination.total)
    } catch (error) {
      console.error('Failed to fetch prompts:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const aiTools = ['Sora', 'Midjourney', 'Runway', 'Kling', 'Pika', 'Dali-3']

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight mb-2">提示词库</h1>
        <p className="text-slate-400">共 {total} 条提示词</p>
      </div>

      {/* Filters */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-8">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 block mb-2">
              搜索
            </label>
            <input
              type="text"
              placeholder="搜索提示词内容..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-red-500 transition-colors"
            />
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 block mb-2">
              AI工具
            </label>
            <select
              value={aiTool}
              onChange={(e) => {
                setAiTool(e.target.value)
                setPage(1)
              }}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-red-500 transition-colors"
            >
              <option value="">全部工具</option>
              {aiTools.map((tool) => (
                <option key={tool} value={tool}>
                  {tool}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 block mb-2">
              排序
            </label>
            <select className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-red-500 transition-colors">
              <option>最新</option>
              <option>最热</option>
              <option>点赞最多</option>
            </select>
          </div>
        </div>
      </div>

      {/* Prompts Grid */}
      {isLoading ? (
        <div className="text-center py-12 text-slate-400">加载中...</div>
      ) : prompts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-3 mb-8">
            {prompts.map((prompt, i) => (
              <div key={prompt.id} style={{ animationDelay: `${i * 30}ms` }} className="animate-fade-in">
                <PromptCard {...prompt} />
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 transition-colors"
            >
              ← 上一页
            </button>

            <div className="text-sm text-slate-400">
              第 {page} 页 / 共 {Math.ceil(total / 20)} 页
            </div>

            <button
              onClick={() => setPage(page + 1)}
              disabled={page >= Math.ceil(total / 20)}
              className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 transition-colors"
            >
              下一页 →
            </button>
          </div>
        </>
      ) : (
        <div className="text-center py-12 text-slate-400">暂无数据</div>
      )}
    </div>
  )
}
