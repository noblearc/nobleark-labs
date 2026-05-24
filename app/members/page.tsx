import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { templates } from '@/lib/templates'
import { Package, MessageSquare, Video, ChevronRight } from 'lucide-react'

export default async function MembersDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const freeCount = templates.filter((t) => !t.isPremium).length
  const premiumCount = templates.filter((t) => t.isPremium).length

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1">안녕하세요 👋</h1>
        <p className="text-white/40 text-sm">{user?.email}</p>
      </div>

      {/* 빠른 접근 카드 */}
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {[
          {
            href: '/members/templates',
            icon: Package,
            title: '템플릿 창고',
            desc: `${templates.length}개 템플릿`,
            color: 'text-purple-400',
          },
          {
            href: '/members/community',
            icon: MessageSquare,
            title: '커뮤니티',
            desc: 'Q&A · 공지',
            color: 'text-blue-400',
          },
          {
            href: '/members/live',
            icon: Video,
            title: '라이브 세션',
            desc: '다음 세션 일정',
            color: 'text-green-400',
          },
        ].map(({ href, icon: Icon, title, desc, color }) => (
          <Link
            key={href}
            href={href}
            className="bg-white/5 border border-white/10 hover:border-white/20 rounded-2xl p-6 transition-colors flex flex-col gap-4"
          >
            <Icon size={28} className={color} />
            <div>
              <p className="font-semibold">{title}</p>
              <p className="text-white/40 text-sm">{desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* 최근 템플릿 */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold">최근 추가된 템플릿</h2>
        <Link href="/members/templates" className="text-purple-400 hover:text-purple-300 text-sm flex items-center gap-1">
          전체 보기 <ChevronRight size={15} />
        </Link>
      </div>
      <div className="space-y-3">
        {templates.slice(0, 5).map((t) => (
          <Link
            key={t.id}
            href={`/members/templates/${t.id}`}
            className="flex items-center justify-between bg-white/5 border border-white/10 hover:border-purple-500/30 rounded-xl px-5 py-4 transition-colors"
          >
            <div className="flex items-center gap-4">
              <span className="text-xs bg-purple-500/20 text-purple-300 rounded-full px-3 py-1">{t.category}</span>
              <span className="font-medium text-sm">{t.title}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-xs rounded-full px-3 py-1 ${
                t.difficulty === '초급' ? 'bg-green-500/20 text-green-300' :
                t.difficulty === '중급' ? 'bg-yellow-500/20 text-yellow-300' :
                'bg-red-500/20 text-red-300'
              }`}>{t.difficulty}</span>
              <ChevronRight size={16} className="text-white/20" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
