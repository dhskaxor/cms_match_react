import { useState } from 'react'
import type { Popup } from '../../types/popup'
import { sanitizeHtml } from '../../utils/sanitizer'

interface PopupItemProps {
  popup: Popup
  index: number
  onClose: (popup: Popup, closeToday: boolean) => void
}

/**
 * 개별 팝업 아이템 (LAYER/MODAL)
 * 테마(data-theme)에 따라 색상이 자동 전환됩니다.
 */
export function PopupItem({ popup, index, onClose }: PopupItemProps) {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  const width = popup.width ?? 400
  const height = popup.height ?? 300
  const isModal = popup.popupType === 'MODAL'

  const posX = popup.posX ?? 50 + index * 30
  const posY = popup.posY ?? 50 + index * 30

  const handleClose = (closeToday: boolean) => {
    setVisible(false)
    onClose(popup, closeToday)
  }

  const handleLinkClick = () => {
    if (popup.linkUrl) {
      window.open(popup.linkUrl, popup.linkTarget ?? '_self')
    }
  }

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div
          className="relative flex flex-col overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] shadow-[var(--shadow-lg)]"
          style={{ width, maxHeight: height }}
        >
          <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 py-2">
            <h3 className="font-medium text-[var(--color-text)]">{popup.popupName}</h3>
            <button
              type="button"
              onClick={() => handleClose(false)}
              className="text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              aria-label="닫기"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div
            className="flex-1 overflow-auto p-4"
            onClick={popup.linkUrl ? handleLinkClick : undefined}
            style={{ cursor: popup.linkUrl ? 'pointer' : 'default' }}
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(popup.content ?? '') }}
          />

          <div className="flex items-center justify-end gap-2 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 py-2">
            {popup.isTodayCloseEnabled && (
              <button
                type="button"
                onClick={() => handleClose(true)}
                className="rounded px-3 py-1 text-sm text-[var(--color-text-muted)] hover:bg-[var(--color-bg-elevated)]"
              >
                오늘 하루 보지 않기
              </button>
            )}
            <button
              type="button"
              onClick={() => handleClose(false)}
              className="btn-primary rounded px-3 py-1 text-sm"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="fixed z-40 flex flex-col overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] shadow-[var(--shadow-lg)]"
      style={{ width, maxHeight: height, left: posX, top: posY }}
    >
      <div className="flex cursor-move items-center justify-between bg-[var(--color-bg-elevated)] px-3 py-2">
        <span className="text-sm font-medium text-[var(--color-text)]">{popup.popupName}</span>
        <button
          type="button"
          onClick={() => handleClose(false)}
          className="text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
          aria-label="닫기"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div
        className="flex-1 overflow-auto p-3"
        onClick={popup.linkUrl ? handleLinkClick : undefined}
        style={{ cursor: popup.linkUrl ? 'pointer' : 'default' }}
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(popup.content ?? '') }}
      />

      <div className="flex items-center justify-end gap-2 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 py-2">
        {popup.isTodayCloseEnabled && (
          <button
            type="button"
            onClick={() => handleClose(true)}
            className="text-xs text-[var(--color-text-dim)] hover:text-[var(--color-text)]"
          >
            오늘 하루 보지 않기
          </button>
        )}
        <button
          type="button"
          onClick={() => handleClose(false)}
          className="rounded bg-[var(--color-bg-elevated)] px-2 py-1 text-xs text-[var(--color-text)] hover:bg-[var(--color-border)]"
        >
          닫기
        </button>
      </div>
    </div>
  )
}
