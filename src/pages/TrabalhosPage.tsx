import { Link } from 'react-router-dom'
import '../styles/trabalhos.css'

export default function TrabalhosPage() {
  return (
    <div className="page-trabalhos">
      <div className="page">
        <header className="topbar">
          <div className="topbar-left">
            <Link to="/home-contratante" className="topbar-back">
              <i className="fa-solid fa-arrow-left"></i>
            </Link>
            <div>
              <div className="topbar-title">Buscas</div>
              <p>Encontre oportunidades e serviços mais recentes</p>
            </div>
          </div>
          <a href="#" className="topbar-icon">
            <i className="fa-regular fa-bell"></i>
          </a>
        </header>

        <section className="search-area">
          <div className="search-box">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input type="search" placeholder="Buscar serviço" />
          </div>
          <button className="filter-btn" type="button">
            <i className="fa-solid fa-sliders"></i>
          </button>
        </section>

        <section className="chips-row">
          <button className="chip active" type="button">
            Todos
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
        </section>

        <main className="content">
          <article className="job-card urgent">
            <div className="card-header">
              <div>
                <span className="label">Urgente</span>
                <h2>Reparo elétrico residencial</h2>
              </div>
              <div className="tag">Novo</div>
            </div>
            <div className="card-body">
              <div className="price">R$ 220</div>
              <div className="meta">Zona Sul • SP</div>
            </div>
            <button type="button" className="details-btn">
              Ver detalhes
            </button>
          </article>

          <article className="job-card">
            <div className="card-header">
              <div>
                <span className="label">Popular</span>
                <h2>Limpeza pós-obra</h2>
              </div>
              <div className="tag">Novo</div>
            </div>
            <div className="card-body">
              <div className="price">R$ 160</div>
              <div className="meta">Jardins • SP</div>
            </div>
            <button type="button" className="details-btn">
              Ver detalhes
            </button>
          </article>
        </main>

        <nav className="bottom-nav">
          <Link to="/home-contratante">
            <i className="fa-solid fa-house"></i>
            <span>Home</span>
          </Link>
          <Link className="active" to="/trabalhos">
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
