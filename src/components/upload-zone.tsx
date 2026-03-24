'use client'

import { useState, useRef } from 'react'

interface UploadZoneProps {
  onImageSelected: (file: File) => void
  isLoading?: boolean
}

export default function UploadZone({ onImageSelected, isLoading = false }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      if (file.type.startsWith('image/')) {
        onImageSelected(file)
      }
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files.length > 0) {
      onImageSelected(files[0])
    }
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
        isDragging
          ? 'border-red-500 bg-red-500/5'
          : 'border-slate-700 bg-red-500/2 hover:border-red-500/50 hover:bg-red-500/5'
      } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
        disabled={isLoading}
      />

      <div className="text-4xl mb-3">📸</div>
      <div className="font-semibold text-slate-200 mb-1">上传截图</div>
      <div className="text-sm text-slate-400">
        拖拽或点击上传抖音截图
        <br />
        自动识别提示词文字
      </div>

      {isLoading && <div className="text-xs text-slate-500 mt-3">处理中...</div>}
    </div>
  )
}
