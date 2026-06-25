import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  fetchArticles,
  formatArticleDate,
  getArticleExcerpt,
  getArticleLink,
  getImageUrl,
  getPlaceholderImage,
} from '../api'

function ResponsiveImage({ src, title, className = '', fit = 'cover' }) {
  const [imageSrc, setImageSrc] = useState(src || getPlaceholderImage(title))

  return (
    <img
      className={className}
      src={imageSrc}
      alt={title}
      onError={() => setImageSrc(getPlaceholderImage(title))}
    />
  )
}

function StoryTile({ item, tone = 'light' }) {
  const title = item.title || 'Artigo sem titulo'
  const created = formatArticleDate(item.created)

  return (
    <article className={`story-tile story-tile-${tone} reveal-on-scroll interactive-card`.trim()}>
      <div className="story-tile-copy">
        {created ? <p className="story-meta">{created}</p> : null}
        <p className="story-kicker">{tone === 'dark' ? 'Analise' : 'Destaque'}</p>
        <h3>{title}</h3>
        <p>{getArticleExcerpt(item)}</p>
        <div className="story-actions">
          <Link className="button button-solid" to={`/articles/${item.id}`}>Saber mais</Link>
          <a className="button button-link" href={getArticleLink(item)} target="_blank" rel="noreferrer">Drupal</a>
        </div>
      </div>
      <div className="story-tile-media">
        <ResponsiveImage className="media-image" src={getImageUrl(item)} title={title} />
      </div>
    </article>
  )
}

function NewsCard({ item, index }) {
  const title = item.title || 'Artigo sem titulo'
  const created = formatArticleDate(item.created)

  return (
    <article className={`news-card news-card-${(index % 3) + 1} reveal-on-scroll interactive-card`.trim()}>
      <div className="news-card-media">
        <ResponsiveImage className="media-image" src={getImageUrl(item)} title={title} />
      </div>
      <div className="news-card-body">
        {created ? <p className="story-meta">{created}</p> : null}
        <h3>{title}</h3>
        <p>{getArticleExcerpt(item)}</p>
      </div>
      <div className="news-card-actions">
        <Link className="button button-solid" to={`/articles/${item.id}`}>Abrir</Link>
        <a className="button button-link" href={getArticleLink(item)} target="_blank" rel="noreferrer">Fonte</a>
      </div>
    </article>
  )
}

function ArticleList() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['articles'],
    queryFn: fetchArticles,
    staleTime: 1000 * 60,
  })

  const articles = data || []
  const cmsArticle = articles.find((article) =>
    String(article.title || '').toLowerCase().includes('drupal cms 2.0')
  )
  const aiArticle = articles.find((article) =>
    String(article.title || '').toLowerCase().includes('drupal ai')
  )
  const starshotArticle = articles.find((article) =>
    String(article.title || '').toLowerCase().includes('starshot')
  )
  const experienceBuilderArticle = articles.find((article) =>
    String(article.title || '').toLowerCase().includes('experience builder')
  )
  const heroArticle = starshotArticle || articles[0]
  const remainingArticles = heroArticle ? articles.filter((article) => article.id !== heroArticle.id) : articles
  const featureOne = cmsArticle && cmsArticle.id !== heroArticle?.id
    ? cmsArticle
    : remainingArticles[0]
  const featureTwo = aiArticle && aiArticle.id !== heroArticle?.id && aiArticle.id !== featureOne?.id
    ? aiArticle
    : remainingArticles.find((article) => article.id !== featureOne?.id)
  const featureThree = experienceBuilderArticle && experienceBuilderArticle.id !== heroArticle?.id && experienceBuilderArticle.id !== featureOne?.id && experienceBuilderArticle.id !== featureTwo?.id
    ? experienceBuilderArticle
    : remainingArticles.find((article) => article.id !== featureOne?.id && article.id !== featureTwo?.id)
  const moreArticles = remainingArticles.filter(
    (article) => article.id !== featureOne?.id && article.id !== featureTwo?.id && article.id !== featureThree?.id
  )
  const railArticles = moreArticles.slice(0, 3)
  const gridArticles = moreArticles.slice(3)
  const fallbackGrid = moreArticles.length > 3 ? gridArticles : moreArticles

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal-on-scroll'))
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
  }, [articles])

  if (isLoading) {
    return <div className="status-panel">A carregar noticias do Drupal...</div>
  }

  if (isError) {
    return <div className="status-panel status-panel-error">Erro ao carregar: {error.message}</div>
  }

  if (!heroArticle) {
    return <div className="status-panel">Ainda nao existem noticias publicadas.</div>
  }

  return (
    <div className="landing-shell">
      <section className="hero-stage reveal-on-scroll is-visible">
        <div className="hero-copy">
          <p className="section-label">Edicao principal</p>
          <h1>{heroArticle.title}</h1>
          <p className="hero-summary">{getArticleExcerpt(heroArticle)}</p>
          <div className="hero-actions">
            <Link className="button button-solid" to={`/articles/${heroArticle.id}`}>Ler noticia</Link>
            <a className="button button-link" href={getArticleLink(heroArticle)} target="_blank" rel="noreferrer">Abrir no Drupal</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="device device-wide">
            <ResponsiveImage className="media-image" src={getImageUrl(heroArticle)} title={heroArticle.title} />
          </div>
          <div className="device device-tall">
            <ResponsiveImage
              className="media-image"
              src={getImageUrl(featureOne || heroArticle)}
              title={(featureOne || heroArticle).title}
            />
          </div>
        </div>
      </section>

      <section className="metrics-band reveal-on-scroll" aria-label="Resumo da plataforma">
        <div className="metric-chip">
          <span className="metric-value">{articles.length}</span>
          <span className="metric-label">historias no feed</span>
        </div>
        <div className="metric-chip">
          <span className="metric-value">Drupal</span>
          <span className="metric-label">origem editorial</span>
        </div>
        <div className="metric-chip">
          <span className="metric-value">React</span>
          <span className="metric-label">experiencia publica</span>
        </div>
      </section>

      {(featureOne || featureTwo) && (
        <section id="destaques" className="feature-pair">
          {[featureOne, featureTwo].filter(Boolean).map((item, index) => (
            <StoryTile key={item.id} item={item} tone={index === 1 ? 'dark' : 'light'} />
          ))}
        </section>
      )}

      {(featureThree || railArticles.length > 0) && (
        <section className="showcase-grid">
          {featureThree ? (
            <article className="showcase-panel showcase-panel-large reveal-on-scroll">
              <div className="showcase-copy">
                <p className="section-label">Escolha do editor</p>
                <h2>{featureThree.title}</h2>
                <p>{getArticleExcerpt(featureThree)}</p>
                <div className="story-actions">
                  <Link className="button button-solid" to={`/articles/${featureThree.id}`}>Explorar</Link>
                  <a className="button button-link" href={getArticleLink(featureThree)} target="_blank" rel="noreferrer">Node</a>
                </div>
              </div>
              <div className="showcase-media">
                <ResponsiveImage className="media-image" src={getImageUrl(featureThree)} title={featureThree.title} />
              </div>
            </article>
          ) : null}

          <div className="headline-rail">
            {railArticles.map((item) => (
              <article key={item.id} className="headline-card reveal-on-scroll">
                <p className="story-meta">{formatArticleDate(item.created)}</p>
                <h3>{item.title}</h3>
                <p>{getArticleExcerpt(item)}</p>
                <Link className="text-link" to={`/articles/${item.id}`}>Continuar a ler</Link>
              </article>
            ))}
          </div>
        </section>
      )}

      <section id="ultimas" className="section-heading reveal-on-scroll">
        <p className="section-label">Feed completo</p>
        <h2>Noticias com composicao modular e ritmo visual mais proximo de uma homepage premium.</h2>
        <p>
          O conteudo continua dinamico e vem da API do Drupal, mas a interface foi reconstruida com uma hierarquia mais
          forte, espacamento amplo e blocos de impacto.
        </p>
      </section>

      <section className="news-grid">
        {(fallbackGrid.length ? fallbackGrid : articles.slice(1)).map((item, index) => (
          <NewsCard key={item.id} item={item} index={index} />
        ))}
      </section>
    </div>
  )
}

export default ArticleList
