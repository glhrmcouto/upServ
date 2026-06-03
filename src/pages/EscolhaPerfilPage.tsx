import { useNavigate } from 'react-router-dom'
import '../styles/escolhaPerfil.css'

export default function EscolhaPerfilPage() {
  const navigate = useNavigate()

  function selectPerfil(type: 'contratante' | 'prestador') {
    localStorage.setItem('selectedProfile', type)
    if (type === 'prestador') {
      navigate('/perfil-prestador')
    } else {
      navigate('/perfil-contratante')
    }
  }

  return (
    <div className="page-escolha-perfil">
      <div className="container">
        <div className="hero">
          <h1>
            Escolha sua <br />
            Jornada!
          </h1>
          <p>
            Selecione o tipo de perfil que melhor descreve sua intenção no universo Upserv.
          </p>
        </div>

        <div className="card contratante">
          <div className="icon-box">
            <i className="fa-solid fa-users"></i>
          </div>
          <h2>Sou Contratante</h2>
          <p>
            Procuro contratar especialistas verificados para meus projetos residenciais ou
            comerciais.
          </p>
          <button className="admin-btn" type="button" onClick={() => selectPerfil('contratante')}>
            SELECIONAR PERFIL
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <div className="card prestador">
          <div className="icon-box orange">
            <i className="fa-solid fa-screwdriver-wrench"></i>
          </div>
          <h2>Sou Prestador</h2>
          <p>
            Ofereço serviços profissionais e quero conectar-me com contratos de alto valor.
          </p>
          <button className="admin-btn" type="button" onClick={() => selectPerfil('prestador')}>
            SELECIONAR PERFIL
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <button className="admin-btn" type="button" onClick={() => alert('Painel Admin ainda não implementado')}>
          Painel Admin
          <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  )
}
