'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Sidebar() {
  const router = useRouter()
  const [activeItem, setActiveItem] = useState('dashboard')

  const navItems = [
    { id: 'dashboard', label: '数据概览', icon: '⬡', href: '/' },
    { id: 'prompts', label: '提示词库', icon: '✦', href: '/prompts', badge: '247' },
    { id: 'videos', label: '视频素材', icon: '▶', href: '/videos', badge: '89' },
    { id: 'upload', label: '录入提示词', icon: '⊕', href: '/upload' },
  ]

  const systemItems = [
    { id: 'tasks', label: '自动任务', icon: '⚙', href: '/tasks' },
    { id: 'tags', label: '标签管理', icon: '◈', href: '/tags' },
    { id: 'export', label: '数据导出', icon: '↗', href: '/export' },
    { id: 'settings', label: '设置', icon: '◎', href: '/settings' },
  ]

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-slate-950 border-r border-slate-800 flex flex-col p-6">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-purple-600 rounded-lg flex items-center justify-center text-lg">
          🦞
        </div>
        <div className="font-black text-lg tracking-tight">
          Prompt<span className="text-red-500">Vault</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        <div className="text-xs font-bold uppercase tracking-widest text-slate-500 px-3 mb-3">
          主菜单
        </div>
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            onClick={() => setActiveItem(item.id)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
              activeItem === item.id
                ? 'bg-red-500/10 text-red-500'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
          >
            <span className="w-5 text-center">{item.icon}</span>
            <span className="flex-1">{item.label}</span>
            {item.badge && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </Link>
        ))}

        <div className="text-xs font-bold uppercase tracking-widest text-slate-500 px-3 mt-6 mb-3">
          系统
        </div>
        {systemItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            onClick={() => setActiveItem(item.id)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
              activeItem === item.id
                ? 'bg-red-500/10 text-red-500'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
          >
            <span className="w-5 text-center">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* User info */}
      <div className="border-t border-slate-800 pt-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full flex items-center justify-center text-sm font-bold">
            🦞
          </div>
          <div className="text-sm">
            <div className="font-medium">小龙虾</div>
            <div className="text-xs text-slate-500">
              <span className="inline-block w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
              运营中
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
