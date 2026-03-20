import { Link, useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export interface PaginationProps {
  basePath: string
  page: number
  totalPages: number
  totalElements: number
  size?: number
  searchParams?: Record<string, string>
}

export function Pagination({
  basePath,
  page,
  totalPages,
  totalElements,
  size = 10,
  searchParams: extraParams = {},
}: PaginationProps) {
  const [searchParams] = useSearchParams()
  const buildUrl = (p: number) => {
    const params = new URLSearchParams(searchParams)
    params.set('page', String(p))
    if (size !== 10) params.set('size', String(size))
    Object.entries(extraParams).forEach(([k, v]) => params.set(k, v))
    const qs = params.toString()
    return qs ? `${basePath}?${qs}` : basePath
  }

  if (totalPages <= 1) return null

  const prevPage = page > 1 ? page - 1 : null
  const nextPage = page < totalPages ? page + 1 : null
  const showPrev = prevPage != null
  const showNext = nextPage != null

  const start = Math.max(1, page - 2)
  const end = Math.min(totalPages, page + 2)
  const pages: (number | 'ellipsis')[] = []
  if (start > 1) {
    pages.push(1)
    if (start > 2) pages.push('ellipsis')
  }
  for (let i = start; i <= end; i++) pages.push(i)
  if (end < totalPages) {
    if (end < totalPages - 1) pages.push('ellipsis')
    pages.push(totalPages)
  }

  return (
    <nav className="flex items-center justify-center gap-2 py-6" aria-label="페이징">
      <span className="mr-4 text-sm text-[var(--color-text-muted)]">총 {totalElements}건</span>
      {showPrev && (
        <Link
          to={buildUrl(prevPage!)}
          className="flex items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 py-1.5 text-sm text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
        >
          <ChevronLeft className="h-4 w-4" />
          이전
        </Link>
      )}
      <div className="flex gap-1">
        {pages.map((p, i) =>
          p === 'ellipsis' ? (
            <span key={`e-${i}`} className="px-2 py-1.5 text-[var(--color-text-dim)]">
              …
            </span>
          ) : (
            <Link
              key={p}
              to={buildUrl(p)}
              className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
                p === page
                  ? 'bg-[var(--color-primary)] text-[var(--color-bg)]'
                  : 'border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
              }`}
            >
              {p}
            </Link>
          )
        )}
      </div>
      {showNext && (
        <Link
          to={buildUrl(nextPage!)}
          className="flex items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 py-1.5 text-sm text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
        >
          다음
          <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </nav>
  )
}
