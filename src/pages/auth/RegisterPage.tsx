import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi } from '../../apis/authApi'
import type { RegisterRequest } from '../../types/auth'
import { sitePaths } from '../../app/paths'

export function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState<RegisterRequest>({
    username: '',
    password: '',
    passwordConfirm: '',
    name: '',
    email: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.username.trim()) {
      setError('아이디를 입력해 주세요.')
      return
    }
    if (form.username.length < 4 || form.username.length > 50) {
      setError('아이디는 4~50자 사이로 입력해 주세요.')
      return
    }
    if (!form.password) {
      setError('비밀번호를 입력해 주세요.')
      return
    }
    if (form.password.length < 6 || form.password.length > 12) {
      setError('비밀번호는 6~12자 사이로 입력해 주세요.')
      return
    }
    if (form.password !== form.passwordConfirm) {
      setError('비밀번호가 일치하지 않습니다.')
      return
    }
    if (!form.name.trim()) {
      setError('이름을 입력해 주세요.')
      return
    }
    if (!form.email.trim()) {
      setError('이메일을 입력해 주세요.')
      return
    }
    setLoading(true)
    try {
      const res = await authApi.register(form)
      if (res.success) {
        navigate(sitePaths.authLogin, { replace: true })
      } else {
        setError(res.error?.message ?? '회원가입에 실패했습니다.')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '회원가입에 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-[var(--color-text)]">회원가입</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label htmlFor="username">아이디</label>
          <input
            id="username"
            name="username"
            type="text"
            value={form.username}
            onChange={handleChange}
            placeholder="4~50자"
            autoComplete="username"
            disabled={loading}
          />
        </div>
        <div>
          <label htmlFor="password">비밀번호</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="6~12자"
            autoComplete="new-password"
            disabled={loading}
          />
        </div>
        <div>
          <label htmlFor="passwordConfirm">비밀번호 확인</label>
          <input
            id="passwordConfirm"
            name="passwordConfirm"
            type="password"
            value={form.passwordConfirm}
            onChange={handleChange}
            placeholder="비밀번호 다시 입력"
            autoComplete="new-password"
            disabled={loading}
          />
        </div>
        <div>
          <label htmlFor="name">이름</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="이름"
            autoComplete="name"
            disabled={loading}
          />
        </div>
        <div>
          <label htmlFor="email">이메일</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="example@email.com"
            autoComplete="email"
            disabled={loading}
          />
        </div>
        {error && (
          <p className="rounded-lg border border-[var(--color-danger)]/30 bg-[var(--color-danger)]/10 px-3 py-2 text-sm text-[var(--color-danger)]" role="alert">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full"
        >
          {loading ? '가입 중…' : '회원가입'}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-[var(--color-text-dim)]">
        이미 계정이 있으신가요?{' '}
        <Link to={sitePaths.authLogin} className="font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] hover:underline">
          로그인
        </Link>
      </p>
    </div>
  )
}
