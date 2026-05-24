import { Video, Calendar, ExternalLink } from 'lucide-react'

const sessions = [
  {
    title: '바이브코딩 창업 킥오프',
    date: '일정 공지 예정',
    description: '노블아크 랩스 첫 라이브 세션. 템플릿 사용법과 첫 수익화 전략을 함께 살펴봅니다.',
    meetUrl: null,
  },
]

export default function LivePage() {
  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">라이브 세션</h1>
        <p className="text-white/40 text-sm">Google Meet 화상 세션 · 정기 운영</p>
      </div>

      <div className="space-y-4">
        {sessions.map((s, i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <Video size={20} className="text-green-400" />
                <h3 className="font-semibold">{s.title}</h3>
              </div>
              <div className="flex items-center gap-1.5 text-white/40 text-sm">
                <Calendar size={14} />
                {s.date}
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5">{s.description}</p>
            {s.meetUrl ? (
              <a
                href={s.meetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors w-fit"
              >
                <ExternalLink size={15} /> Google Meet 참여
              </a>
            ) : (
              <div className="text-white/30 text-sm bg-white/5 rounded-lg px-4 py-2.5 w-fit">
                링크는 세션 시작 전 공지됩니다
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-6 text-sm text-white/40 leading-relaxed">
        <p className="font-medium text-white/60 mb-2">📌 세션 관련 안내</p>
        <ul className="space-y-1">
          <li>• 세션 일정은 커뮤니티 공지사항을 통해 안내됩니다.</li>
          <li>• 참여 링크는 세션 24시간 전 이 페이지와 공지사항에 업데이트됩니다.</li>
          <li>• 불참 시 녹화본을 제공할 예정입니다.</li>
        </ul>
      </div>
    </div>
  )
}
