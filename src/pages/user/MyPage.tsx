import { useEffect, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { authApi } from '../../apis/authApi'
import { userApi } from '../../apis/userApi'
import { useAuth } from '../../contexts/AuthContext'
import { useMyReservations, useCancelReservation } from '../../features/rental'
import { ReservationStatusBadge } from '../../components/rental'
import { formatReservationRange, formatWon } from '../../utils/rental'
import { Modal } from '../../components/common'

export function MyPage() {
  const queryClient = useQueryClient()
  const { user, isAuthenticated, isLoading: authLoading, refreshUser } = useAuth()
  const [profileName, setProfileName] = useState('')
  const [profileEmail, setProfileEmail] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [newPasswordConfirm, setNewPasswordConfirm] = useState('')
  const [profileMessage, setProfileMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [passwordMessage, setPasswordMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [reservationMessage, setReservationMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [profileSaving, setProfileSaving] = useState(false)
  const [passwordSaving, setPasswordSaving] = useState(false)
  const [passwordModalOpen, setPasswordModalOpen] = useState(false)

  const meQuery = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: () => authApi.getMe(),
    enabled: isAuthenticated,
  })
  const meRes = meQuery.data
  const meLoading = meQuery.isLoading

  const isLoading = authLoading || (isAuthenticated && meLoading)
  const me = meRes?.data ?? user
  const reservationQuery = useMyReservations(isAuthenticated)
  const cancelReservation = useCancelReservation()

  useEffect(() => {
    if (!me) return
    setProfileName(me.name ?? '')
    setProfileEmail(me.email ?? '')
  }, [me])

  if (isLoading) {
    return (
      <div className="py-12 text-center text-[var(--color-text-dim)]">
        불러오는 중…
      </div>
    )
  }

  if (!me) {
    return (
      <div className="py-12 text-center text-[var(--color-text-dim)]">
        사용자 정보를 불러올 수 없습니다.
      </div>
    )
  }

  const reservations = reservationQuery.data?.data ?? []
  const reservationLoading = reservationQuery.isLoading
  const reservationError = reservationQuery.error
  const canCancel = (status: string) => status === 'REQUESTED' || status === 'CONFIRMED'

  const handleSaveProfile = async () => {
    setProfileMessage(null)
    if (!profileName.trim()) {
      setProfileMessage({ type: 'error', text: '이름을 입력해주세요.' })
      return
    }
    setProfileSaving(true)
    try {
      await userApi.updateMyProfile({ name: profileName.trim(), email: profileEmail.trim() })
      await refreshUser()
      await queryClient.invalidateQueries({ queryKey: ['auth', 'me'] })
      setProfileMessage({ type: 'success', text: '저장되었습니다.' })
    } catch (error) {
      setProfileMessage({
        type: 'error',
        text: error instanceof Error ? error.message : '저장에 실패했습니다.',
      })
    } finally {
      setProfileSaving(false)
    }
  }

  const handleChangePassword = async () => {
    setPasswordMessage(null)
    if (!currentPassword || !newPassword || !newPasswordConfirm) {
      setPasswordMessage({ type: 'error', text: '필수 항목을 모두 입력해주세요.' })
      return
    }
    setPasswordSaving(true)
    try {
      await userApi.changeMyPassword({
        currentPassword,
        newPassword,
        newPasswordConfirm,
      })
      setPasswordMessage({ type: 'success', text: '비밀번호가 변경되었습니다.' })
      setCurrentPassword('')
      setNewPassword('')
      setNewPasswordConfirm('')
      setPasswordModalOpen(false)
    } catch (error) {
      setPasswordMessage({
        type: 'error',
        text: error instanceof Error ? error.message : '비밀번호 변경에 실패했습니다.',
      })
    } finally {
      setPasswordSaving(false)
    }
  }

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold">내 정보</h1>

      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4 sm:p-6 space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-[var(--color-text)]">프로필</h2>
          <p className="text-sm text-[var(--color-text-muted)]">아이디는 수정할 수 없으며, 이름/이메일만 변경할 수 있습니다.</p>
        </div>
        <FeedbackMessage message={profileMessage} />
        <div className="space-y-4">
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
            <label htmlFor="my-username">아이디</label>
            <input id="my-username" value={me.username} readOnly />
            <p className="mt-2 text-xs text-[var(--color-text-dim)]">회원가입 시 사용한 아이디입니다.</p>
          </div>
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
            <label htmlFor="my-name">이름</label>
            <input
              id="my-name"
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              placeholder="이름을 입력해주세요."
            />
          </div>
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
            <label htmlFor="my-email">이메일</label>
            <input
              id="my-email"
              value={profileEmail}
              onChange={(e) => setProfileEmail(e.target.value)}
              placeholder="example@email.com"
            />
          </div>
          <div className="flex items-center justify-end">
            <button type="button" className="btn-primary" disabled={profileSaving} onClick={handleSaveProfile}>
              {profileSaving ? '저장 중…' : '저장'}
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4 sm:p-6 space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-[var(--color-text)]">비밀번호 변경</h2>
          <p className="text-sm text-[var(--color-text-muted)]">팝업에서 현재 비밀번호를 확인한 뒤 새 비밀번호로 변경합니다.</p>
        </div>
        <FeedbackMessage message={passwordMessage} />
        <div className="flex items-center justify-end">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setPasswordMessage(null)
              setCurrentPassword('')
              setNewPassword('')
              setNewPasswordConfirm('')
              setPasswordModalOpen(true)
            }}
          >
            비밀번호 변경 열기
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4 sm:p-6">
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-[var(--color-text)]">나의 예약</h2>
          <p className="text-sm text-[var(--color-text-muted)]">요청/확정된 예약을 확인하고 취소할 수 있습니다.</p>
        </div>
        <FeedbackMessage message={reservationMessage} className="mb-4" />

        {reservationLoading && (
          <div className="py-8 text-center text-[var(--color-text-muted)]">
            예약 목록을 불러오는 중…
          </div>
        )}

        {reservationError && !reservationLoading && (
          <div className="rounded-lg border border-[var(--color-danger)]/30 bg-[var(--color-danger)]/10 p-4 text-sm text-[var(--color-danger)]">
            예약 목록을 불러올 수 없습니다.
          </div>
        )}

        {!reservationLoading && !reservationError && reservations.length === 0 && (
          <div className="py-8 text-center text-[var(--color-text-muted)]">예약 내역이 없습니다.</div>
        )}

        {!reservationLoading && !reservationError && reservations.length > 0 && (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th className="w-32">상태</th>
                  <th>예약 시간</th>
                  <th className="w-32 text-right">금액</th>
                  <th className="w-28 text-right">작업</th>
                </tr>
              </thead>
              <tbody>
                {reservations.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <ReservationStatusBadge status={item.status} />
                    </td>
                    <td>{formatReservationRange(item.start, item.end)}</td>
                    <td className="text-right">{formatWon(item.totalPrice)}</td>
                    <td className="text-right">
                      {canCancel(item.status) ? (
                        <button
                          type="button"
                          className="btn-danger"
                          disabled={cancelReservation.isPending}
                          onClick={async () => {
                            if (!window.confirm('예약을 취소하시겠습니까?')) return
                            setReservationMessage(null)
                            try {
                              await cancelReservation.mutateAsync(item.id)
                              setReservationMessage({ type: 'success', text: '예약이 취소되었습니다.' })
                            } catch (error) {
                              setReservationMessage({
                                type: 'error',
                                text: error instanceof Error ? error.message : '예약 취소에 실패했습니다.',
                              })
                            }
                          }}
                        >
                          취소
                        </button>
                      ) : (
                        <span className="text-sm text-[var(--color-text-muted)]">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        open={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
        title="비밀번호 변경"
        width="max-w-xl"
        footer={
          <>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setPasswordModalOpen(false)}
              disabled={passwordSaving}
            >
              닫기
            </button>
            <button type="button" className="btn-primary" disabled={passwordSaving} onClick={handleChangePassword}>
              {passwordSaving ? '변경 중…' : '변경'}
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <FeedbackMessage message={passwordMessage} />
          <div>
            <label htmlFor="my-current-password">현재 비밀번호</label>
            <input
              id="my-current-password"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="현재 비밀번호"
            />
          </div>
          <div>
            <label htmlFor="my-new-password">새 비밀번호</label>
            <input
              id="my-new-password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="새 비밀번호 (6~12자)"
            />
          </div>
          <div>
            <label htmlFor="my-new-password-confirm">새 비밀번호 확인</label>
            <input
              id="my-new-password-confirm"
              type="password"
              value={newPasswordConfirm}
              onChange={(e) => setNewPasswordConfirm(e.target.value)}
              placeholder="새 비밀번호 확인"
            />
          </div>
        </div>
      </Modal>
    </div>
  )
}

function FeedbackMessage({
  message,
  className = '',
}: {
  message: { type: 'success' | 'error'; text: string } | null
  className?: string
}) {
  if (!message) return null
  return (
    <div
      className={[
        className,
        'rounded-lg border p-3 text-sm',
        message.type === 'success'
          ? 'border-[var(--color-success)]/30 bg-[var(--color-success)]/10 text-[var(--color-success)]'
          : 'border-[var(--color-danger)]/30 bg-[var(--color-danger)]/10 text-[var(--color-danger)]',
      ].join(' ')}
    >
      {message.text}
    </div>
  )
}
