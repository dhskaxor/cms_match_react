/**
 * PostDetailPage 컴포넌트 테스트
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from '../../contexts/AuthContext'
import { PostDetailPage } from './PostDetailPage'

vi.mock('../../apis/boardApi', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../apis/boardApi')>()
  return {
    ...actual,
    boardApi: {
      getBoard: vi.fn().mockResolvedValue({
        success: true,
        data: {
          id: 1,
          boardCode: 'test',
          boardName: '테스트',
          useFile: false,
          permissions: [{ roleCode: 'ANONYMOUS', canCreate: false, canRead: true, canUpdate: false, canDelete: false }],
        },
      }),
      getPost: vi.fn().mockResolvedValue({ success: true, data: { id: 1, title: '제목', content: '내용', writerName: '작성자', viewCount: 0, isNotice: false, isSecret: false, createdAt: '2025-01-01' } }),
      getPostFiles: vi.fn(),
      deletePost: vi.fn().mockResolvedValue({ success: true }),
    },
  }
})

vi.mock('../../apis/fileApi', () => ({
  getFileDownloadUrl: vi.fn(() => '/files/1'),
}))

const createWrapper = () => {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <MemoryRouter initialEntries={['/board/1/post/1']}>
          <Routes>
            <Route path="/board/:boardId/post/:postId" element={children} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    </QueryClientProvider>
  )
}

describe('PostDetailPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('게시글 제목·내용 표시', async () => {
    render(<PostDetailPage />, { wrapper: createWrapper() })
    await waitFor(() => {
      expect(screen.getByText('제목')).toBeInTheDocument()
    })
    expect(screen.getByText('작성자')).toBeInTheDocument()
  })

  it('비로그인 시 수정·삭제 버튼 미표시', async () => {
    render(<PostDetailPage />, { wrapper: createWrapper() })
    await waitFor(() => {
      expect(screen.getByText('제목')).toBeInTheDocument()
    })
    // 비로그인 상태에서는 수정/삭제 버튼이 보이지 않음
    expect(screen.queryByText('수정')).not.toBeInTheDocument()
    expect(screen.queryByText('삭제')).not.toBeInTheDocument()
  })

  it('목록 링크 표시', async () => {
    render(<PostDetailPage />, { wrapper: createWrapper() })
    await waitFor(() => {
      expect(screen.getByText('목록으로')).toBeInTheDocument()
    })
  })
})
