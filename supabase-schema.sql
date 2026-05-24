-- 멤버 테이블 (결제 완료된 사용자)
create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  status text default 'pending', -- pending | active
  payment_method text, -- bank | creem
  activated_at timestamptz,
  created_at timestamptz default now()
);

-- 게시판 테이블
create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  type text not null, -- announcement | qna
  title text not null,
  content text,
  created_at timestamptz default now()
);

-- RLS 정책
alter table members enable row level security;
alter table posts enable row level security;

-- 멤버는 자신의 정보만 열람
create policy "본인 정보 열람" on members
  for select using (auth.jwt() ->> 'email' = email);

-- 게시글: 인증 사용자만 읽기/쓰기
create policy "인증 사용자 읽기" on posts
  for select using (auth.role() = 'authenticated');

create policy "인증 사용자 쓰기" on posts
  for insert with check (auth.role() = 'authenticated');
