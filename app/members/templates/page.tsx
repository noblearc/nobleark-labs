'use client'
import { useState } from 'react'
import Link from 'next/link'
import { templates, categories } from '@/lib/templates'
import { ChevronRight } from 'lucide-react'

export default function MembersTemplatesPage() {
  const [selected, setSelected] = useState('전체')

  const filtered = selected === '전체' ? templates : templates.filter((t) => t.category === selected)

  return (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">템플릿 창고</h1>
        <p className="text-white/40 text-sm">총 {templates.length}개 · Claude Code 프롬프트 포함</p>
      </div>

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

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((t) => (
          <Link
            key={t.id}
            href={`/members/templates/${t.id}`}
            className="bg-white/5 border border-white/10 hover:border-purple-500/40 rounded-2xl p-5 transition-colors group"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-xs bg-purple-500/20 text-purple-300 rounded-full px-3 py-1">{t.category}</span>
              <span className={`text-xs rounded-full px-3 py-1 ${
                t.difficulty === '초급' ? 'bg-green-500/20 text-green-300' :
                t.difficulty === '중급' ? 'bg-yellow-500/20 text-yellow-300' :
                'bg-red-500/20 text-red-300'
              }`}>{t.difficulty}</span>
            </div>
            <h3 className="font-semibold mb-2 group-hover:text-purple-300 transition-colors">{t.title}</h3>
            <p className="text-white/50 text-sm mb-4 leading-relaxed">{t.description}</p>
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {t.monetization.slice(0, 2).map((m) => (
                  <span key={m} className="text-xs bg-white/5 text-white/40 rounded px-2 py-0.5">{m}</span>
                ))}
              </div>
              <span className="text-xs text-purple-400 flex items-center gap-1">
                프롬프트 {t.claudePrompts.length}개 <ChevronRight size={12} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
