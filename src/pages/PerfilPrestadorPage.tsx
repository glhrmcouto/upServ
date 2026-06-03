import { useNavigate, Link } from 'react-router-dom'
import '../styles/perfilPrestador.css'

export default function PerfilPrestadorPage() {
  const navigate = useNavigate()

  return (
    <div className="page-perfil-prestador">
      <div className="container profile-screen">
        <header className="profile-header">
          <button type="button" className="back-link" onClick={() => navigate('/escolha-perfil')}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <span>Perfil</span>
          <div className="header-avatar">
            <img src="https://i.pravatar.cc/200" alt="Guilherme" />
          </div>
        </header>

        <section className="profile-card wide-card">
          <div className="avatar-large">
            <img src="https://i.pravatar.cc/200" alt="Guilherme" />
            <button className="camera-button" type="button">
              <i className="fa-solid fa-camera"></i>
            </button>
          </div>
          <h1>Guilherme</h1>
          <div className="profile-meta">
            <span className="rating">
              <i className="fa-solid fa-star"></i> 4.9
            </span>
            <span className="reviews">+120 avaliações</span>
          </div>
          <div className="profile-actions">
            <button type="button" className="edit-btn">Editar Perfil</button>
            <button type="button" className="icon-btn">
              <i className="fa-solid fa-share-nodes"></i>
            </button>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <small>Jobs completos</small>
            <strong>482</strong>
          </div>
          <div className="stat-card">
            <small>Resposta</small>
            <strong>15 min</strong>
          </div>
          <div className="stat-card">
            <small>Satisfação</small>
            <strong>99.2%</strong>
          </div>
        </section>

        <section className="about-card">
          <h2>Sobre mim</h2>
          <p>
            Profissional dedicado com mais de 8 anos de experiência em soluções residenciais de alto padrão.
            Especializado em integração de casas inteligentes, trabalhos elétricos de precisão e projetos de sistemas
            sustentáveis.
          </p>
          <p>Comprometido em entregar excelência e precisão técnica em cada projeto.</p>
        </section>

        <section className="services-section">
          <div className="section-row">
            <h2>Serviços oferecidos</h2>
            <a href="#">Ver tudo</a>
          </div>
          <div className="service-item">
            <div>
              <strong>Casa inteligente</strong>
              <small>Automação e segurança</small>
            </div>
            <span>R$ 85</span>
          </div>
          <div className="service-item">
            <div>
              <strong>Reparos internos</strong>
              <small>Elétrica e conserto</small>
            </div>
            <span>R$ 120</span>
          </div>
        </section>

        <section className="portfolio-card">
          <div className="section-row">
            <h2>Portfólio</h2>
            <a href="#">Ver todos</a>
          </div>
          <div className="portfolio-grid">
            <img
              src="https://images.pexels.com/photos/1061585/pexels-photo-1061585.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=280"
              alt="Portfólio 1"
            />
            <img
              src="https://images.pexels.com/photos/159197/soldering-electronics-engineer-electronic-technician-159197.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=280"
              alt="Portfólio 2"
            />
            <div className="portfolio-more">+12</div>
          </div>
        </section>

        <nav className="bottom-nav profile-nav">
          <a href="#">
            <i className="fa-solid fa-house"></i>
            <span>Home</span>
          </a>
          <a href="#">
            <i className="fa-solid fa-search"></i>
            <span>Buscar</span>
          </a>
          <Link to="/servicos">
            <i className="fa-solid fa-screwdriver-wrench"></i>
            <span>Serviços</span>
          </Link>
          <Link className="active" to="/perfil-prestador">
            <i className="fa-solid fa-user"></i>
            <span>Perfil</span>
          </Link>
        </nav>
      </div>
    </div>
  )
}
