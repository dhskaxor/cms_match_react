/**
 * AuthContext 테스트
 */
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AuthProvider } from './AuthContext'

vi.mock('../../apis/authApi', () => ({
  authApi: {
    getMe: vi.fn().mockRejectedValue(new Error('unauthorized')),
  },
}))

describe('AuthProvider', () => {
  it('children 렌더링', () => {
    render(
      <AuthProvider>
        <div>테스트</div>
      </AuthProvider>
    )
    expect(screen.getByText('테스트')).toBeInTheDocument()
  })
})
