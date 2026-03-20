import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { publicSiteApi } from '../../apis/publicSiteApi'
import { sanitizeHtml, escapeText } from '../../utils/sanitizer'

export function StaticPage() {
  const { pageCode } = useParams<{ pageCode: string }>()

  const { data, isLoading, error } = useQuery({
    queryKey: ['page', pageCode],
    queryFn: async () => {
      if (!pageCode) throw new Error('pageCode required')
      const res = await publicSiteApi.getPage(pageCode)
      return res.data
    },
    enabled: !!pageCode,
  })

  if (!pageCode) {
    return <div className="text-[var(--color-text-dim)]">페이지 코드가 없습니다.</div>
  }
  if (isLoading) {
    return <div className="py-12 text-center text-[var(--color-text-dim)]">불러오는 중…</div>
  }
  if (error || !data) {
    return (
      <div className="py-12 text-center text-[var(--color-text-dim)]">
        페이지를 찾을 수 없습니다.
      </div>
    )
  }

  const title = escapeText(data.pageTitle) || '페이지'
  const content = data.content ? sanitizeHtml(data.content) : '<p>내용이 없습니다.</p>'

  return (
    <article className="site-page">
      <h1 className="text-2xl font-bold">{title}</h1>
      <div
        className="mt-6 prose max-w-none"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </article>
  )
}
