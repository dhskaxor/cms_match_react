import type { Board, BoardPermission } from '../types/board'

/**
 * 현재 사용자 역할에 해당하는 게시판 권한 조회
 * @param board 게시판 정보
 * @param roleCode 사용자 역할 코드 (비로그인 시 'ANONYMOUS')
 */
export function getBoardPermission(
  board: Board | undefined,
  roleCode: string
): BoardPermission | null {
  if (!board?.permissions) return null
  return board.permissions.find((p) => p.roleCode === roleCode) ?? null
}

/**
 * 글쓰기 권한 확인
 */
export function canCreatePost(board: Board | undefined, roleCode: string): boolean {
  const permission = getBoardPermission(board, roleCode)
  return permission?.canCreate === true
}

/**
 * 글 수정 권한 확인 (본인 글 여부도 고려 필요)
 */
export function canUpdatePost(board: Board | undefined, roleCode: string): boolean {
  const permission = getBoardPermission(board, roleCode)
  return permission?.canUpdate === true
}

/**
 * 글 삭제 권한 확인 (본인 글 여부도 고려 필요)
 */
export function canDeletePost(board: Board | undefined, roleCode: string): boolean {
  const permission = getBoardPermission(board, roleCode)
  return permission?.canDelete === true
}
