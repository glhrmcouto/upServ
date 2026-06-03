import { useNavigate, Link } from 'react-router-dom'
import '../styles/servicos.css'

export default function ServicosPage() {
  const navigate = useNavigate()

  return (
    <div className="page-servicos">
      <div className="page">
        <header className="topbar">
          <button type="button" className="topbar-back" onClick={() => navigate(-1)}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <div className="topbar-title">Upserv</div>
          <div className="topbar-placeholder" />
        </header>

        <section className="hero-card">
          <div>
            <p className="hero-subtitle">Aprovações de serviço</p>
            <h1 className="hero-title">Gerencie os serviços pendentes</h1>
          </div>
        </section>

        <main className="content">
          <article className="service-card">
            <div className="service-badge">SERVIÇO NOVO</div>
            <div
              className="service-image"
              style={{
                backgroundImage:
                  "url('https://images.pexels.com/photos/374870/pexels-photo-374870.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=200')",
              }}
            />
            <div className="service-info">
              <h2>Remodelação de Cozinhas</h2>
              <p>Serviços completos de reforma, incluindo: encanamento, elétrica e marcenaria de alto padrão.</p>
            </div>
            <div className="service-meta">
              <div className="provider">
                <img src="https://i.pravatar.cc/50?img=32" alt="Fernando Silva" />
                <div>
                  <strong>Fernando Silva</strong>
                  <small>Provider</small>
                </div>
              </div>
              <div className="actions">
                <button type="button" className="btn-approve">APROVAR</button>
                <button type="button" className="btn-delete">
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>
          </article>

          <article className="service-card">
            <div className="service-badge blue">NEW SERVICE</div>
            <div
              className="service-image"
              style={{
                backgroundImage:
                  "url('https://images.pexels.com/photos/4425819/pexels-photo-4425819.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=200')",
              }}
            />
            <div className="service-info">
              <h2>Design de Jardim</h2>
              <p>Arquitetura paisagística para varandas e apartamentos pequenos na cidade.</p>
            </div>
            <div className="service-meta">
              <div className="provider">
                <img src="https://i.pravatar.cc/50?img=45" alt="Ana Júlia" />
                <div>
                  <strong>Ana Júlia</strong>
                  <small>Provider</small>
                </div>
              </div>
              <div className="actions">
                <button type="button" className="btn-approve">APROVAR</button>
                <button type="button" className="btn-delete">
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>
          </article>
        </main>

        <nav className="bottom-nav">
          <Link to="/home-contratante">
            <i className="fa-solid fa-house"></i>
            <span>Home</span>
          </Link>
          <Link to="/trabalhos">
            <i className="fa-solid fa-search"></i>
            <span>Buscar</span>
          </Link>
          <Link className="active" to="/servicos">
            <i className="fa-solid fa-screwdriver-wrench"></i>
            <span>Serviços</span>
          </Link>
          <Link to="/perfil-prestador">
            <i className="fa-solid fa-user"></i>
            <span>Perfil</span>
          </Link>
        </nav>
      </div>
    </div>
  )
}
