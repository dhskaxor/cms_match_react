/**
 * Pagination 컴포넌트 테스트
 */
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Pagination } from './Pagination'

function TestWrapper({ children }: { children: React.ReactNode }) {
  return <MemoryRouter>{children}</MemoryRouter>
}

describe('Pagination', () => {
  it('총 건수 표시', () => {
    render(
      <TestWrapper>
        <Pagination basePath="/board/1" page={1} totalPages={5} totalElements={50} size={10} />
      </TestWrapper>
    )
    expect(screen.getByText('총 50건')).toBeInTheDocument()
  })

  it('첫 페이지에서 이전 버튼 미표시', () => {
    render(
      <TestWrapper>
        <Pagination basePath="/board/1" page={1} totalPages={5} totalElements={50} size={10} />
      </TestWrapper>
    )
    expect(screen.queryByText('이전')).not.toBeInTheDocument()
  })

  it('다음 버튼 표시', () => {
    render(
      <TestWrapper>
        <Pagination basePath="/board/1" page={1} totalPages={5} totalElements={50} size={10} />
      </TestWrapper>
    )
    expect(screen.getByText('다음')).toBeInTheDocument()
  })

  it('totalPages 1이면 null 반환', () => {
    const { container } = render(
      <TestWrapper>
        <Pagination basePath="/board/1" page={1} totalPages={1} totalElements={5} size={10} />
      </TestWrapper>
    )
    expect(container.querySelector('nav')).not.toBeInTheDocument()
  })
})
