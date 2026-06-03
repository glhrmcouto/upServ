import { useNavigate, Link } from 'react-router-dom'
import '../styles/perfilContratante.css'

export default function PerfilContratantePage() {
  const navigate = useNavigate()

  return (
    <div className="page-perfil-contratante">
      <div className="container">
        <header>
          <button type="button" className="back-link" onClick={() => navigate(-1)}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <div className="logo">
            <i className="fa-solid fa-screwdriver-wrench"></i>
            Upserv
          </div>
          <i className="fa-regular fa-bell"></i>
        </header>

        <div className="profile-card">
          <div className="avatar">
            <img src="https://i.pravatar.cc/200" alt="Arthur" />
            <span className="online" />
          </div>
          <h2>Arthur</h2>
          <div className="badge">CONTRATANTE VERIFICADO</div>
        </div>

        <div className="stats">
          <div className="card">
            <i className="fa-solid fa-cart-shopping"></i>
            <h3>42</h3>
            <p>Pedidos Realizados</p>
          </div>
          <div className="card">
            <i className="fa-solid fa-star"></i>
            <h3>4.9</h3>
            <p>Avaliação Média</p>
          </div>
        </div>

        <div className="rewards">
          <div>
            <small>MEMBRO PRO</small>
            <h4>Upserv Rewards</h4>
            <p>Próximo resgate em 150 pts</p>
          </div>
          <div className="progress">85%</div>
        </div>

        <div className="section-title">
          <span>Pedidos Ativos</span>
          <a href="#">Ver todos</a>
        </div>

        <div className="service-card">
          <div className="service-header">
            <h4>Manutenção Elétrica</h4>
            <span className="status blue">EM PROCESSO</span>
          </div>
          <p>Residencial • São Paulo</p>
          <div className="worker">
            <img src="https://i.pravatar.cc/50?img=12" alt="Roberto Silva" />
            <div>
              <strong>Profissional</strong>
              <small>Roberto Silva</small>
            </div>
          </div>
        </div>

        <div className="service-card">
          <div className="service-header">
            <h4>Limpeza Pós-Obra</h4>
            <span className="status orange">AGENDADO</span>
          </div>
          <p>Comercial • Pinheiros</p>
          <div className="worker">
            <img src="https://i.pravatar.cc/50?img=15" alt="Juliana Costa" />
            <div>
              <strong>Profissional</strong>
              <small>Juliana Costa</small>
            </div>
          </div>
        </div>

        <div className="menu">
          <a href="#">
            <i className="fa-solid fa-gear"></i>
            Configurações
            <i className="fa-solid fa-chevron-right"></i>
          </a>
          <a href="#">
            <i className="fa-solid fa-location-dot"></i>
            Endereços Salvos
            <i className="fa-solid fa-chevron-right"></i>
          </a>
          <a href="#">
            <i className="fa-solid fa-credit-card"></i>
            Métodos de Pagamento
            <i className="fa-solid fa-chevron-right"></i>
          </a>
          <a href="#">
            <i className="fa-solid fa-circle-question"></i>
            Ajuda
            <i className="fa-solid fa-chevron-right"></i>
          </a>
        </div>

        <button type="button" className="logout" onClick={() => {
          localStorage.removeItem('authenticated')
          navigate('/login')
        }}>
          <i className="fa-solid fa-arrow-right-from-bracket"></i>
          SAIR DA CONTA
        </button>

        <nav className="bottom-nav">
          <Link to="/home-contratante">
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
          <Link className="active" to="/perfil-contratante">
            <i className="fa-solid fa-user"></i>
            <span>Perfil</span>
          </Link>
        </nav>
      </div>
    </div>
  )
}
