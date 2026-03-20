/** 게시판 권한 정보 */
export interface BoardPermission {
  id: number
  roleId: number
  roleCode: string
  roleName?: string
  canCreate: boolean
  canRead: boolean
  canUpdate: boolean
  canDelete: boolean
}

export interface Board {
  id: number
  boardCode: string
  boardName: string
  groupId?: number
  groupName?: string
  useComment?: boolean
  useFile?: boolean
  maxFileCount?: number
  useSecret?: boolean
  pageSize?: number
  templateCode?: string
  useEditor?: boolean
  permissions?: BoardPermission[]
}

export interface BoardPost {
  id: number
  boardId: number
  title: string
  content?: string
  writerId?: number
  writerName: string
  viewCount: number
  isNotice: boolean
  isSecret: boolean
  createdAt: string
}

export interface PostCreateRequest {
  title: string
  content?: string
  isNotice?: boolean
  isSecret?: boolean
  attachedFileIds?: number[]
}

/** 첨부파일 정보 */
export interface FileInfo {
  id: number
  refType?: string
  refId?: number
  originalName: string
  fileSize?: number
  mimeType?: string
  createdAt?: string
  downloadUrl?: string
}

/** 최신글 조회 요청 */
export interface LatestPostsRequest {
  boardIds: number[]
  size?: number
  sortField?: 'createdAt' | 'viewCount' | 'title'
  sortOrder?: 'ASC' | 'DESC'
}

/** 최신글 응답 (게시판 정보 포함) */
export interface LatestPost extends BoardPost {
  boardCode?: string
  boardName?: string
  commentCount?: number
  fileCount?: number
}
