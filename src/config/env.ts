/**
 * 환경 변수 (Vite: VITE_ 접두사 필수)
 * - Vercel 배포 시: VITE_API_BASE_URL=/api/v1 (상대 경로, vercel.json 프록시 사용)
 */
const apiBase = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8082/api/v1'
export const config = {
  apiBaseUrl: apiBase,
  siteName: import.meta.env.VITE_SITE_NAME ?? 'CMS Core User',
  /** CMS와 동일한 경로 접두사 */
  sitePath: '/site',
  /** Swagger API 문서 URL (상대 경로면 /swagger-ui.html, 절대 경로면 apiBase 기반) */
  swaggerUrl: import.meta.env.VITE_SWAGGER_URL ?? (apiBase.startsWith('/') ? '/swagger-ui.html' : apiBase.replace(/\/api\/v1\/?$/, '') + '/swagger-ui.html'),
} as const
