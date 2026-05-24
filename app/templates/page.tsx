'use client'
import { useState } from 'react'
import Link from 'next/link'
import { templates, categories } from '@/lib/templates'
import { ChevronRight, Lock } from 'lucide-react'

export default function TemplatesPage() {
  const [selected, setSelected] = useState('전체')

  const filtered = selected === '전체' ? templates : templates.filter((t) => t.category === selected)

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <nav className="border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            <span className="text-purple-400">Noble</span>Arc Labs
          </Link>
          <Link href="/join" className="bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            지금 참여하기
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-3">수익화 템플릿 20종</h1>
          <p className="text-white/50">각 템플릿마다 수익화 방법, 난이도, Claude Code 수정 프롬프트가 포함됩니다.</p>
        </div>

        {/* 카테고리 필터 */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelected(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selected === cat
                  ? 'bg-purple-600 text-white'
                  : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((t) => (
            <div key={t.id} className="bg-white/5 border border-white/10 hover:border-purple-500/30 rounded-2xl p-6 transition-colors flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs bg-purple-500/20 text-purple-300 rounded-full px-3 py-1">{t.category}</span>
                <span className={`text-xs rounded-full px-3 py-1 ${
                  t.difficulty === '초급' ? 'bg-green-500/20 text-green-300' :
                  t.difficulty === '중급' ? 'bg-yellow-500/20 text-yellow-300' :
                  'bg-red-500/20 text-red-300'
                }`}>{t.difficulty}</span>
              </div>

              <h3 className="font-semibold text-lg mb-2">{t.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4 flex-1">{t.description}</p>

              <div className="space-y-3">
                <div>
                  <p className="text-xs text-white/30 mb-1.5">수익화 방법</p>
                  <div className="flex flex-wrap gap-1">
                    {t.monetization.map((m) => (
                      <span key={m} className="text-xs bg-white/5 text-white/50 rounded px-2 py-0.5">{m}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/30 pt-2 border-t border-white/5">
                  <Lock size={12} />
                  <span>Claude Code 프롬프트 {t.claudePrompts.length}개 — 멤버 전용</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center bg-white/5 border border-purple-500/20 rounded-3xl p-12">
          <h2 className="text-3xl font-bold mb-3">Claude Code 프롬프트가 핵심입니다</h2>
          <p className="text-white/50 mb-8 max-w-xl mx-auto">
            각 템플릿의 수정 프롬프트, 수익화 전략, GitHub 소스코드는<br />멤버 전용입니다.
          </p>
          <Link
            href="/join"
            className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors inline-flex items-center gap-2"
          >
            멤버십 참여하기 <ChevronRight size={20} />
          </Link>
          <p className="text-white/30 text-sm mt-4">일시불 1,990,000원 · 평생 이용</p>
        </div>
      </div>
    </div>
  )
}
