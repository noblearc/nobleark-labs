import Link from 'next/link'
import { templates, categories } from '@/lib/templates'
import { Zap, Package, Users, TrendingUp, ChevronRight, Star } from 'lucide-react'

const previewTemplates = templates.slice(0, 6)

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* 네비게이션 */}
      <nav className="border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight">
            <span className="text-purple-400">Noble</span>Arc Labs
          </span>
          <div className="flex items-center gap-4">
            <Link href="/templates" className="text-sm text-white/60 hover:text-white transition-colors">
              템플릿
            </Link>
            <Link href="/login" className="text-sm text-white/60 hover:text-white transition-colors">
              로그인
            </Link>
            <Link
              href="/join"
              className="bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              지금 참여하기
            </Link>
          </div>
        </div>
      </nav>

      {/* 히어로 */}
      <section className="px-6 py-24 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1.5 text-purple-300 text-sm mb-8">
            <Zap size={14} />
            <span>Claude Code로 만들고 바로 판매하는 창업 인큐베이터</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            AI로 프로그램 만들어<br />
            <span className="text-purple-400">돈 버는 법</span>을 배웁니다
          </h1>
          <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
            코딩 몰라도 됩니다. 수익화 가능한 템플릿 20개 + 화이트라벨 2개로
            <br className="hidden md:block" />
            지금 바로 1인 SaaS 창업을 시작하세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/join"
              className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors flex items-center justify-center gap-2"
            >
              지금 참여하기 <ChevronRight size={20} />
            </Link>
            <Link
              href="/templates"
              className="border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              템플릿 미리보기
            </Link>
          </div>
          <p className="text-white/30 text-sm mt-6">일시불 1,990,000원 · 평생 이용</p>
        </div>
      </section>

      {/* 핵심 가치 */}
      <section className="px-6 py-16 border-t border-white/5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">
          {[
            { icon: Package, title: '템플릿 20종', desc: '수익화 방법·난이도·Claude 프롬프트 포함' },
            { icon: Star, title: '화이트라벨 2종', desc: '브랜드만 바꿔 바로 판매 가능' },
            { icon: Zap, title: 'Claude Code 프롬프트', desc: '수정·커스터마이징 프롬프트 제공' },
            { icon: Users, title: '커뮤니티 + 라이브', desc: 'Q&A 게시판 + 정기 화상 세션' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <Icon size={28} className="text-purple-400 mb-4" />
              <h3 className="font-semibold text-lg mb-2">{title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 템플릿 미리보기 */}
      <section className="px-6 py-16 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">수익화 템플릿 미리보기</h2>
              <p className="text-white/50">전체 20개 · 멤버 전용 Claude 프롬프트 포함</p>
            </div>
            <Link href="/templates" className="text-purple-400 hover:text-purple-300 text-sm flex items-center gap-1">
              전체 보기 <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {previewTemplates.map((t) => (
              <div key={t.id} className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-purple-500/30 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs bg-purple-500/20 text-purple-300 rounded-full px-3 py-1">{t.category}</span>
                  <span className={`text-xs rounded-full px-3 py-1 ${
                    t.difficulty === '초급' ? 'bg-green-500/20 text-green-300' :
                    t.difficulty === '중급' ? 'bg-yellow-500/20 text-yellow-300' :
                    'bg-red-500/20 text-red-300'
                  }`}>{t.difficulty}</span>
                </div>
                <h3 className="font-semibold mb-2">{t.title}</h3>
                <p className="text-white/50 text-sm mb-4 leading-relaxed">{t.description}</p>
                <div className="flex flex-wrap gap-1">
                  {t.monetization.slice(0, 2).map((m) => (
                    <span key={m} className="text-xs bg-white/5 text-white/40 rounded px-2 py-0.5">{m}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-white/30 text-sm mb-4">+ 14개 템플릿은 멤버 전용</p>
            <Link
              href="/join"
              className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-8 py-3 rounded-xl transition-colors inline-flex items-center gap-2"
            >
              멤버십 참여하기 <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 수익화 카테고리 */}
      <section className="px-6 py-16 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center">어떻게 돈을 버나요?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: TrendingUp, title: '월 구독형 SaaS', desc: '만들어진 앱을 그대로 월정액 서비스로 운영' },
              { icon: Package, title: '제작 대행', desc: '로컬 사업자에게 맞춤 제작해드리고 수익 확보' },
              { icon: Star, title: '화이트라벨 판매', desc: '브랜드만 바꿔 다른 사람에게 재판매' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-8 bg-gradient-to-br from-purple-500/5 to-blue-500/5 border border-white/10 rounded-2xl">
                <Icon size={36} className="text-purple-400 mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-3">{title}</h3>
                <p className="text-white/50 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 가격 / CTA */}
      <section className="px-6 py-24 border-t border-white/5">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">지금 바로 시작하세요</h2>
          <p className="text-white/50 mb-10">한 번 결제로 평생 업데이트 · 커뮤니티 이용</p>
          <div className="bg-white/5 border border-purple-500/30 rounded-3xl p-10 mb-8">
            <p className="text-white/50 text-sm mb-2">일시불</p>
            <p className="text-6xl font-bold mb-1">199<span className="text-3xl text-white/60">만원</span></p>
            <p className="text-white/30 text-sm mb-8">VAT 포함</p>
            <ul className="text-left space-y-3 mb-8">
              {[
                '수익화 템플릿 20종 (전체 접근)',
                '화이트라벨 소스코드 2종',
                '각 템플릿별 Claude Code 프롬프트',
                '커뮤니티 Q&A 게시판 이용',
                '정기 라이브 세션 참여',
                '이후 추가 템플릿 무료 업데이트',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white/70">
                  <span className="text-green-400">✓</span> {item}
                </li>
              ))}
            </ul>
            <Link
              href="/join"
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 rounded-xl text-lg transition-colors flex items-center justify-center gap-2"
            >
              참여 신청하기 <ChevronRight size={20} />
            </Link>
          </div>
          <p className="text-white/30 text-sm">계좌이체 또는 카드 결제 가능</p>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-white/30 text-sm">
        <p>© 2026 노블아크 랩스 · 문의: 커뮤니티 Q&A 또는 이메일</p>
      </footer>
    </div>
  )
}
