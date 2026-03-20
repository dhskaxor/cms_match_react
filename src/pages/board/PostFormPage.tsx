import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Editor as ToastEditor } from '@toast-ui/react-editor'
import '@toast-ui/editor/dist/toastui-editor.css'
import { boardApi, getBoardPathForKey } from '../../apis/boardApi'
import { uploadPostFiles, deletePostFile, getFileDownloadUrl, uploadEditorImage, getPublicImageUrl } from '../../apis/fileApi'
import type { PostCreateRequest, FileInfo } from '../../types/board'
import { formatFileSize } from '../../utils/format'
import {
  PenSquare,
  Edit,
  FileText,
  Paperclip,
  Upload,
  Trash2,
  X,
  Lock,
  Pin,
  Loader2,
  AlertCircle
} from 'lucide-react'

export function PostFormPage() {
  const { boardId: boardKey, postId } = useParams<{ boardId: string; postId?: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const isEdit = !!postId

  const postIdNum = postId ? parseInt(postId, 10) : NaN
  const validKey = !!boardKey && boardKey.trim().length > 0
  const validPost = !isNaN(postIdNum) && postIdNum > 0

  const [form, setForm] = useState<PostCreateRequest>({
    title: '',
    content: '',
    isNotice: false,
    isSecret: false,
  })
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const [newFiles, setNewFiles] = useState<File[]>([])
  const [existingFiles, setExistingFiles] = useState<FileInfo[]>([])
  const [deletingFileId, setDeletingFileId] = useState<number | null>(null)
  const [uploadProgress, setUploadProgress] = useState(false)
  const [editorAttachedFileIds, setEditorAttachedFileIds] = useState<number[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const editorRef = useRef<ToastEditor>(null)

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
    enabled: validKey && validPost && isEdit && boardIdNum > 0,
  })

  const filesQuery = useQuery({
    queryKey: ['board', 'post', 'files', boardIdNum, postIdNum],
    queryFn: () => boardApi.getPostFiles(boardIdNum, postIdNum),
    enabled: validKey && validPost && isEdit && boardIdNum > 0,
  })

  const boardPath = board ? getBoardPathForKey(board) : boardKey ?? ''

  const createMutation = useMutation({
    mutationFn: (body: PostCreateRequest) => boardApi.createPost(boardIdNum, body),
    onSuccess: async (res) => {
      if (res.success && res.data) {
        const createdPostId = res.data.id
        if (newFiles.length > 0 && board?.useFile) {
          setUploadProgress(true)
          try {
            await uploadPostFiles(boardIdNum, createdPostId, newFiles, board.maxFileCount)
          } catch (err) {
            console.error('파일 업로드 오류:', err)
          }
          setUploadProgress(false)
        }
        queryClient.invalidateQueries({ queryKey: ['board', 'posts', boardIdNum] })
        navigate(`/site/board/${boardPath}/post/${createdPostId}`, { replace: true })
      } else {
        setError(res.error?.message ?? '등록에 실패했습니다.')
        setSubmitted(false)
      }
    },
    onError: (err) => {
      setError(err instanceof Error ? err.message : '등록에 실패했습니다.')
      setSubmitted(false)
    },
  })

  const updateMutation = useMutation({
    mutationFn: (body: PostCreateRequest) => boardApi.updatePost(boardIdNum, postIdNum, body),
    onSuccess: async (res) => {
      if (res.success && res.data) {
        if (newFiles.length > 0 && board?.useFile) {
          setUploadProgress(true)
          try {
            await uploadPostFiles(boardIdNum, postIdNum, newFiles, board.maxFileCount)
          } catch (err) {
            console.error('파일 업로드 오류:', err)
          }
          setUploadProgress(false)
        }
        queryClient.invalidateQueries({ queryKey: ['board', 'posts', boardIdNum] })
        queryClient.invalidateQueries({ queryKey: ['board', 'post', boardIdNum, postIdNum] })
        queryClient.invalidateQueries({ queryKey: ['board', 'post', 'files', boardIdNum, postIdNum] })
        navigate(`/site/board/${boardPath}/post/${postId}`, { replace: true })
      } else {
        setError(res.error?.message ?? '수정에 실패했습니다.')
        setSubmitted(false)
      }
    },
    onError: (err) => {
      setError(err instanceof Error ? err.message : '수정에 실패했습니다.')
      setSubmitted(false)
    },
  })

  useEffect(() => {
    if (postQuery.data?.data) {
      const post = postQuery.data.data
      setForm({
        title: post.title ?? '',
        content: post.content ?? '',
        isNotice: post.isNotice ?? false,
        isSecret: post.isSecret ?? false,
      })
    }
  }, [postQuery.data?.data])

  useEffect(() => {
    if (filesQuery.data?.data) {
      setExistingFiles(filesQuery.data.data)
    }
  }, [filesQuery.data?.data])

  const addImageBlobHook = useCallback(
    async (blob: Blob | File, callback: (url: string, altText: string) => void) => {
      if (!board) return
      try {
        const file = blob instanceof File ? blob : new File([blob], 'image', { type: blob.type })
        const response = await uploadEditorImage(boardIdNum, file, isEdit ? postIdNum : undefined)
        if (!response.success || !response.data) {
          throw new Error(response.error?.message ?? '이미지 업로드 응답이 없습니다.')
        }
        const uploadedFile = response.data
        setEditorAttachedFileIds((prev) => [...prev, uploadedFile.id])
        const url = getPublicImageUrl(uploadedFile.id, uploadedFile.downloadUrl)
        callback(url, file.name || 'image')
      } catch (err) {
        console.error('이미지 업로드 오류:', err)
        alert(err instanceof Error ? err.message : '이미지 업로드에 실패했습니다.')
      }
    },
    [board, boardIdNum, isEdit, postIdNum]
  )

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files
    if (!selected) return
    const maxCount = board?.maxFileCount ?? 5
    const currentTotal = existingFiles.length + newFiles.length
    const canAdd = Math.max(0, maxCount - currentTotal)
    if (canAdd <= 0) return
    const filesArray = Array.from(selected).slice(0, canAdd)
    if (selected.length > canAdd) {
      alert(`최대 ${maxCount}개까지 가능합니다. ${filesArray.length}개만 추가됩니다.`)
    }
    setNewFiles((prev) => [...prev, ...filesArray])
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleRemoveNewFile = (index: number) => {
    setNewFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleDeleteExistingFile = async (fileId: number) => {
    if (!window.confirm('이 파일을 삭제하시겠습니까?')) return
    setDeletingFileId(fileId)
    try {
      await deletePostFile(boardIdNum, postIdNum, fileId)
      setExistingFiles((prev) => prev.filter((f) => f.id !== fileId))
    } catch (err) {
      alert(err instanceof Error ? err.message : '파일 삭제에 실패했습니다.')
    }
    setDeletingFileId(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.title.trim()) {
      setError('제목을 입력해 주세요.')
      return
    }
    if (form.title.length > 255) {
      setError('제목은 255자 이하로 입력해 주세요.')
      return
    }
    if (submitted) return
    setSubmitted(true)
    const contentValue =
      board?.useEditor && editorRef.current?.getInstance?.()
        ? editorRef.current.getInstance().getHTML()
        : form.content
    const body: PostCreateRequest = {
      ...form,
      content: contentValue,
      attachedFileIds: !isEdit && editorAttachedFileIds.length > 0 ? editorAttachedFileIds : undefined,
    }
    if (isEdit) {
      updateMutation.mutate(body)
    } else {
      createMutation.mutate(body)
    }
  }

  const isLoading = boardQuery.isLoading || (isEdit && postQuery.isLoading)
  const isPending = createMutation.isPending || updateMutation.isPending || uploadProgress
  const post = postQuery.data?.data
  const maxFileCount = board?.maxFileCount ?? 5
  const currentFileCount = existingFiles.length + newFiles.length

  if (!boardKey || !validKey) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-8 text-center text-[var(--color-text-muted)]">
        게시판 ID가 올바르지 않습니다.
      </div>
    )
  }

  if (isEdit && (!validPost || (postQuery.isFetched && !post))) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-8 text-center text-[var(--color-text-muted)]">
        게시글을 찾을 수 없습니다.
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

  if (!board) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-8 text-center text-[var(--color-text-muted)]">
        게시판을 찾을 수 없습니다.
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* 헤더 */}
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]">
          {isEdit ? <Edit className="h-5 w-5 text-white" /> : <PenSquare className="h-5 w-5 text-white" />}
        </div>
        <h1 className="text-2xl font-bold text-[var(--color-text)]">
          {isEdit ? '글 수정' : '글쓰기'}
        </h1>
      </div>

      {/* 폼 카드 */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
          {/* 제목 */}
          <div className="border-b border-[var(--color-border)] p-6">
            <label htmlFor="title" className="mb-2 block text-sm font-medium text-[var(--color-text-secondary)]">
              제목 <span className="text-[var(--color-danger)]">*</span>
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              maxLength={255}
              placeholder="제목을 입력하세요"
              disabled={isPending}
            />
          </div>

          {/* 내용 */}
          <div className="border-b border-[var(--color-border)] p-6">
            <label htmlFor="content" className="mb-2 block text-sm font-medium text-[var(--color-text-secondary)]">
              내용
            </label>
            {board.useEditor ? (
              <div className="min-h-[350px] [&_.toastui-editor-defaultUI]:border-[var(--color-border)]">
                <ToastEditor
                  ref={editorRef}
                  initialValue={form.content || ''}
                  height="350px"
                  initialEditType="wysiwyg"
                  previewStyle="vertical"
                  placeholder="내용을 입력하세요"
                  hooks={{ addImageBlobHook }}
                  usageStatistics={false}
                />
              </div>
            ) : (
              <textarea
                id="content"
                name="content"
                value={form.content}
                onChange={handleChange}
                rows={12}
                placeholder="내용을 입력하세요"
                disabled={isPending}
              />
            )}
          </div>

          {/* 파일 첨부 */}
          {board.useFile && (
            <div className="border-b border-[var(--color-border)] p-6">
              <div className="mb-4 flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)]">
                  <Paperclip className="h-4 w-4" />
                  첨부파일
                </label>
                <span className="text-xs text-[var(--color-text-dim)]">
                  {currentFileCount}/{maxFileCount}개 (최대 3MB)
                </span>
              </div>

              {/* 기존 파일 */}
              {isEdit && existingFiles.length > 0 && (
                <div className="mb-4">
                  <p className="mb-2 text-xs text-[var(--color-text-dim)]">기존 파일</p>
                  <ul className="space-y-2">
                    {existingFiles.map((file) => (
                      <li
                        key={file.id}
                        className="flex items-center justify-between rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-2"
                      >
                        <a
                          href={getFileDownloadUrl(file.id, postIdNum)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-[var(--color-primary)] hover:underline"
                        >
                          <FileText className="h-4 w-4" />
                          {file.originalName}
                          {file.fileSize != null && (
                            <span className="text-xs text-[var(--color-text-dim)]">
                              ({formatFileSize(file.fileSize)})
                            </span>
                          )}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDeleteExistingFile(file.id)}
                          disabled={deletingFileId === file.id}
                          className="btn-ghost text-[var(--color-danger)]"
                        >
                          {deletingFileId === file.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 파일 선택 */}
              <div className="mb-4">
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={handleFileSelect}
                  disabled={isPending || currentFileCount >= maxFileCount}
                />
              </div>

              {/* 새 파일 목록 */}
              {newFiles.length > 0 && (
                <div>
                  <p className="mb-2 text-xs text-[var(--color-text-dim)]">업로드할 파일</p>
                  <ul className="space-y-2">
                    {newFiles.map((file, idx) => (
                      <li
                        key={`${file.name}-${idx}`}
                        className="flex items-center justify-between rounded-lg border border-[var(--color-primary)] border-opacity-30 bg-[var(--color-primary-light)] px-4 py-2"
                      >
                        <span className="flex items-center gap-2 text-sm text-[var(--color-text)]">
                          <Upload className="h-4 w-4 text-[var(--color-primary)]" />
                          {file.name}
                          <span className="text-xs text-[var(--color-text-dim)]">
                            ({formatFileSize(file.size)})
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveNewFile(idx)}
                          className="btn-ghost text-[var(--color-danger)]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* 옵션 */}
          <div className="flex items-center gap-6 p-6">
            {board.useSecret !== false && (
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  name="isSecret"
                  type="checkbox"
                  checked={form.isSecret}
                  onChange={handleChange}
                  disabled={isPending}
                />
                <Lock className="h-4 w-4 text-[var(--color-text-muted)]" />
                <span className="text-sm text-[var(--color-text-secondary)]">비밀글</span>
              </label>
            )}
            <label className="flex cursor-pointer items-center gap-2">
              <input
                name="isNotice"
                type="checkbox"
                checked={form.isNotice}
                onChange={handleChange}
                disabled={isPending}
              />
              <Pin className="h-4 w-4 text-[var(--color-text-muted)]" />
              <span className="text-sm text-[var(--color-text-secondary)]">공지</span>
            </label>
          </div>
        </div>

        {/* 에러 메시지 */}
        {error && (
          <div className="flex items-center gap-2 rounded-lg border border-[var(--color-danger)] border-opacity-30 bg-[var(--color-danger)] bg-opacity-10 p-4 text-sm text-[var(--color-danger)]" role="alert">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* 버튼 */}
        <div className="flex gap-3">
          <button type="submit" disabled={isPending} className="btn-primary">
            {uploadProgress ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                파일 업로드 중…
              </>
            ) : isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                처리 중…
              </>
            ) : isEdit ? (
              <>
                <Edit className="h-4 w-4" />
                수정
              </>
            ) : (
              <>
                <PenSquare className="h-4 w-4" />
                등록
              </>
            )}
          </button>
          <Link
            to={isEdit ? `/site/board/${boardPath}/post/${postId}` : `/site/board/${boardPath}`}
            className="btn-secondary"
          >
            취소
          </Link>
        </div>
      </form>
    </div>
  )
}
