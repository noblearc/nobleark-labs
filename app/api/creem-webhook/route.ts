import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(req: NextRequest) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
  const body = await req.json()

  // Creem.io 결제 완료 이벤트
  if (body.event === 'checkout.completed' || body.event === 'subscription.active') {
    const email = body.data?.customer?.email
    if (!email) return NextResponse.json({ ok: false }, { status: 400 })

    // 멤버 테이블에 접근 권한 부여
    await supabase.from('members').upsert({
      email,
      status: 'active',
      payment_method: 'creem',
      activated_at: new Date().toISOString(),
    }, { onConflict: 'email' })
  }

  return NextResponse.json({ ok: true })
}
