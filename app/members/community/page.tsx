import { createClient } from '@/lib/supabase/server'
import { MessageSquare, Megaphone, Plus } from 'lucide-react'
import PostForm from './PostForm'

export default async function CommunityPage() {
  const supabase = await createClient()

  const { data: announcements } = await supabase
    .from('posts')
    .select('*')
    .eq('type', 'announcement')
    .order('created_at', { ascending: false })
    .limit(5)

  const { data: questions } = await supabase
    .from('posts')
    .select('*')
    .eq('type', 'qna')
    .order('created_at', { ascending: false })
    .limit(20)

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">커뮤니티</h1>
        <p className="text-white/40 text-sm">공지사항과 Q&A 게시판</p>
      </div>

      {/* 공지사항 */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Megaphone size={18} className="text-yellow-400" />
          <h2 className="font-semibold">공지사항</h2>
        </div>
        <div className="space-y-2">
          {announcements && announcements.length > 0 ? (
            announcements.map((post: any) => (
              <div key={post.id} className="bg-yellow-500/5 border border-yellow-500/20 rounded-xl px-5 py-4">
                <p className="font-medium text-sm mb-1">{post.title}</p>
                <p className="text-white/40 text-xs">{new Date(post.created_at).toLocaleDateString('ko-KR')}</p>
              </div>
            ))
          ) : (
            <div className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white/30 text-sm">
              아직 공지사항이 없습니다.
            </div>
          )}
        </div>
      </section>

      {/* Q&A */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <MessageSquare size={18} className="text-blue-400" />
            <h2 className="font-semibold">Q&A 게시판</h2>
          </div>
        </div>

        <PostForm />

        <div className="space-y-3 mt-6">
          {questions && questions.length > 0 ? (
            questions.map((post: any) => (
              <div key={post.id} className="bg-white/5 border border-white/10 rounded-xl px-5 py-4">
                <p className="font-medium text-sm mb-1">{post.title}</p>
                {post.content && <p className="text-white/50 text-sm mb-2">{post.content}</p>}
                <p className="text-white/30 text-xs">{new Date(post.created_at).toLocaleDateString('ko-KR')}</p>
              </div>
            ))
          ) : (
            <div className="bg-white/5 border border-white/10 rounded-xl px-5 py-8 text-center text-white/30 text-sm">
              아직 질문이 없습니다. 첫 번째 질문을 올려보세요!
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
