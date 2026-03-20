/**
 * HTML 문자열 정제 (XSS 방지)
 * cms router.js ALLOWED_TAGS와 동기화 유지. ../cms/docs/CONTEXT.md 참조.
 */
const ALLOWED_TAGS = [
  'p', 'br', 'strong', 'b', 'em', 'i', 'u', 'a', 'ul', 'ol', 'li',
  'h2', 'h3', 'h4', 'div', 'span', 'blockquote', 'pre', 'code', 'hr',
  'table', 'thead', 'tbody', 'tr', 'th', 'td', 'img',
]

function escapeAttr(s: string): string {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function sanitizeNode(node: ChildNode): string {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent ?? ''
  }
  if (node.nodeType !== Node.ELEMENT_NODE) {
    return ''
  }
  const el = node as Element
  const tag = el.tagName.toLowerCase()
  if (!ALLOWED_TAGS.includes(tag)) {
    return Array.from(node.childNodes).map(sanitizeNode).join('')
  }
  let out = '<' + tag
  if (tag === 'a') {
    const href = el.getAttribute('href')?.trim()
    if (href && !href.startsWith('javascript:')) {
      out += ' href="' + escapeAttr(href) + '"'
    }
  }
  if (tag === 'img') {
    const src = el.getAttribute('src')?.trim()
    if (src && !src.startsWith('javascript:')) {
      out += ' src="' + escapeAttr(src) + '"'
    }
  }
  out += '>'
  Array.from(node.childNodes).forEach((child) => {
    out += sanitizeNode(child)
  })
  out += '</' + tag + '>'
  return out
}

export function sanitizeHtml(html: string | null | undefined): string {
  if (html == null || typeof html !== 'string') {
    return ''
  }
  const doc = document.implementation.createHTMLDocument('')
  doc.body.innerHTML = html
  return Array.from(doc.body.childNodes).map(sanitizeNode).join('')
}

export function escapeText(s: string | null | undefined): string {
  if (s == null) return ''
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
