import { request } from './httpClient'
import type { Board, BoardPost, PostCreateRequest, FileInfo, LatestPostsRequest, LatestPost } from '../types/board'
import type { PageResponse } from '../types/api'
/** boardId 또는 boardCode로 게시판 조회 (숫자면 ID, 아니면 코드) */
function getBoardPath(idOrCode: string | number): string {
  const s = String(idOrCode)
  return /^\d+$/.test(s) ? `/public/boards/${s}` : `/public/boards/code/${encodeURIComponent(s)}`
}

/** URL 경로용 board 식별자 (boardCode 우선) */
export function getBoardPathForKey(board: Board): string {
  return board.boardCode || String(board.id)
}

export const boardApi = {
  /** boardId(숫자) 또는 boardCode(문자열)로 게시판 조회 */
  getBoard(idOrCode: string | number) {
    return request<Board>('GET', getBoardPath(idOrCode))
  },
  getPosts(boardId: number, params?: { page?: number; size?: number; keyword?: string }) {
    const sp = new URLSearchParams()
    if (params?.page != null) sp.set('page', String(params.page))
    if (params?.size != null) sp.set('size', String(params.size))
    if (params?.keyword) sp.set('keyword', params.keyword)
    const qs = sp.toString()
    return request<PageResponse<BoardPost>>(
      'GET',
      `/public/boards/${boardId}/posts${qs ? '?' + qs : ''}`
    )
  },
  getPost(boardId: number, postId: number) {
    return request<BoardPost>('GET', `/public/boards/${boardId}/posts/${postId}`)
  },
  createPost(boardId: number, body: PostCreateRequest) {
    return request<BoardPost>('POST', `/public/boards/${boardId}/posts`, { body })
  },
  updatePost(boardId: number, postId: number, body: PostCreateRequest) {
    return request<BoardPost>('PUT', `/public/boards/${boardId}/posts/${postId}`, { body })
  },
  deletePost(boardId: number, postId: number) {
    return request<void>('DELETE', `/public/boards/${boardId}/posts/${postId}`)
  },
  getPostFiles(boardId: number, postId: number) {
    return request<FileInfo[]>('GET', `/public/boards/${boardId}/posts/${postId}/files`)
  },

  /**
   * 최신글 목록 조회 (여러 게시판)
   * @param params 조회 파라미터 (boardIds, size, sortField, sortOrder)
   * @returns 최신글 목록
   */
  getLatestPosts(params: LatestPostsRequest) {
    const sp = new URLSearchParams()
    sp.set('boardIds', params.boardIds.join(','))
    if (params.size != null) sp.set('size', String(params.size))
    if (params.sortField) sp.set('sortField', params.sortField)
    if (params.sortOrder) sp.set('sortOrder', params.sortOrder)
    return request<LatestPost[]>('GET', `/public/posts/latest?${sp.toString()}`)
  },
}
