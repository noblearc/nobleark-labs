import { templates } from '@/lib/templates'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft, ExternalLink, Copy } from 'lucide-react'

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const template = templates.find((t) => t.id === parseInt(id))
  if (!template) notFound()

  return (
    <div className="max-w-3xl">
      <Link href="/members/templates" className="flex items-center gap-1 text-white/40 hover:text-white text-sm mb-8 transition-colors">
        <ChevronLeft size={16} /> 템플릿 목록
      </Link>

      <div className="flex items-start gap-3 mb-6">
        <span className="text-xs bg-purple-500/20 text-purple-300 rounded-full px-3 py-1.5">{template.category}</span>
        <span className={`text-xs rounded-full px-3 py-1.5 ${
          template.difficulty === '초급' ? 'bg-green-500/20 text-green-300' :
          template.difficulty === '중급' ? 'bg-yellow-500/20 text-yellow-300' :
          'bg-red-500/20 text-red-300'
        }`}>{template.difficulty}</span>
        <span className="text-xs bg-white/5 text-white/40 rounded-full px-3 py-1.5">라이선스: {template.license}</span>
      </div>

      <h1 className="text-3xl font-bold mb-3">{template.title}</h1>
      <p className="text-white/60 leading-relaxed mb-10">{template.description}</p>

      {/* 수익화 방법 */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-4">💰 수익화 방법</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {template.monetization.map((m) => (
            <div key={m} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/70">
              ✓ {m}
            </div>
          ))}
        </div>
      </section>

      {/* Claude Code 프롬프트 */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-4">⚡ Claude Code 수정 프롬프트</h2>
        <div className="space-y-3">
          {template.claudePrompts.map((prompt, i) => (
            <div key={i} className="bg-[#1a1a2e] border border-purple-500/20 rounded-xl px-4 py-3 flex items-center justify-between group">
              <code className="text-purple-300 text-sm">{prompt}</code>
              <button
                onClick={() => navigator.clipboard.writeText(prompt)}
                className="text-white/20 hover:text-white/60 transition-colors opacity-0 group-hover:opacity-100"
              >
                <Copy size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* GitHub 링크 */}
      {template.githubUrl && (
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-4">📦 소스코드</h2>
          <a
            href={template.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white/5 border border-white/10 hover:border-white/20 rounded-xl px-5 py-4 transition-colors text-sm"
          >
            <ExternalLink size={16} className="text-white/40" />
            GitHub 저장소 열기
          </a>
        </section>
      )}

      {!template.githubUrl && (
        <div className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-sm text-white/30">
          📦 소스코드는 준비 중입니다. 커뮤니티에서 문의해 주세요.
        </div>
      )}
    </div>
  )
}
