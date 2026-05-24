import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '노블아크 랩스 — AI로 만들고 판매하는 1인 창업 인큐베이터',
  description: 'Claude Code로 SaaS·앱을 만들어 수익화하는 템플릿 창고. 바이브코딩으로 창업하세요.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-[#0a0a0f] text-white antialiased">{children}</body>
    </html>
  )
}
