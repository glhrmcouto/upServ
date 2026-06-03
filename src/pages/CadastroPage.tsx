import { FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/auth.css'

export default function CadastroPage() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmacao, setConfirmacao] = useState('')
  const [accepted, setAccepted] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!accepted) {
      alert('Você deve aceitar os Termos e Condições.')
      return
    }

    if (senha !== confirmacao) {
      alert('As senhas precisam ser iguais.')
      return
    }

    alert(`Conta criada para ${nome || 'usuário'}! Agora faça login.`)
  }

  return (
    <div className="page-auth">
      <div className="container">
        <form className="form-area" onSubmit={handleSubmit}>
          <Link to="/login" className="back">
            ←
          </Link>

          <div style={{ textAlign: 'center', fontSize: 38, fontWeight: 700, marginBottom: 20 }}>
            Upserv
          </div>

          <h1 className="title">Criar sua conta</h1>
          <p className="subtitle">Junte-se ao ecossistema de serviços do Upserv</p>

          <label className="label">Nome Completo</label>
          <input type="text" className="input" placeholder="Ex: Alex Silva" value={nome} onChange={(e) => setNome(e.target.value)} />

          <label className="label">E-mail</label>
          <input type="email" className="input" placeholder="nome@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />

          <label className="label">Senha</label>
          <input type="password" className="input" value={senha} onChange={(e) => setSenha(e.target.value)} />

          <label className="label">Confirmar Senha</label>
          <input type="password" className="input" value={confirmacao} onChange={(e) => setConfirmacao(e.target.value)} />

          <label className="checkbox">
            <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />
            <span>Eu aceito os Termos e Condições e a Política de Privacidade.</span>
          </label>

          <button className="btn">Criar conta</button>

          <div className="footer-text">
            Já tem uma conta?
            <Link to="/login">Fazer login</Link>
          </div>

          <div className="social">
            <div className="social-title">OU CONTINUE COM</div>
            <div className="social-buttons">
              <button type="button" className="social-btn">Google</button>
              <button type="button" className="social-btn">Apple</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
