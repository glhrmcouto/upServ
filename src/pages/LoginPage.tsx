import { FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/auth.css'

export default function LoginPage() {
  const [email, setEmail] = useState('usuario@upserv.com')
  const [password, setPassword] = useState('123456')
  const navigate = useNavigate()

  useEffect(() => {
    if (localStorage.getItem('authenticated') === 'true') {
      navigate('/escolha-perfil', { replace: true })
    }
  }, [navigate])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (email.trim().toLowerCase() === 'usuario@upserv.com' && password === '123456') {
      localStorage.setItem('authenticated', 'true')
      navigate('/escolha-perfil')
      return
    }
    alert('Credenciais inválidas. Use usuario@upserv.com / 123456.')
  }

  return (
    <div className="page-auth">
      <div className="container">
        <div className="logo-area">
          <div className="logo logo-text">U</div>
          <div className="logo-title">Upserv</div>
          <div className="logo-sub">Entre e conecte serviços</div>
        </div>

        <form className="form-area" onSubmit={handleSubmit}>
          <label className="label">Seu e-mail</label>
          <input
            type="email"
            id="email"
            className="input"
            placeholder="nome@email.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <div className="row">
            <label className="label">Senha</label>
            <Link to="/recuperar-senha" className="link">
              PERDEU A SENHA?
            </Link>
          </div>

          <input
            type="password"
            id="password"
            className="input"
            placeholder="••••••••"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <button type="submit" className="btn">
            Log in
          </button>

          <div className="footer-text">
            Não tem uma conta?
            <Link to="/cadastro">Criar Conta</Link>
          </div>

          <div className="footer-text" style={{ fontSize: 13, lineHeight: 1.5, marginTop: 10, color: '#b8d0ff' }}>
            Use <strong>usuario@upserv.com</strong> / <strong>123456</strong> para acessar e depois escolha o perfil.
          </div>
        </form>
      </div>
    </div>
  )
}
