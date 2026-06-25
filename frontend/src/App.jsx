import { Link, Route, Routes } from 'react-router-dom'
import ArticleList from './routes/ArticleList'
import ArticleDetail from './routes/ArticleDetail'
import './App.css'

const drupalBaseUrl = (import.meta.env.VITE_DRUPAL_URL ?? 'http://localhost:8888').replace(/\/$/, '')

function App() {
  return (
    <div className="app-shell">
      <div className="announcement-bar">
        <p>
          CMS em Drupal. Frontend em React. Experiencia editorial redesenhada com uma linguagem visual inspirada na
          Apple.
        </p>
      </div>

      <header className="global-header">
        <nav className="global-nav">
          <Link to="/" className="brand-lockup" aria-label="Ir para a homepage">
            <span className="brand-glyph">●</span>
            <span className="brand-wordmark">Jornal</span>
          </Link>

          <div className="nav-links">
            <Link to="/" className="nav-link">Inicio</Link>
            <a href="#destaques" className="nav-link">Destaques</a>
            <a href="#ultimas" className="nav-link">Ultimas</a>
            <a href={`${drupalBaseUrl}/api/news`} target="_blank" rel="noreferrer" className="nav-link">API</a>
            <a href={`${drupalBaseUrl}/editorial`} target="_blank" rel="noreferrer" className="nav-link">Editorial</a>
            <a href={`${drupalBaseUrl}/user/login`} target="_blank" rel="noreferrer" className="nav-link nav-link-admin">
              Drupal Admin
            </a>
          </div>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<ArticleList />} />
          <Route path="/articles/:id" element={<ArticleDetail />} />
        </Routes>
      </main>

      <footer className="global-footer">
        <div className="footer-inner">
          <p>
            Frontend editorial desenhado para consumir <code>/api/news</code> com presentacao premium, blocos modulares
            e detalhe optimizado para leitura.
          </p>
          <div className="footer-links">
            <a href={`${drupalBaseUrl}/api/news`} target="_blank" rel="noreferrer">Webservice</a>
            <a href={`${drupalBaseUrl}/editorial`} target="_blank" rel="noreferrer">Backoffice</a>
            <a href={`${drupalBaseUrl}`} target="_blank" rel="noreferrer">Drupal</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
