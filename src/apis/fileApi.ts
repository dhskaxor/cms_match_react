import { config } from '../config/env'
import { request } from './httpClient'
import type { FileInfo } from '../types/board'
import type { ApiResponse } from '../types/api'

/**
 * 파일 다운로드 URL 생성
 */
export function getFileDownloadUrl(fileId: number, postId?: number): string {
  const params = postId ? `?postId=${postId}` : ''
  return `${config.apiBaseUrl}/public/files/${fileId}/download${params}`
}

/**
 * 공개 이미지 다운로드 URL 생성
 * downloadUrl이 있으면 우선 사용하고, 없으면 public image 엔드포인트로 fallback한다.
 */
export function getPublicImageUrl(fileId: number, downloadUrl?: string): string {
  const base = config.apiBaseUrl.replace(/\/api\/v1\/?$/, '')
  if (downloadUrl && downloadUrl.trim().length > 0) {
    return downloadUrl.startsWith('/') ? `${base}${downloadUrl}` : `${base}/${downloadUrl}`
  }
  return `${base}/api/v1/public/files/${fileId}/image`
}

/**
 * 게시글 첨부파일 업로드
 * 게시글 생성/수정 후 호출하여 파일을 첨부한다.
 */
export async function uploadPostFiles(
  boardId: number,
  postId: number,
  files: File[],
  maxCount?: number
) {
  const formData = new FormData()
  files.forEach((file) => formData.append('files', file))
  if (maxCount != null) {
    formData.append('maxCount', String(maxCount))
  }
  return request<FileInfo[]>('POST', `/public/boards/${boardId}/posts/${postId}/files`, {
    body: formData,
  })
}

/**
 * 게시글 첨부파일 삭제
 */
export async function deletePostFile(boardId: number, postId: number, fileId: number) {
  return request<void>('DELETE', `/public/boards/${boardId}/posts/${postId}/files/${fileId}`)
}

/**
 * 에디터 인라인 이미지 업로드 (WYSIWYG 에디터용)
 */
export async function uploadEditorImage(boardId: number, file: File, postId?: number): Promise<ApiResponse<FileInfo>> {
  const formData = new FormData()
  formData.append('file', file)
  const url = postId
    ? `/public/boards/${boardId}/files/upload/editor?postId=${postId}`
    : `/public/boards/${boardId}/files/upload/editor`
  return request<FileInfo>('POST', url, { body: formData })
}
