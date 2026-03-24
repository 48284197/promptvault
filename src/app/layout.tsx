import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'
import Sidebar from '@/components/sidebar'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  title: 'PromptVault - AI视频提示词库',
  description: '采集、管理、运营AI生成视频提示词的完整平台',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="bg-slate-950 text-slate-100">
        <div className="flex">
          <Sidebar />
          <main className="ml-60 w-full">{children}</main>
        </div>
      </body>
    </html>
  )
}
