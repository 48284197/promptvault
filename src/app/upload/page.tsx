'use client'

import { useState } from 'react'
import UploadZone from '@/components/upload-zone'

export default function UploadPage() {
  const [ocrText, setOcrText] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [formData, setFormData] = useState({
    text: '',
    aiTool: 'Sora',
    videoUrl: '',
    sourceAccount: '',
    tags: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  const handleImageSelected = async (file: File) => {
    setIsProcessing(true)
    setMessage('')

    try {
      const formDataObj = new FormData()
      formDataObj.append('file', file)

      const response = await fetch('/api/ocr', {
        method: 'POST',
        body: formDataObj,
      })

      const data = await response.json()

      if (response.ok) {
        setOcrText(data.text)
        setFormData((prev) => ({
          ...prev,
          text: data.text,
        }))
        setMessage('✓ OCR识别成功')
      } else {
        setMessage('✗ OCR识别失败，请手动输入')
      }
    } catch (error) {
      console.error('OCR error:', error)
      setMessage('✗ 处理失败，请重试')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.text || !formData.aiTool) {
      setMessage('✗ 请填写提示词和AI工具')
      return
    }

    setIsSubmitting(true)
    setMessage('')

    try {
      const response = await fetch('/api/prompts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: formData.text,
          aiTool: formData.aiTool,
          videoUrl: formData.videoUrl || null,
          sourceAccount: formData.sourceAccount || null,
          tags: formData.tags ? formData.tags.split(',').map((t) => t.trim()) : [],
        }),
      })

      if (response.ok) {
        setMessage('✓ 提示词已保存到库')
        setFormData({
          text: '',
          aiTool: 'Sora',
          videoUrl: '',
          sourceAccount: '',
          tags: '',
        })
        setOcrText('')
        setTimeout(() => setMessage(''), 3000)
      } else {
        setMessage('✗ 保存失败，请重试')
      }
    } catch (error) {
      console.error('Submit error:', error)
      setMessage('✗ 提交失败')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight mb-2">录入提示词</h1>
        <p className="text-slate-400">截图 → OCR识别 → 保存到库</p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-3 gap-8">
        {/* Left: Upload & Form */}
        <div className="col-span-2 space-y-6">
          {/* Upload Zone */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8">
            <UploadZone onImageSelected={handleImageSelected} isLoading={isProcessing} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-xl p-8 space-y-6">
            {/* Prompt Text */}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 block mb-2">
                提示词内容 *
              </label>
              <textarea
                value={formData.text}
                onChange={(e) => setFormData((prev) => ({ ...prev, text: e.target.value }))}
                placeholder="输入或粘贴提示词..."
                rows={6}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-500 transition-colors resize-none"
              />
              <div className="text-xs text-slate-500 mt-2">{formData.text.length} 字符</div>
            </div>

            {/* AI Tool */}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 block mb-2">
                AI工具 *
              </label>
              <select
                value={formData.aiTool}
                onChange={(e) => setFormData((prev) => ({ ...prev, aiTool: e.target.value }))}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-red-500 transition-colors"
              >
                <option>Sora</option>
                <option>Midjourney</option>
                <option>Runway</option>
                <option>Kling (可灵)</option>
                <option>Pika</option>
                <option>DALL-E 3</option>
                <option>其他</option>
              </select>
            </div>

            {/* Video URL */}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 block mb-2">
                抖音视频链接
              </label>
              <input
                type="url"
                value={formData.videoUrl}
                onChange={(e) => setFormData((prev) => ({ ...prev, videoUrl: e.target.value }))}
                placeholder="https://v.douyin.com/xxxxx"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-red-500 transition-colors"
              />
            </div>

            {/* Source Account */}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 block mb-2">
                来源账号
              </label>
              <input
                type="text"
                value={formData.sourceAccount}
                onChange={(e) => setFormData((prev) => ({ ...prev, sourceAccount: e.target.value }))}
                placeholder="@账号名"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-red-500 transition-colors"
              />
            </div>

            {/* Tags */}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 block mb-2">
                标签 (逗号分隔)
              </label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => setFormData((prev) => ({ ...prev, tags: e.target.value }))}
                placeholder="视频生成, 写实风格, 自然..."
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-red-500 transition-colors"
              />
            </div>

            {/* Message */}
            {message && (
              <div
                className={`text-sm px-4 py-3 rounded-lg ${
                  message.startsWith('✓')
                    ? 'bg-green-500/10 text-green-400'
                    : 'bg-red-500/10 text-red-400'
                }`}
              >
                {message}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-6 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? '保存中...' : '✦ 保存到提示词库'}
            </button>
          </form>
        </div>

        {/* Right: Preview */}
        <div className="space-y-6">
          {/* OCR Preview */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">
              OCR 识别结果
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 min-h-32 text-xs text-slate-300 font-mono leading-relaxed overflow-y-auto max-h-48">
              {ocrText || '上传截图后显示识别结果...'}
            </div>
          </div>

          {/* Tips */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="text-sm font-semibold mb-3">💡 使用提示</div>
            <ul className="text-xs text-slate-400 space-y-2">
              <li>• 上传清晰的抖音截图</li>
              <li>• OCR会自动识别文字</li>
              <li>• 可手动编辑识别结果</li>
              <li>• 填写视频链接便于追踪</li>
              <li>• 添加标签便于分类</li>
            </ul>
          </div>

          {/* Stats */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="text-sm font-semibold mb-4">📊 今日统计</div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">已录入</span>
                <span className="text-lg font-bold">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">识别成功</span>
                <span className="text-lg font-bold text-green-400">11</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">识别率</span>
                <span className="text-lg font-bold text-green-400">92%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
