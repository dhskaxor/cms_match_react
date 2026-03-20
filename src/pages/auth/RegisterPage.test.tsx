/**
 * RegisterPage 컴포넌트 테스트
 */
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { RegisterPage } from './RegisterPage'

vi.mock('../../apis/authApi', () => ({
  authApi: {
    register: vi.fn(),
  },
}))

function createWrapper() {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <MemoryRouter initialEntries={['/auth/register']}>
        <Routes>
          <Route path="/auth/register" element={children} />
        </Routes>
      </MemoryRouter>
    )
  }
}

describe('RegisterPage', () => {
  it('회원가입 제목 표시', () => {
    render(<RegisterPage />, { wrapper: createWrapper() })
    expect(screen.getByRole('heading', { name: '회원가입' })).toBeInTheDocument()
  })

  it('필수 입력 필드 표시', () => {
    render(<RegisterPage />, { wrapper: createWrapper() })
    expect(screen.getByLabelText('아이디')).toBeInTheDocument()
    expect(screen.getByLabelText('비밀번호')).toBeInTheDocument()
    expect(screen.getByLabelText('비밀번호 확인')).toBeInTheDocument()
    expect(screen.getByLabelText('이름')).toBeInTheDocument()
    expect(screen.getByLabelText('이메일')).toBeInTheDocument()
  })

  it('로그인 링크 표시', () => {
    render(<RegisterPage />, { wrapper: createWrapper() })
    expect(screen.getByRole('link', { name: '로그인' })).toBeInTheDocument()
  })
})
