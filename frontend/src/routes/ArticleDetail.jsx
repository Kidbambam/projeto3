import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchArticle, formatArticleDate, getArticleLink, getImageUrl, getPlaceholderImage } from '../api'

function ArticleHeroImage({ src, title }) {
  const [imageSrc, setImageSrc] = useState(src || getPlaceholderImage(title))

  return (
    <img
      className="detail-image"
      src={imageSrc}
      alt={title}
      onError={() => setImageSrc(getPlaceholderImage(title))}
    />
  )
}

function ArticleDetail() {
  const { id } = useParams()
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['article', id],
    queryFn: () => fetchArticle(id),
    enabled: !!id,
  })

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.detail-reveal'))
    if (!elements.length) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.16,
        rootMargin: '0px 0px -8% 0px',
      }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [data])

  if (isLoading) {
    return <div className="status-panel">A carregar artigo...</div>
  }

  if (isError) {
    return <div className="status-panel status-panel-error">Erro ao carregar: {error.message}</div>
  }

  if (!data) {
    return <div className="status-panel">Artigo nao encontrado.</div>
  }

  const title = data.title || 'Sem titulo'
  const created = formatArticleDate(data.created)
  const nodeUrl = getArticleLink(data)
  const imageUrl = getImageUrl(data)
  const bodyHtml = data.body || '<p>Este artigo ainda nao tem corpo editorial preenchido no Drupal.</p>'

  return (
    <section className="detail-shell">
      <div className="detail-hero detail-reveal is-visible">
        <div className="detail-heading">
          <p className="section-label">Leitura</p>
          <h1>{title}</h1>
          {created ? <p className="detail-meta">{created}</p> : null}
          <div className="hero-actions">
            <Link className="button button-solid" to="/">Voltar</Link>
            <a className="button button-link" href={nodeUrl} target="_blank" rel="noreferrer">Abrir no Drupal</a>
          </div>
        </div>

        <div className="detail-visual">
          <ArticleHeroImage src={imageUrl} title={title} />
        </div>
      </div>

      <article className="article-reading-surface detail-reveal">
        <div className="article-reading-content" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      </article>
    </section>
  )
}

export default ArticleDetail
