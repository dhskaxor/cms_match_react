import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { publicSiteApi } from '../apis/publicSiteApi'
import { LatestPosts } from '../components/board/LatestPosts'
import { 
  Shield, 
  Database, 
  FileText, 
  Users, 
  Settings, 
  Zap, 
  Globe,
  Lock,
  LayoutGrid,
  MessageSquare,
  Upload,
  Search,
  Bell,
  Code,
  Layers,
  ArrowRight,
  Sparkles,
  Terminal
} from 'lucide-react'

const features = [
  {
    icon: Users,
    title: '사용자 관리',
    description: 'RBAC 기반 권한 시스템으로 세밀한 사용자 권한 제어',
    gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
  },
  {
    icon: Shield,
    title: '보안 인증',
    description: 'JWT 토큰 기반 인증, 로그인 시도 제한, 비밀번호 정책',
    gradient: 'linear-gradient(135deg, #22c55e, #10b981)',
  },
  {
    icon: LayoutGrid,
    title: '게시판 시스템',
    description: '다양한 템플릿, 역할별 권한, 파일 첨부 지원',
    gradient: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
  },
  {
    icon: FileText,
    title: '콘텐츠 관리',
    description: '정적 페이지, 사이트 메뉴, 팝업 관리 기능',
    gradient: 'linear-gradient(135deg, #f97316, #ef4444)',
  },
  {
    icon: Database,
    title: 'MyBatis 기반',
    description: 'XML Mapper 기반 SQL, 확장 가능한 아키텍처',
    gradient: 'linear-gradient(135deg, #ec4899, #f43f5e)',
  },
  {
    icon: Settings,
    title: '설치 마법사',
    description: 'Thymeleaf 기반 설치 UI, 간편한 초기 설정',
    gradient: 'linear-gradient(135deg, #eab308, #f59e0b)',
  },
]

const techStack = [
  { name: 'Spring Boot 3.2', icon: Zap },
  { name: 'MyBatis', icon: Database },
  { name: 'MariaDB', icon: Database },
  { name: 'JWT Auth', icon: Lock },
  { name: 'REST API', icon: Globe },
  { name: 'React', icon: Code },
]

const capabilities = [
  { icon: Users, label: '사용자/역할 관리' },
  { icon: Shield, label: 'RBAC 권한 시스템' },
  { icon: LayoutGrid, label: '다중 게시판' },
  { icon: MessageSquare, label: '댓글/대댓글' },
  { icon: Upload, label: '파일 업로드' },
  { icon: Search, label: '검색 기능' },
  { icon: Bell, label: '팝업 관리' },
  { icon: Layers, label: '메뉴/페이지 관리' },
]

export function HomePage() {
  const { data } = useQuery({
    queryKey: ['site', 'menus'],
    queryFn: async () => {
      const res = await publicSiteApi.getMenus(true)
      return res.data ?? []
    },
  })

  const menus = data ?? []
  function collectBoards(ms: typeof menus): { id: number; path: string; name: string }[] {
    const out: { id: number; path: string; name: string }[] = []
    for (const m of ms) {
      if (m.menuType === 'BOARD' && (m.boardId != null || m.boardCode)) {
        const path = m.boardCode ?? String(m.boardId)
        out.push({ id: m.boardId ?? 0, path, name: m.menuName ?? m.boardName ?? '게시판' })
      }
      if (m.children?.length) out.push(...collectBoards(m.children))
    }
    return out
  }
  const boardMenus = collectBoards(menus)

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative py-12 text-center">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-gradient-to-r from-[var(--color-primary)]/10 via-[var(--color-secondary)]/10 to-[var(--color-primary)]/10 blur-3xl" />
        </div>
        
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 py-2 text-sm text-[var(--color-text-muted)]">
          <Sparkles className="h-4 w-4 text-[var(--color-primary)]" />
          <span>Enterprise-Grade CMS Platform</span>
        </div>

        <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          <span className="text-gradient">CMS Core</span>
          <br />
          <span className="text-[var(--color-text-secondary)]">Content Management System</span>
        </h1>

        <p className="mx-auto mb-8 max-w-2xl text-lg text-[var(--color-text-muted)]">
          Spring Boot + MyBatis 기반의 확장 가능한 CMS 플랫폼.
          <br />
          강력한 권한 관리와 유연한 콘텐츠 관리 기능을 제공합니다.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/site/help" className="btn-primary inline-flex items-center gap-2">
            시작하기
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a href="#features" className="btn-secondary inline-flex items-center gap-2">
            기능 살펴보기
          </a>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-8">
        <div className="flex flex-wrap items-center justify-center gap-6 text-[var(--color-text-dim)]">
          {techStack.map((tech, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <tech.icon className="h-4 w-4 text-[var(--color-primary)] opacity-50" />
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold">
            <span className="text-gradient">핵심 기능</span>
          </h2>
          <p className="text-[var(--color-text-muted)]">엔터프라이즈급 CMS에 필요한 모든 기능을 제공합니다</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <div 
              key={i} 
              className="group relative rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 transition-all duration-300 hover:border-[var(--color-border-light)] hover:bg-[var(--color-bg-card)]"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg transition-transform group-hover:scale-110" style={{ background: feature.gradient }}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[var(--color-text)]">
                {feature.title}
              </h3>
              <p className="text-sm text-[var(--color-text-muted)]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-8">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-8">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]">
              <Terminal className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[var(--color-text)]">시스템 기능</h2>
              <p className="text-sm text-[var(--color-text-muted)]">CMS Core가 제공하는 기능 목록</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {capabilities.map((cap, i) => (
              <div 
                key={i} 
                className="flex items-center gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3 transition-all hover:border-[var(--color-primary)]/30"
              >
                <cap.icon className="h-5 w-5 text-[var(--color-primary)]" />
                <span className="text-sm text-[var(--color-text-secondary)]">{cap.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Posts */}
      <section className="py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] overflow-hidden">
            <div className="border-b border-[var(--color-border)] bg-[var(--color-bg-card)] px-6 py-4">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-[var(--color-primary)]" />
                <h2 className="text-lg font-semibold">최신글</h2>
              </div>
            </div>
            <div className="p-4">
              <LatestPosts
                boardIds={[1]}
                size={3}
                sortField="createdAt"
                sortOrder="DESC"
                title=""
                className="!border-0 !bg-transparent !p-0"
              />
            </div>
          </div>

          {/* Quick Links */}
          {boardMenus.length > 0 && (
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] overflow-hidden">
              <div className="border-b border-[var(--color-border)] bg-[var(--color-bg-card)] px-6 py-4">
                <div className="flex items-center gap-3">
                  <LayoutGrid className="h-5 w-5 text-[var(--color-secondary)]" />
                  <h2 className="text-lg font-semibold">게시판</h2>
                </div>
              </div>
              <div className="p-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  {boardMenus.map((b) => (
                    <Link
                      key={b.path}
                      to={`/site/board/${b.path}`}
                      className="flex items-center gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-4 transition-all hover:border-[var(--color-secondary)]/30 hover:bg-[var(--color-bg-card)]"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-secondary-light)]">
                        <LayoutGrid className="h-5 w-5 text-[var(--color-secondary)]" />
                      </div>
                      <div>
                        <span className="font-medium text-[var(--color-text-secondary)]">{b.name}</span>
                        <p className="text-xs text-[var(--color-text-dim)]">게시판 바로가기</p>
                      </div>
                      <ArrowRight className="ml-auto h-4 w-4 text-[var(--color-text-dim)]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* API Info */}
      <section className="py-8">
        <div className="rounded-2xl border border-[var(--color-border)] bg-gradient-to-br from-[var(--color-bg-secondary)] to-[var(--color-bg-card)] p-8">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]">
              <Code className="h-7 w-7 text-white" />
            </div>
            <h2 className="mb-2 text-2xl font-bold">REST API 제공</h2>
            <p className="mb-6 max-w-lg text-[var(--color-text-muted)]">
              모든 기능은 REST API로 제공됩니다. 
              Swagger/OpenAPI 문서를 통해 API를 탐색하고 테스트할 수 있습니다.
            </p>
            <code className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2 font-mono text-sm text-[var(--color-primary)]">
              GET /api/v1/public/*
            </code>
          </div>
        </div>
      </section>
    </div>
  )
}
