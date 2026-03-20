import { 
  BookOpen, 
  Menu, 
  FileText, 
  LayoutGrid, 
  Newspaper, 
  Palette,
  Code,
  Terminal,
  ArrowRight,
  ExternalLink
} from 'lucide-react'
import { config } from '../config/env'

export function HelpPage() {
  return (
    <article className="space-y-8">
      {/* Header */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-gradient-to-br from-[var(--color-bg-secondary)] to-[var(--color-bg-card)] p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]">
              <BookOpen className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gradient">사용자 가이드</h1>
              <p className="text-[var(--color-text-muted)]">CMS Core 사용자 사이트 사용 방법</p>
            </div>
          </div>
          <a
            href={config.swaggerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2 self-start sm:self-center"
          >
            <ExternalLink className="h-4 w-4" />
            <span>API 문서 (Swagger)</span>
          </a>
        </div>
      </div>

      {/* Table of Contents */}
      <nav className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6" aria-label="도움말 목차">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
          <Terminal className="h-4 w-4 text-[var(--color-primary)]" />
          목차
        </h2>
        <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: '#help-overview', icon: Code, label: '사이트 개요' },
            { href: '#help-menu', icon: Menu, label: '메뉴 사용법' },
            { href: '#help-page', icon: FileText, label: '페이지 타입' },
            { href: '#help-board', icon: LayoutGrid, label: '게시판 사용' },
            { href: '#help-latest-posts', icon: Newspaper, label: '최신글 컴포넌트' },
            { href: '#help-customize', icon: Palette, label: '커스터마이징' },
          ].map((item, i) => (
            <li key={i}>
              <a 
                href={item.href} 
                className="flex items-center gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3 text-[var(--color-text-secondary)] transition-all hover:border-[var(--color-primary)]/30 hover:text-[var(--color-primary)]"
              >
                <item.icon className="h-4 w-4 text-[var(--color-primary)]" />
                <span className="flex-1">{i + 1}. {item.label}</span>
                <ArrowRight className="h-4 w-4 opacity-50" />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Content Sections */}
      <div className="space-y-6">
        <section id="help-overview" className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-[var(--color-text)]">
            <Code className="h-5 w-5 text-[var(--color-primary)]" />
            1. 사용자 사이트 개요
          </h2>
          <p className="mb-4 text-[var(--color-text-muted)]">사용자 사이트는 CMS Core API를 사용하는 React SPA입니다.</p>
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-4 font-mono text-sm">
            <ul className="space-y-2 text-[var(--color-text-secondary)]">
              <li><span className="text-[var(--color-primary)]">/</span> : 메인(홈) 페이지</li>
              <li><span className="text-[var(--color-primary)]">/page/{'{'}<span className="text-[var(--color-secondary)]">pageCode</span>{'}'}</span> : 정적 페이지</li>
              <li><span className="text-[var(--color-primary)]">/board/{'{'}<span className="text-[var(--color-secondary)]">boardCode</span>{'}'}</span> : 게시판 목록 (boardCode 또는 boardId)</li>
              <li><span className="text-[var(--color-primary)]">/board/{'{'}<span className="text-[var(--color-secondary)]">boardCode</span>{'}'}/post/{'{'}<span className="text-[var(--color-secondary)]">postId</span>{'}'}</span> : 게시글 상세</li>
              <li><span className="text-[var(--color-primary)]">/help</span> : 사용법</li>
            </ul>
          </div>
        </section>

        <section id="help-menu" className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-[var(--color-text)]">
            <Menu className="h-5 w-5 text-[var(--color-primary)]" />
            2. 메뉴 사용 방법
          </h2>
          <p className="text-[var(--color-text-muted)]">
            상단 메뉴는 관리자에서 설정한 메뉴 구조를 기반으로{' '}
            <code className="rounded bg-[var(--color-bg)] px-2 py-1 text-[var(--color-primary)]">/api/v1/public/menus</code>{' '}
            API 응답으로 렌더링됩니다.
          </p>
        </section>

        <section id="help-page" className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-[var(--color-text)]">
            <FileText className="h-5 w-5 text-[var(--color-primary)]" />
            3. 페이지 타입 메뉴 사용
          </h2>
          <p className="text-[var(--color-text-muted)]">
            페이지 타입 메뉴 클릭 시{' '}
            <code className="rounded bg-[var(--color-bg)] px-2 py-1 text-[var(--color-primary)]">/api/v1/public/pages/{'{'}<span className="text-[var(--color-secondary)]">pageCode</span>{'}'}</code>{' '}
            API를 호출하여 페이지 제목과 내용을 렌더링합니다.
          </p>
        </section>

        <section id="help-board" className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-[var(--color-text)]">
            <LayoutGrid className="h-5 w-5 text-[var(--color-primary)]" />
            4. 게시판 사용
          </h2>
          <p className="text-[var(--color-text-muted)]">
            게시판 목록·상세·글쓰기는{' '}
            <code className="rounded bg-[var(--color-bg)] px-2 py-1 text-[var(--color-primary)]">/api/v1/public/boards</code>{' '}
            API를 사용합니다.
          </p>
        </section>

        <section id="help-latest-posts" className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-[var(--color-text)]">
            <Newspaper className="h-5 w-5 text-[var(--color-primary)]" />
            5. 최신글 컴포넌트
          </h2>
          <p className="mb-4 text-[var(--color-text-muted)]">여러 게시판의 최신글을 한 번에 표시하는 재사용 가능한 컴포넌트입니다.</p>
          
          <h3 className="mt-6 mb-3 text-lg font-medium text-[var(--color-text-secondary)]">API 엔드포인트</h3>
          <pre className="overflow-x-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-4 text-sm">
            <code className="text-[var(--color-primary)]">GET /api/v1/public/posts/latest?boardIds=1,2,3&size=10&sortField=createdAt&sortOrder=DESC</code>
          </pre>

          <h3 className="mt-6 mb-3 text-lg font-medium text-[var(--color-text-secondary)]">파라미터</h3>
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
            <ul className="space-y-2 text-[var(--color-text-secondary)] text-sm">
              <li><code className="text-[var(--color-primary)]">boardIds</code> <span className="text-[var(--color-danger)]">(필수)</span>: 게시판 ID 목록 (콤마 구분)</li>
              <li><code className="text-[var(--color-primary)]">size</code>: 조회할 개수 (기본값: 10, 최대: 50)</li>
              <li><code className="text-[var(--color-primary)]">sortField</code>: 정렬 필드 (createdAt, viewCount, title)</li>
              <li><code className="text-[var(--color-primary)]">sortOrder</code>: 정렬 방식 (ASC, DESC)</li>
            </ul>
          </div>

          <h3 className="mt-6 mb-3 text-lg font-medium text-[var(--color-text-secondary)]">React 컴포넌트 사용 예시</h3>
          <pre className="overflow-x-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-4 text-sm text-[var(--color-text-secondary)]">
{`import { LatestPosts } from '@/components/board/LatestPosts'

// 단일 게시판 최신글 5개
<LatestPosts boardIds={[1]} size={5} title="공지사항" />

// 여러 게시판 최신글 10개 (조회수 높은 순)
<LatestPosts
  boardIds={[1, 2, 3]}
  size={10}
  sortField="viewCount"
  sortOrder="DESC"
  title="인기글"
  showBoardName={true}
/>`}
          </pre>

          <h3 className="mt-6 mb-3 text-lg font-medium text-[var(--color-text-secondary)]">Props</h3>
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
            <ul className="space-y-2 text-[var(--color-text-secondary)] text-sm">
              <li><code className="text-[var(--color-primary)]">boardIds</code> <span className="text-[var(--color-danger)]">(필수)</span>: 게시판 ID 배열</li>
              <li><code className="text-[var(--color-primary)]">size</code>: 표시할 게시글 수 (기본값: 5)</li>
              <li><code className="text-[var(--color-primary)]">sortField</code>: 정렬 필드 (기본값: createdAt)</li>
              <li><code className="text-[var(--color-primary)]">sortOrder</code>: 정렬 방식 (기본값: DESC)</li>
              <li><code className="text-[var(--color-primary)]">title</code>: 섹션 제목</li>
              <li><code className="text-[var(--color-primary)]">showBoardName</code>: 게시판명 표시 여부 (기본값: false)</li>
              <li><code className="text-[var(--color-primary)]">className</code>: 추가 CSS 클래스</li>
            </ul>
          </div>
        </section>

        <section id="help-customize" className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-[var(--color-text)]">
            <Palette className="h-5 w-5 text-[var(--color-primary)]" />
            6. 디자인·커스터마이징
          </h2>
          <p className="text-[var(--color-text-muted)]">
            Tailwind CSS와{' '}
            <code className="rounded bg-[var(--color-bg)] px-2 py-1 text-[var(--color-primary)]">src/index.css</code>의{' '}
            CSS 변수로 테마를 변경할 수 있습니다. 관리자 사이트 설정에서 테마(dark/light/sky/classic)를 선택하면 자동으로 적용됩니다.
          </p>
        </section>
      </div>
    </article>
  )
}
