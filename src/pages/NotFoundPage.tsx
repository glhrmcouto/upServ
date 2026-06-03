import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Página não encontrada</h1>
      <p>Desculpe, a página que você está procurando não existe.</p>
      <Link to="/login" style={{ color: '#7da8ff', textDecoration: 'none' }}>
        Voltar ao login
      </Link>
    </div>
  )
}
