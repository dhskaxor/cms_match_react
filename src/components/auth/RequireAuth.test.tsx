/**
 * RequireAuth 컴포넌트 테스트
 */
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { RequireAuth } from './RequireAuth'

// AuthContext mock
const mockUseAuth = vi.fn()
vi.mock('../../contexts/AuthContext', () => ({
  useAuth: () => mockUseAuth(),
}))

function TestWrapper({ children }: { children: React.ReactNode }) {
  return (
    <MemoryRouter initialEntries={['/protected']}>
      <Routes>
        <Route path="/protected" element={children} />
        <Route path="/site/auth/login" element={<div>로그인 페이지</div>} />
      </Routes>
    </MemoryRouter>
  )
}

describe('RequireAuth', () => {
  it('로딩 중일 때 인증 확인 메시지 표시', () => {
    mockUseAuth.mockReturnValue({ isAuthenticated: false, isLoading: true })
    render(
      <TestWrapper>
        <RequireAuth>
          <div>보호된 콘텐츠</div>
        </RequireAuth>
      </TestWrapper>
    )
    expect(screen.getByText('인증 확인 중…')).toBeInTheDocument()
    expect(screen.queryByText('보호된 콘텐츠')).not.toBeInTheDocument()
  })

  it('미인증 시 로그인 페이지로 리다이렉트', () => {
    mockUseAuth.mockReturnValue({ isAuthenticated: false, isLoading: false })
    render(
      <MemoryRouter initialEntries={['/protected']}>
        <Routes>
          <Route path="/protected" element={
            <RequireAuth>
              <div>보호된 콘텐츠</div>
            </RequireAuth>
          } />
          <Route path="/site/auth/login" element={<div>로그인 페이지</div>} />
        </Routes>
      </MemoryRouter>
    )
    expect(screen.getByText('로그인 페이지')).toBeInTheDocument()
  })

  it('인증 시 children 렌더링', () => {
    mockUseAuth.mockReturnValue({ isAuthenticated: true, isLoading: false })
    render(
      <TestWrapper>
        <RequireAuth>
          <div>보호된 콘텐츠</div>
        </RequireAuth>
      </TestWrapper>
    )
    expect(screen.getByText('보호된 콘텐츠')).toBeInTheDocument()
  })
})
