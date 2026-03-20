/**
 * 날짜 포맷팅 유틸리티 함수
 * @param dateString - ISO 날짜 문자열
 * @param includeTime - 시간 포함 여부 (기본값: false)
 * @returns 포맷팅된 날짜 문자열
 */
export function formatDate(dateString: string, includeTime = false): string {
  try {
    const date = new Date(dateString)
    if (isNaN(date.getTime())) return dateString
    return includeTime
      ? date.toLocaleString('ko-KR')
      : date.toLocaleDateString('ko-KR')
  } catch {
    return dateString
  }
}

/**
 * 파일 크기 포맷팅 유틸리티 함수
 * @param bytes - 바이트 크기
 * @returns 포맷팅된 파일 크기 문자열 (B, KB, MB)
 */
export function formatFileSize(bytes?: number): string {
  if (bytes == null) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
