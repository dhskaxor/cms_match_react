/**
 * LoginPage 컴포넌트 테스트
 */
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { LoginPage } from './LoginPage'

vi.mock('../../contexts/AuthContext', () => ({
  useAuth: vi.fn(() => ({
    isAuthenticated: false,
    login: vi.fn(),
  })),
}))

const createWrapper = () => {
  const queryClient = new QueryClient()
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={['/auth/login']}>
        <Routes>
          <Route path="/auth/login" element={children} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  )
}

describe('LoginPage', () => {
  it('로그인 제목 표시', () => {
    render(<LoginPage />, { wrapper: createWrapper() })
    expect(screen.getByRole('heading', { name: '로그인' })).toBeInTheDocument()
  })

  it('아이디·비밀번호 입력 필드 표시', () => {
    render(<LoginPage />, { wrapper: createWrapper() })
    expect(screen.getByLabelText('아이디')).toBeInTheDocument()
    expect(screen.getByLabelText('비밀번호')).toBeInTheDocument()
  })

  it('로그인 버튼 표시', () => {
    render(<LoginPage />, { wrapper: createWrapper() })
    expect(screen.getByRole('button', { name: '로그인' })).toBeInTheDocument()
  })

  it('회원가입 링크 표시', () => {
    render(<LoginPage />, { wrapper: createWrapper() })
    expect(screen.getByRole('link', { name: '회원가입' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '회원가입' })).toHaveAttribute('href', '/site/auth/register')
  })
})
