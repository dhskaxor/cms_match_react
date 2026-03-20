import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { boardApi } from '../../apis/boardApi'
import { formatDate } from '../../utils/format'
import type { LatestPostsRequest } from '../../types/board'
import { FileText, MessageSquare, Loader2 } from 'lucide-react'

interface LatestPostsProps {
  /** 게시판 ID 목록 (필수) */
  boardIds: number[]
  /** 조회할 게시글 수 (기본값: 5) */
  size?: number
  /** 정렬 필드 (기본값: createdAt) */
  sortField?: 'createdAt' | 'viewCount' | 'title'
  /** 정렬 방식 (기본값: DESC) */
  sortOrder?: 'ASC' | 'DESC'
  /** 섹션 제목 */
  title?: string
  /** 게시판명 표시 여부 (기본값: false) */
  showBoardName?: boolean
  /** 추가 CSS 클래스 */
  className?: string
}

/**
 * 최신글 컴포넌트
 */
export function LatestPosts({
  boardIds,
  size = 5,
  sortField = 'createdAt',
  sortOrder = 'DESC',
  title = '최신글',
  showBoardName = false,
  className = '',
}: LatestPostsProps) {
  const request: LatestPostsRequest = {
    boardIds,
    size,
    sortField,
    sortOrder,
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ['latestPosts', boardIds, size, sortField, sortOrder],
    queryFn: () => boardApi.getLatestPosts(request),
    staleTime: 1000 * 60 * 5,
    enabled: boardIds.length > 0,
  })

  const posts = data?.data ?? []

  if (isLoading) {
    return (
      <div className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4 ${className}`}>
        {title && (
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[var(--color-text)]">
            <FileText className="h-5 w-5 text-[var(--color-primary)]" />
            {title}
          </h3>
        )}
        <div className="flex items-center justify-center py-8 text-[var(--color-text-dim)]">
          <Loader2 className="h-6 w-6 animate-spin text-[var(--color-primary)]" />
          <span className="ml-2">로딩 중...</span>
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4 ${className}`}>
        {title && (
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[var(--color-text)]">
            <FileText className="h-5 w-5 text-[var(--color-primary)]" />
            {title}
          </h3>
        )}
        <p className="py-4 text-center text-[var(--color-text-dim)]">최신글을 불러올 수 없습니다.</p>
      </div>
    )
  }

  return (
    <div className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4 ${className}`}>
      {title && (
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[var(--color-text)]">
          <FileText className="h-5 w-5 text-[var(--color-primary)]" />
          {title}
        </h3>
      )}
      {posts.length === 0 ? (
        <p className="py-4 text-center text-[var(--color-text-dim)]">게시글이 없습니다.</p>
      ) : (
        <ul className="space-y-2">
          {posts.map((post) => (
            <li key={post.id}>
              <Link
                to={`/site/board/${post.boardCode ?? post.boardId}/post/${post.id}`}
                className="group flex items-center justify-between rounded-lg border border-transparent p-3 transition-all hover:border-[var(--color-border)] hover:bg-[var(--color-bg-card)]"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  {showBoardName && post.boardName && (
                    <span className="shrink-0 rounded bg-[var(--color-primary-light)] px-2 py-0.5 text-xs font-medium text-[var(--color-primary)]">
                      {post.boardName}
                    </span>
                  )}
                  <span className="truncate text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)] transition-colors">
                    {post.title}
                  </span>
                  {post.commentCount != null && post.commentCount > 0 && (
                    <span className="flex shrink-0 items-center gap-1 text-xs text-[var(--color-warning)]">
                      <MessageSquare className="h-3 w-3" />
                      {post.commentCount}
                    </span>
                  )}
                </div>
                <span className="ml-4 shrink-0 text-xs text-[var(--color-text-dim)]">
                  {formatDate(post.createdAt)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
