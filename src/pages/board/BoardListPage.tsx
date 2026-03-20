import { useState } from 'react'
import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { boardApi, getBoardPathForKey } from '../../apis/boardApi'
import { Pagination } from '../../components/common/Pagination'
import { escapeText } from '../../utils/sanitizer'
import { canCreatePost } from '../../utils/boardPermission'
import { useAuth } from '../../contexts/AuthContext'
import { formatDate } from '../../utils/format'
import { 
  LayoutGrid, 
  PenSquare, 
  Search, 
  X, 
  Pin, 
  Lock, 
  Eye,
  Calendar,
  User,
  Loader2
} from 'lucide-react'

export function BoardListPage() {
  const { boardId: boardKey } = useParams<{ boardId: string }>()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()

  const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10))
  const size = Math.max(1, Math.min(50, parseInt(searchParams.get('size') ?? '10', 10)))
  const keyword = searchParams.get('keyword') ?? ''

  const [searchInput, setSearchInput] = useState(keyword)

  const validKey = !!boardKey && boardKey.trim().length > 0

  const roleCode = isAuthenticated && user?.roleCode ? user.roleCode : 'ANONYMOUS'

  const boardQuery = useQuery({
    queryKey: ['board', boardKey],
    queryFn: () => boardApi.getBoard(boardKey!),
    enabled: validKey,
  })

  const board = boardQuery.data?.data
  const boardIdNum = board?.id ?? 0

  const postsQuery = useQuery({
    queryKey: ['board', 'posts', boardIdNum, page, size, keyword],
    queryFn: () => boardApi.getPosts(boardIdNum, { page, size, keyword: keyword || undefined }),
    enabled: validKey && boardIdNum > 0,
  })

  const boardPath = board ? getBoardPathForKey(board) : boardKey ?? ''

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (searchInput.trim()) {
      params.set('keyword', searchInput.trim())
    }
    navigate(`/site/board/${boardPath}?${params.toString()}`)
  }

  const handleClearSearch = () => {
    setSearchInput('')
    navigate(`/site/board/${boardPath}`)
  }

  if (!boardKey || !validKey) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-8 text-center text-[var(--color-text-muted)]">
        게시판 경로가 올바르지 않습니다.
      </div>
    )
  }

  const postsData = postsQuery.data?.data
  const isLoading = boardQuery.isLoading || postsQuery.isLoading
  const error = boardQuery.error || postsQuery.error

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16 text-[var(--color-text-muted)]">
        <Loader2 className="h-6 w-6 animate-spin text-[var(--color-primary)]" />
        <span className="ml-2">불러오는 중…</span>
      </div>
    )
  }

  if (error || !board) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-8 text-center text-[var(--color-text-muted)]">
        게시판을 찾을 수 없습니다.
      </div>
    )
  }

  const content = postsData?.content ?? []
  const totalElements = postsData?.totalElements ?? 0
  const totalPages = postsData?.totalPages ?? 1
  const showWriteButton = canCreatePost(board, roleCode)

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]">
            <LayoutGrid className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">{board.boardName}</h1>
        </div>
        {showWriteButton && (
          <Link
            to={`/site/board/${boardPath}/write`}
            className="btn-primary"
          >
            <PenSquare className="h-4 w-4" />
            <span>글쓰기</span>
          </Link>
        )}
      </div>

      {/* 검색 */}
      <form onSubmit={handleSearch} className="flex gap-2" role="search">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-dim)]" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="제목/내용 검색"
            className="w-full pl-10 pr-10"
            aria-label="검색어 입력"
          />
          {searchInput && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--color-text-dim)] hover:text-[var(--color-text)]"
              aria-label="검색어 지우기"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <button type="submit" className="btn-secondary">
          검색
        </button>
      </form>

      {/* 검색 결과 표시 */}
      {keyword && (
        <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
          <span>"{keyword}" 검색 결과: {totalElements}건</span>
          <button
            type="button"
            onClick={handleClearSearch}
            className="text-[var(--color-primary)] hover:underline"
          >
            전체보기
          </button>
        </div>
      )}

      {/* 데스크톱 테이블 */}
      <div className="table-container hidden sm:block">
        <table className="table">
          <thead>
            <tr>
              <th className="w-20">번호</th>
              <th>제목</th>
              <th className="w-28">작성자</th>
              <th className="w-20">조회</th>
              <th className="w-28">작성일</th>
            </tr>
          </thead>
          <tbody>
            {content.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-[var(--color-text-muted)]">
                  게시글이 없습니다.
                </td>
              </tr>
            ) : (
              content.map((post) => (
                <tr key={post.id}>
                  <td>
                    {post.isNotice ? (
                      <span className="badge-notice">
                        <Pin className="mr-1 h-3 w-3" />
                        공지
                      </span>
                    ) : (
                      <span className="text-[var(--color-text-dim)]">{post.id}</span>
                    )}
                  </td>
                  <td>
                    <Link
                      to={`/site/board/${boardPath}/post/${post.id}`}
                      className="inline-flex items-center gap-2"
                    >
                      <span>{escapeText(post.title)}</span>
                      {post.isSecret && (
                        <Lock className="h-3 w-3 text-[var(--color-text-dim)]" />
                      )}
                    </Link>
                  </td>
                  <td className="text-[var(--color-text-muted)]">
                    {escapeText(post.writerName)}
                  </td>
                  <td className="text-[var(--color-text-muted)]">
                    {post.viewCount}
                  </td>
                  <td className="text-[var(--color-text-muted)]">
                    {formatDate(post.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 모바일 카드 리스트 */}
      <div className="space-y-3 sm:hidden">
        {content.length === 0 ? (
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-8 text-center text-[var(--color-text-muted)]">
            게시글이 없습니다.
          </div>
        ) : (
          content.map((post) => (
            <Link
              key={post.id}
              to={`/site/board/${boardPath}/post/${post.id}`}
              className="list-card"
            >
              <div className="mb-2 flex items-start justify-between gap-2">
                <span className="font-medium text-[var(--color-text)]">
                  {post.isNotice && (
                    <span className="badge-notice mr-2">
                      <Pin className="mr-1 h-3 w-3" />
                      공지
                    </span>
                  )}
                  {escapeText(post.title)}
                  {post.isSecret && (
                    <Lock className="ml-1 inline h-3 w-3 text-[var(--color-text-dim)]" />
                  )}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[var(--color-text-muted)]">
                <span className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  {escapeText(post.writerName)}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDate(post.createdAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  {post.viewCount}
                </span>
              </div>
            </Link>
          ))
        )}
      </div>

      <Pagination
        basePath={`/site/board/${boardPath}`}
        page={page}
        totalPages={totalPages}
        totalElements={totalElements}
        size={size}
      />
    </div>
  )
}
