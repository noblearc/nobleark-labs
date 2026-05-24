import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { LayoutDashboard, Package, MessageSquare, Video, LogOut } from 'lucide-react'

export default async function MembersLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const signOut = async () => {
    'use server'
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/login')
  }

  const navItems = [
    { href: '/members', icon: LayoutDashboard, label: '대시보드' },
    { href: '/members/templates', icon: Package, label: '템플릿 창고' },
    { href: '/members/community', icon: MessageSquare, label: '커뮤니티' },
    { href: '/members/live', icon: Video, label: '라이브 세션' },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex">
      {/* 사이드바 */}
      <aside className="w-56 border-r border-white/10 flex flex-col py-6 px-4 fixed h-full">
        <Link href="/" className="text-lg font-bold mb-8 px-2">
          <span className="text-purple-400">Noble</span>Arc Labs
        </Link>
        <nav className="flex-1 space-y-1">
          {navItems.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors text-sm"
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>
        <form action={signOut}>
          <button
            type="submit"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/30 hover:text-white/60 transition-colors text-sm w-full"
          >
            <LogOut size={18} />
            로그아웃
          </button>
        </form>
      </aside>

      {/* 메인 */}
      <main className="ml-56 flex-1 p-8">{children}</main>
    </div>
  )
}
