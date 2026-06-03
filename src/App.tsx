import { Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import CadastroPage from './pages/CadastroPage'
import RecuperarSenhaPage from './pages/RecuperarSenhaPage'
import EscolhaPerfilPage from './pages/EscolhaPerfilPage'
import HomeContratantePage from './pages/HomeContratantePage'
import ServicosPage from './pages/ServicosPage'
import TrabalhosPage from './pages/TrabalhosPage'
import PerfilContratantePage from './pages/PerfilContratantePage'
import PerfilPrestadorPage from './pages/PerfilPrestadorPage'
import NotFoundPage from './pages/NotFoundPage'

function RequireAuth({ children }: { children: JSX.Element }) {
  const isAuthenticated = localStorage.getItem('authenticated') === 'true'

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/cadastro" element={<CadastroPage />} />
      <Route path="/recuperar-senha" element={<RecuperarSenhaPage />} />
      <Route path="/escolha-perfil" element={<RequireAuth><EscolhaPerfilPage /></RequireAuth>} />
      <Route path="/home-contratante" element={<RequireAuth><HomeContratantePage /></RequireAuth>} />
      <Route path="/servicos" element={<RequireAuth><ServicosPage /></RequireAuth>} />
      <Route path="/trabalhos" element={<RequireAuth><TrabalhosPage /></RequireAuth>} />
      <Route path="/perfil-contratante" element={<RequireAuth><PerfilContratantePage /></RequireAuth>} />
      <Route path="/perfil-prestador" element={<RequireAuth><PerfilPrestadorPage /></RequireAuth>} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
