'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, Copy, Check, CreditCard, Banknote } from 'lucide-react'

const ACCOUNT_NUMBER = '7163897200-15'
const ACCOUNT_HOLDER = '채정옥'
const BANK_NAME = '삼성증권'
const PRICE = '1,990,000'

export default function JoinPage() {
  const [method, setMethod] = useState<'bank' | 'card'>('bank')
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [submitted, setSubmitted] = useState(false)

  const copyAccount = () => {
    navigator.clipboard.writeText(ACCOUNT_NUMBER)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Supabase에 신청 내역 저장
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="text-3xl font-bold mb-4">신청이 완료되었습니다!</h1>
          <p className="text-white/60 mb-8 leading-relaxed">
            {method === 'bank'
              ? `입금 확인 후 24시간 이내에 ${form.email}로 멤버 접근 링크를 보내드립니다.`
              : '결제 완료 후 자동으로 멤버 접근이 활성화됩니다.'}
          </p>
          <Link href="/" className="text-purple-400 hover:text-purple-300 text-sm">
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <nav className="border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            <span className="text-purple-400">Noble</span>Arc Labs
          </Link>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-3">멤버십 참여 신청</h1>
          <p className="text-white/50">일시불 {PRICE}원 · 평생 이용 · 업데이트 무료</p>
        </div>

        {/* 결제 방법 선택 */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <button
            onClick={() => setMethod('bank')}
            className={`flex items-center gap-3 p-4 rounded-xl border transition-colors ${
              method === 'bank'
                ? 'border-purple-500 bg-purple-500/10 text-white'
                : 'border-white/10 text-white/50 hover:border-white/20'
            }`}
          >
            <Banknote size={20} />
            <div className="text-left">
              <p className="font-medium text-sm">계좌이체</p>
              <p className="text-xs opacity-60">수수료 없음</p>
            </div>
          </button>
          <button
            onClick={() => setMethod('card')}
            className={`flex items-center gap-3 p-4 rounded-xl border transition-colors ${
              method === 'card'
                ? 'border-purple-500 bg-purple-500/10 text-white'
                : 'border-white/10 text-white/50 hover:border-white/20'
            }`}
          >
            <CreditCard size={20} />
            <div className="text-left">
              <p className="font-medium text-sm">카드 결제</p>
              <p className="text-xs opacity-60">Creem.io 안전결제</p>
            </div>
          </button>
        </div>

        {/* 계좌이체 안내 */}
        {method === 'bank' && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <h3 className="font-semibold mb-4">입금 계좌 정보</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-white/50 text-sm">은행</span>
                <span className="font-medium">{BANK_NAME}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/50 text-sm">계좌번호</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-medium">{ACCOUNT_NUMBER}</span>
                  <button onClick={copyAccount} className="text-purple-400 hover:text-purple-300 transition-colors">
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/50 text-sm">예금주</span>
                <span className="font-medium">{ACCOUNT_HOLDER}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-white/10">
                <span className="text-white/50 text-sm">입금액</span>
                <span className="font-bold text-xl text-purple-400">{PRICE}원</span>
              </div>
            </div>
            <p className="text-white/30 text-xs mt-4">
              입금자명에 신청 시 이름을 정확히 기재해 주세요. 입금 확인 후 24시간 이내에 접근 권한을 드립니다.
            </p>
          </div>
        )}

        {/* 카드 결제 안내 */}
        {method === 'card' && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <h3 className="font-semibold mb-2">카드 결제</h3>
            <p className="text-white/50 text-sm mb-4">Creem.io 안전결제 페이지로 이동합니다.</p>
            <a
              href={process.env.NEXT_PUBLIC_CREEM_PRODUCT_URL || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              카드 결제하기 <ChevronRight size={18} />
            </a>
            <p className="text-white/30 text-xs mt-3 text-center">결제 완료 후 자동으로 멤버 접근이 활성화됩니다.</p>
          </div>
        )}

        {/* 신청 정보 입력 (계좌이체 전용) */}
        {method === 'bank' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="font-semibold">신청자 정보</h3>
            <div>
              <label className="block text-sm text-white/50 mb-1.5">이름 (입금자명과 동일하게)</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="홍길동"
              />
            </div>
            <div>
              <label className="block text-sm text-white/50 mb-1.5">이메일 (접근 링크 수신)</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="example@email.com"
              />
            </div>
            <div>
              <label className="block text-sm text-white/50 mb-1.5">연락처</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="010-0000-0000"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 rounded-xl text-lg transition-colors flex items-center justify-center gap-2 mt-2"
            >
              신청 완료 <ChevronRight size={20} />
            </button>
            <p className="text-white/30 text-xs text-center">입금 후 신청해주시면 더 빠르게 처리됩니다.</p>
          </form>
        )}
      </div>
    </div>
  )
}
