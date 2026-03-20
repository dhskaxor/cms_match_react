/**
 * PostFormPage 컴포넌트 테스트
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { PostFormPage } from './PostFormPage'

// API mock
vi.mock('../../apis/boardApi', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../apis/boardApi')>()
  return {
    ...actual,
    boardApi: {
      getBoard: vi.fn().mockResolvedValue({ success: true, data: { id: 1, boardCode: 'test', boardName: '테스트', useSecret: true } }),
      getPost: vi.fn().mockResolvedValue({ success: true, data: { id: 1, title: '기존', content: '내용', isNotice: false, isSecret: false } }),
      createPost: vi.fn().mockResolvedValue({ success: true, data: { id: 99 } }),
      updatePost: vi.fn().mockResolvedValue({ success: true, data: { id: 1 } }),
    },
  }
})

const createTestWrapper = (initialPath: string) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path="/board/:boardId/write" element={children} />
          <Route path="/board/:boardId/post/:postId/edit" element={children} />
          <Route path="/board/:boardId" element={<div>목록</div>} />
          <Route path="/board/:boardId/post/:postId" element={<div>상세</div>} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  )
}

describe('PostFormPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('글쓰기 모드에서 제목·내용 입력 필드 표시', async () => {
    render(<PostFormPage />, { wrapper: createTestWrapper('/board/1/write') })
    await waitFor(() => {
      expect(screen.getByPlaceholderText('제목을 입력하세요')).toBeInTheDocument()
    })
    expect(screen.getByPlaceholderText('내용을 입력하세요')).toBeInTheDocument()
  })

  it('등록 버튼 표시', async () => {
    render(<PostFormPage />, { wrapper: createTestWrapper('/board/1/write') })
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /등록/ })).toBeInTheDocument()
    })
  })

  it('제목 없이 제출 시 에러 표시', async () => {
    const user = userEvent.setup()
    render(<PostFormPage />, { wrapper: createTestWrapper('/board/1/write') })
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /등록/ })).toBeInTheDocument()
    })
    const submitBtn = screen.getByRole('button', { name: /등록/ })
    await user.click(submitBtn)
    await waitFor(() => {
      expect(screen.getByText('제목을 입력해 주세요.')).toBeInTheDocument()
    })
  })
})
