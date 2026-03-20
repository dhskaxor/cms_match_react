import { useState, useEffect, useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import { publicSiteApi } from '../../apis/publicSiteApi'
import { useAuth } from '../../contexts/AuthContext'
import type { Popup } from '../../types/popup'
import { PopupItem } from './PopupItem'

const POPUP_STORAGE_KEY = 'cms_popup_closed_today'

/**
 * 오늘 날짜 문자열 (YYYY-MM-DD)
 */
function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10)
}

/**
 * 오늘 닫은 팝업 ID 목록 조회
 */
function getClosedPopupIds(): number[] {
  try {
    const data = localStorage.getItem(POPUP_STORAGE_KEY)
    if (!data) return []
    const parsed = JSON.parse(data) as { date: string; ids: number[] }
    if (parsed.date !== getTodayKey()) {
      localStorage.removeItem(POPUP_STORAGE_KEY)
      return []
    }
    return parsed.ids ?? []
  } catch {
    return []
  }
}

/**
 * 오늘 하루 보지 않기 저장
 */
function saveClosedPopupId(popupId: number): void {
  const ids = getClosedPopupIds()
  if (!ids.includes(popupId)) {
    ids.push(popupId)
  }
  localStorage.setItem(POPUP_STORAGE_KEY, JSON.stringify({ date: getTodayKey(), ids }))
}

/**
 * 팝업 컨테이너 - 메인 레이아웃에서 팝업 조회 및 표시
 */
export function PopupContainer() {
  const { isAuthenticated } = useAuth()
  const [closedIds, setClosedIds] = useState<number[]>([])
  const [windowOpenedIds, setWindowOpenedIds] = useState<number[]>([])

  // 팝업 조회
  const { data } = useQuery({
    queryKey: ['popups', isAuthenticated],
    queryFn: () => publicSiteApi.getPopups('MAIN', 'ALL', isAuthenticated),
    staleTime: 1000 * 60 * 5, // 5분
  })

  // 초기 로드 시 localStorage에서 오늘 닫은 팝업 ID 불러오기
  useEffect(() => {
    setClosedIds(getClosedPopupIds())
  }, [])

  // 팝업 닫기
  const handleClose = useCallback((popup: Popup, closeToday: boolean) => {
    if (closeToday && popup.isTodayCloseEnabled) {
      saveClosedPopupId(popup.id)
    }
    setClosedIds((prev) => [...prev, popup.id])
  }, [])

  // WINDOW 타입 팝업 열기
  const handleWindowOpen = useCallback((popupId: number) => {
    setWindowOpenedIds((prev) => [...prev, popupId])
  }, [])

  const popups = data?.data ?? []

  // 표시할 팝업 필터링 (닫힌 팝업 제외)
  const visiblePopups = popups.filter((p) => !closedIds.includes(p.id))

  // WINDOW 타입 팝업은 한 번만 열기
  const windowPopups = visiblePopups.filter(
    (p) => p.popupType === 'WINDOW' && !windowOpenedIds.includes(p.id)
  )
  const layerModalPopups = visiblePopups.filter((p) => p.popupType !== 'WINDOW')

  // WINDOW 팝업 자동 열기
  useEffect(() => {
    windowPopups.forEach((popup) => {
      const width = popup.width ?? 500
      const height = popup.height ?? 400
      const left = popup.posX ?? Math.round((window.innerWidth - width) / 2)
      const top = popup.posY ?? Math.round((window.innerHeight - height) / 2)
      window.open(
        '',
        `popup_${popup.id}`,
        `width=${width},height=${height},left=${left},top=${top},scrollbars=yes`
      )?.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>${popup.popupName ?? '팝업'}</title>
          <style>
            body { margin: 0; padding: 16px; font-family: sans-serif; }
            .content { line-height: 1.6; }
            .footer { margin-top: 16px; text-align: center; }
            button { padding: 8px 16px; cursor: pointer; }
          </style>
          <script>
            var POPUP_STORAGE_KEY = '${POPUP_STORAGE_KEY}';
            function getTodayKey() {
              return new Date().toISOString().slice(0, 10);
            }
            function saveTodayClose(popupId) {
              try {
                var data = localStorage.getItem(POPUP_STORAGE_KEY);
                var today = getTodayKey();
                var ids = [];
                if (data) {
                  var parsed = JSON.parse(data);
                  if (parsed.date === today) {
                    ids = parsed.ids || [];
                  }
                }
                if (ids.indexOf(popupId) === -1) {
                  ids.push(popupId);
                }
                localStorage.setItem(POPUP_STORAGE_KEY, JSON.stringify({ date: today, ids: ids }));
              } catch (e) {}
              window.close();
            }
          </script>
        </head>
        <body>
          <div class="content">${popup.content ?? ''}</div>
          <div class="footer">
            ${popup.isTodayCloseEnabled ? `<button onclick="saveTodayClose(${popup.id})">오늘 하루 보지 않기</button>` : ''}
            <button onclick="window.close()">닫기</button>
          </div>
        </body>
        </html>
      `)
      handleWindowOpen(popup.id)
    })
  }, [windowPopups, handleWindowOpen])

  if (layerModalPopups.length === 0) return null

  return (
    <>
      {layerModalPopups.map((popup, index) => (
        <PopupItem
          key={popup.id}
          popup={popup}
          index={index}
          onClose={handleClose}
        />
      ))}
    </>
  )
}
