import { useSiteConfig } from '../features/site/useSiteConfig'
import { MapPin, Phone, Mail } from 'lucide-react'

/**
 * 연락처 페이지
 * 사이트 설정(회사 주소/전화/이메일)을 표시
 */
export function ContactPage() {
  const { siteConfig } = useSiteConfig()
  const hasAddress = siteConfig?.companyAddress && siteConfig.companyAddress.trim()
  const hasPhone = siteConfig?.companyPhone && siteConfig.companyPhone.trim()
  const hasEmail = siteConfig?.adminEmail && siteConfig.adminEmail.trim()
  const hasAny = hasAddress || hasPhone || hasEmail

  return (
    <article className="site-page site-page-contact">
      <h1 className="text-2xl font-bold text-[var(--color-text)] mb-6">연락처</h1>
      <div className="space-y-6 max-w-xl">
        {!hasAny ? (
          <p className="text-[var(--color-text-dim)]">
            연락처 정보가 등록되지 않았습니다. 관리자 사이트 설정에서 등록해 주세요.
          </p>
        ) : (
          <dl className="space-y-4">
            {hasAddress && (
              <div className="flex gap-3">
                <dt className="flex items-center gap-2 text-[var(--color-text-dim)] font-medium w-24 shrink-0">
                  <MapPin className="h-4 w-4" /> 주소
                </dt>
                <dd className="text-[var(--color-text-secondary)]">{siteConfig!.companyAddress}</dd>
              </div>
            )}
            {hasPhone && (
              <div className="flex gap-3">
                <dt className="flex items-center gap-2 text-[var(--color-text-dim)] font-medium w-24 shrink-0">
                  <Phone className="h-4 w-4" /> 전화
                </dt>
                <dd>
                  <a
                    href={`tel:${siteConfig!.companyPhone}`}
                    className="text-[var(--color-primary)] hover:text-[var(--color-primary-dark)]"
                  >
                    {siteConfig!.companyPhone}
                  </a>
                </dd>
              </div>
            )}
            {hasEmail && (
              <div className="flex gap-3">
                <dt className="flex items-center gap-2 text-[var(--color-text-dim)] font-medium w-24 shrink-0">
                  <Mail className="h-4 w-4" /> 이메일
                </dt>
                <dd>
                  <a
                    href={`mailto:${siteConfig!.adminEmail}`}
                    className="text-[var(--color-primary)] hover:text-[var(--color-primary-dark)]"
                  >
                    {siteConfig!.adminEmail}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        )}
      </div>
    </article>
  )
}
