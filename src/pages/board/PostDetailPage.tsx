import { useParams, Link, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { boardApi, getBoardPathForKey } from '../../apis/boardApi'
import { getFileDownloadUrl } from '../../apis/fileApi'
import { sanitizeHtml, escapeText } from '../../utils/sanitizer'
import { canUpdatePost, canDeletePost } from '../../utils/boardPermission'
import { useAuth } from '../../contexts/AuthContext'
import { formatDate, formatFileSize } from '../../utils/format'
import {
  ArrowLeft,
  Edit,
  Trash2,
  User,
  Calendar,
  Eye,
  Paperclip,
  Download,
  Loader2,
  FileText
} from 'lucide-react'

export function PostDetailPage() {
  const { boardId: boardKey, postId } = useParams<{ boardId: string; postId: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { user, isAuthenticated } = useAuth()
  const postIdNum = postId ? parseInt(postId, 10) : NaN
  const validKey = !!boardKey && boardKey.trim().length > 0
  const validPost = !isNaN(postIdNum) && postIdNum > 0

  const roleCode = isAuthenticated && user?.roleCode ? user.roleCode : 'ANONYMOUS'

  const boardQuery = useQuery({
    queryKey: ['board', boardKey],
    queryFn: () => boardApi.getBoard(boardKey!),
    enabled: validKey,
  })

  const board = boardQuery.data?.data
  const boardIdNum = board?.id ?? 0

  const postQuery = useQuery({
    queryKey: ['board', 'post', boardIdNum, postIdNum],
    queryFn: () => boardApi.getPost(boardIdNum, postIdNum),
    enabled: validKey && validPost && boardIdNum > 0,
  })

  const filesQuery = useQuery({
    queryKey: ['board', 'post', 'files', boardIdNum, postIdNum],
    queryFn: () => boardApi.getPostFiles(boardIdNum, postIdNum),
    enabled: validKey && validPost && boardIdNum > 0 && (board?.useFile ?? false),
  })

  const boardPath = board ? getBoardPathForKey(board) : boardKey ?? ''

  const deleteMutation = useMutation({
    mutationFn: () => boardApi.deletePost(boardIdNum, postIdNum),
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ['board', 'posts', boardIdNum] })
        navigate(`/site/board/${boardPath}`, { replace: true })
      } else {
        alert(res.error?.message ?? '삭제에 실패했습니다.')
      }
    },
    onError: (err) => {
      alert(err instanceof Error ? err.message : '삭제에 실패했습니다.')
    },
  })

  const handleDelete = () => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return
    deleteMutation.mutate()
  }

  const post = postQuery.data?.data
  const filesData = filesQuery.data?.data
  const files = Array.isArray(filesData) ? filesData : []

  const isLoading = boardQuery.isLoading || postQuery.isLoading
  const error = boardQuery.error || postQuery.error

  if (!boardKey || !postId || !validKey || !validPost) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-8 text-center text-[var(--color-text-muted)]">
        잘못된 경로입니다.
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16 text-[var(--color-text-muted)]">
        <Loader2 className="h-6 w-6 animate-spin text-[var(--color-primary)]" />
        <span className="ml-2">불러오는 중…</span>
      </div>
    )
  }

  if (error || !board || !post) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-8 text-center text-[var(--color-text-muted)]">
        게시글을 찾을 수 없습니다.
      </div>
    )
  }

  const contentHtml = post.content ? sanitizeHtml(post.content) : '<p>내용이 없습니다.</p>'

  const isOwner = isAuthenticated && user?.id != null && post.writerId === user.id
  const isAdmin = roleCode === 'ADMIN'
  const showEditButton = canUpdatePost(board, roleCode) && (isOwner || isAdmin)
  const showDeleteButton = canDeletePost(board, roleCode) && (isOwner || isAdmin)

  return (
    <article className="space-y-6">
      {/* 상단 네비게이션 */}
      <div className="flex items-center justify-between">
        <Link
          to={`/site/board/${boardPath}`}
          className="inline-flex items-center gap-2 text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>목록으로</span>
        </Link>
        <div className="flex gap-2">
          {showEditButton && (
            <Link
              to={`/site/board/${boardPath}/post/${postId}/edit`}
              className="btn-secondary text-sm"
            >
              <Edit className="h-4 w-4" />
              <span>수정</span>
            </Link>
          )}
          {showDeleteButton && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="btn-danger"
            >
              <Trash2 className="h-4 w-4" />
              <span>{deleteMutation.isPending ? '삭제 중…' : '삭제'}</span>
            </button>
          )}
        </div>
      </div>

      {/* 게시글 카드 */}
      <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        {/* 헤더 */}
        <header className="border-b border-[var(--color-border)] bg-[var(--color-bg-card)] p-6">
          <h1 className="mb-4 text-2xl font-bold text-[var(--color-text)]">
            {escapeText(post.title)}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--color-text-muted)]">
            <span className="flex items-center gap-1">
              <User className="h-4 w-4" />
              {escapeText(post.writerName)}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {formatDate(post.createdAt, true)}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              조회 {post.viewCount}
            </span>
          </div>
        </header>

        {/* 본문 */}
        <div
          className="site-prose max-w-none p-6"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />

        {/* 첨부파일 */}
        {board.useFile && files.length > 0 && (
          <div className="border-t border-[var(--color-border)] bg-[var(--color-bg-card)] p-6">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--color-text-muted)]">
              <Paperclip className="h-4 w-4" />
              첨부파일 ({files.length})
            </h3>
            <ul className="space-y-2">
              {files.map((f) => (
                <li key={f.id}>
                  <a
                    href={getFileDownloadUrl(f.id, postIdNum)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 py-2 text-sm text-[var(--color-text)] transition-all hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  >
                    <FileText className="h-4 w-4" />
                    <span>{escapeText(f.originalName)}</span>
                    {f.fileSize != null && (
                      <span className="text-[var(--color-text-dim)]">
                        ({formatFileSize(f.fileSize)})
                      </span>
                    )}
                    <Download className="h-4 w-4 text-[var(--color-primary)]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  )
}
