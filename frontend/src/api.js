import axios from 'axios'

const apiBase = import.meta.env.VITE_API_URL ?? ''
const drupalBase = import.meta.env.VITE_DRUPAL_URL ?? 'https://projeto3.ddev.site:8443'
const apiHost = apiBase.replace(/\/$/, '')
const drupalHost = drupalBase.replace(/\/$/, '')

export const client = axios.create({ baseURL: apiHost })

function stripHtml(value = '') {
  return value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

function truncateText(value = '', max = 160) {
  if (!value) return ''
  return value.length > max ? `${value.slice(0, max).trim()}...` : value
}

function normalizeImageUrl(image) {
  if (!image) return null
  return image.startsWith('http') ? image : `${drupalHost}${image}`
}

function normalizeArticle(item) {
  if (!item) return null

  if (item.attributes) {
    const bodyValue = item.attributes?.body?.value || ''
    const summary = item.attributes?.body?.summary || truncateText(stripHtml(bodyValue), 160)

    return {
      id: String(item.attributes?.drupal_internal__nid ?? item.id),
      title: item.attributes?.title || 'Sem título',
      summary,
      body: bodyValue,
      image: normalizeImageUrl(item.image),
      created: item.attributes?.created || null,
      link: item.link || `${drupalHost}/node/${item.attributes?.drupal_internal__nid ?? item.id}`,
    }
  }

  return {
    id: String(item.id),
    title: item.title || 'Sem título',
    summary: item.summary || truncateText(stripHtml(item.body || ''), 160),
    body: item.body || '',
    image: normalizeImageUrl(item.image),
    created: item.created || null,
    link: item.link || `${drupalHost}/node/${item.id}`,
  }
}

export function getImageUrl(item) {
  return item?.image || null
}

export function getPlaceholderImage(title = 'Sem imagem') {
  const label = String(title)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#1f6f78" />
          <stop offset="100%" stop-color="#2ed3b7" />
        </linearGradient>
      </defs>
      <rect width="1200" height="675" fill="#1f2230" />
      <rect x="40" y="40" width="1120" height="595" rx="28" fill="url(#g)" opacity="0.22" />
      <text x="600" y="305" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" fill="#e8edf6">Imagem indisponível</text>
      <text x="600" y="365" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="#b8c2d9">${label}</text>
    </svg>`
  )}`
}

export function getArticleExcerpt(item) {
  const summary = (item?.summary || '').trim()
  if (summary) return summary

  const bodyText = truncateText(stripHtml(item?.body || ''), 160)
  if (bodyText) return bodyText

  return 'Notícia disponível no Drupal e pronta para consumo no frontend React.'
}

export async function fetchArticles() {
  const response = await client.get('/api/news')
  const data = Array.isArray(response.data) ? response.data : response.data?.data || []

  return data.map(normalizeArticle).filter(Boolean)
}

export async function fetchArticle(id) {
  const response = await client.get(`/api/news/${id}`)
  return normalizeArticle(response.data?.data || response.data)
}

export function getArticleLink(item) {
  return item?.link || `${drupalHost}/node/${item?.id}`
}

export function formatArticleDate(value) {
  if (!value) return ''

  return new Intl.DateTimeFormat('pt-PT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(value))
}
