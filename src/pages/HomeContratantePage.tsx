import { Link } from 'react-router-dom'
import '../styles/homeContratante.css'

export default function HomeContratantePage() {
  return (
    <div className="page-home-contratante">
      <div className="page">
        <header className="topbar">
          <div>
            <div className="topbar-title">Upserv</div>
            <p>Encontre serviços, profissionais ou categorias</p>
          </div>
          <a href="#" className="topbar-icon">
            <i className="fa-regular fa-bell"></i>
          </a>
        </header>

        <section className="search-panel">
          <div className="search-box">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input type="search" placeholder="O que você precisa hoje?" />
          </div>
          <button className="filter-btn" type="button">
            <i className="fa-solid fa-sliders"></i>
          </button>
        </section>

        <section className="chips-row">
          <button className="chip active" type="button">
            Tudo
          </button>
          <button className="chip" type="button">
            Limpeza
          </button>
          <button className="chip" type="button">
            Reparos
          </button>
          <button className="chip" type="button">
            Elétrica
          </button>
          <button className="chip" type="button">
            Design
          </button>
        </section>

        <section className="section-header">
          <h2>Destaques</h2>
          <a href="#">Ver todos</a>
        </section>

        <article className="feature-card">
          <div className="feature-label">Top Rated</div>
          <div
            className="feature-image"
            style={{
              backgroundImage:
                "url('https://images.pexels.com/photos/4393911/pexels-photo-4393911.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=260')",
            }}
          />
          <div className="feature-content">
            <h3>Limpeza Residencial Premium</h3>
            <p>
              Equipe especializada em higienização, organização e finalização de ambientes
              residenciais.
            </p>
          </div>
          <div className="feature-users">
            <div className="user-card">
              <img src="https://i.pravatar.cc/50?img=47" alt="Marco Silva" />
              <div>
                <strong>Marco Silva</strong>
                <small>4.9 • 120</small>
              </div>
            </div>
            <div className="user-card">
              <img src="https://i.pravatar.cc/50?img=32" alt="Ana Luiza" />
              <div>
                <strong>Ana Luiza</strong>
                <small>5.0 • 98</small>
              </div>
            </div>
          </div>
        </article>

        <section className="section-header">
          <h2>Serviços por Categoria</h2>
          <a href="#">Ver todos</a>
        </section>

        <div className="category-grid">
          <a href="#" className="category-card">
            <i className="fa-solid fa-water"></i>
            <span>Hidráulica</span>
          </a>
          <a href="#" className="category-card">
            <i className="fa-solid fa-bolt"></i>
            <span>Elétrica</span>
          </a>
          <a href="#" className="category-card">
            <i className="fa-solid fa-paint-roller"></i>
            <span>Pintura</span>
          </a>
          <a href="#" className="category-card">
            <i className="fa-solid fa-seedling"></i>
            <span>Jardinagem</span>
          </a>
        </div>

        <section className="section-header small">
          <h2>Minhas Solicitações</h2>
          <a href="#">Ver todos</a>
        </section>

        <div className="request-card">
          <div>
            <span className="request-status">Em andamento</span>
            <h3>Manutenção de Ar-condicionado</h3>
            <p>Hoje às 16:00 • Casa de Paula</p>
          </div>
          <a href="#" className="request-link">
            Ver detalhes
          </a>
        </div>

        <nav className="bottom-nav">
          <Link className="active" to="/home-contratante">
            <i className="fa-solid fa-house"></i>
            <span>Home</span>
          </Link>
          <Link to="/trabalhos">
            <i className="fa-solid fa-search"></i>
            <span>Buscar</span>
          </Link>
          <Link to="/servicos">
            <i className="fa-solid fa-screwdriver-wrench"></i>
            <span>Serviços</span>
          </Link>
          <Link to="/perfil-contratante">
            <i className="fa-solid fa-user"></i>
            <span>Perfil</span>
          </Link>
        </nav>
      </div>
    </div>
  )
}
