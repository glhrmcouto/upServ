import { FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/auth.css'

export default function RecuperarSenhaPage() {
  const [email, setEmail] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email) {
      alert('Informe seu e-mail para redefinir a senha.')
      return
    }
    alert(`Enviamos um link de redefinição para ${email}.`)
  }

  return (
    <div className="page-auth">
      <div className="container">
        <div className="card">
          <Link to="/login" className="back">
            ← VOLTAR PRO LOGIN
          </Link>

          <div className="card-title">Recuperar senha</div>
          <div className="card-text">
            Insira o e-mail associado à sua conta e enviaremos um link seguro para redefinição de senha.
          </div>

          <form onSubmit={handleSubmit}>
            <label className="label">Seu e-mail</label>
            <input
              type="email"
              className="input"
              placeholder="seu@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button type="submit" className="btn">
              Enviar e-mail para resetar senha
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
