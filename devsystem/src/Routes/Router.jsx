import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from '../Pages/Login'
import Sobre from '../Pages/Sobre'
import Navbar from '../Components/Navbar'
import HomeLogado from '../Pages/HomeLogado'
import Pessoas from '../Pages/Pessoas'
import { useAuth } from '../Context/AuthContext'
import RouterLogica from '../Components/RouterLogica'

export default function Router() {

  const {logado} = useAuth

  return (
    <BrowserRouter>
    <Navbar/>
        <Routes>
            <Route 
              path="/" 
              element = {
                logado
                ? <Navigate to = "/homeLogado" />
                : <Login />
              }
              />
            <Route path="/sobre" element = {<Sobre/>}/>
            <Route 
              path="/homeLogado" 
              element = {
                <RouterLogica>
                  <HomeLogado/>
                </RouterLogica>
              }
            />

            <Route 
              path='/pessoas' 
              element = {
                <RouterLogica>
                  <Pessoas/>
                </RouterLogica>
              }
            />

            {/* Redireciona rotas inexistentes para a página inicial */}
            <Route path='*' element={<Navigate to="/" replace />} />
        </Routes>
    </BrowserRouter>
  )
}
