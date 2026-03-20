/**
 * BoardListPage 컴포넌트 테스트
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from '../../contexts/AuthContext'
import { BoardListPage } from './BoardListPage'

const mockBoard = { id: 1, boardName: '공지사항', boardCode: 'notice', permissions: [{ id: 1, roleId: 4, roleCode: 'ANONYMOUS', canCreate: true, canRead: true, canUpdate: false, canDelete: false }] }
const mockPosts = {
  content: [
    { id: 1, boardId: 1, title: '첫글', writerName: '홍길동', viewCount: 10, isNotice: false, isSecret: false, createdAt: '2025-01-01' },
  ],
  page: 1,
  size: 10,
  totalElements: 1,
  totalPages: 1,
}

vi.mock('../../apis/boardApi', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../apis/boardApi')>()
  return {
    ...actual,
    boardApi: {
      getBoard: vi.fn(),
      getPosts: vi.fn(),
    },
  }
})

const { boardApi } = await import('../../apis/boardApi')

const createWrapper = () => {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <MemoryRouter initialEntries={['/board/1']}>
          <Routes>
            <Route path="/board/:boardId" element={children} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    </QueryClientProvider>
  )
}

describe('BoardListPage', () => {
  beforeEach(() => {
    vi.mocked(boardApi.getBoard).mockResolvedValue({ success: true, data: mockBoard, error: null })
    vi.mocked(boardApi.getPosts).mockResolvedValue({ success: true, data: mockPosts, error: null })
  })

  it('게시판 제목 표시', async () => {
    render(<BoardListPage />, { wrapper: createWrapper() })
    await waitFor(() => {
      expect(screen.getByText('공지사항')).toBeInTheDocument()
    })
  })

  it('글쓰기 링크 표시', async () => {
    render(<BoardListPage />, { wrapper: createWrapper() })
    await waitFor(() => {
      expect(screen.getByRole('link', { name: '글쓰기' })).toBeInTheDocument()
    })
    expect(screen.getByRole('link', { name: '글쓰기' })).toHaveAttribute('href', '/site/board/notice/write')
  })

  it('게시글 목록 표시', async () => {
    render(<BoardListPage />, { wrapper: createWrapper() })
    await waitFor(() => {
      // 데스크톱/모바일 양쪽에 표시되므로 getAllByText 사용
      expect(screen.getAllByText('첫글').length).toBeGreaterThan(0)
    })
  })
})
