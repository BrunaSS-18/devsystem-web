import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Login, Sobre, HomeLogado, Pessoas } from "../Pages"
import{ Navbar, RouterLogica } from "../Components"
import { useAuth } from '../Context/AuthContext'

export default function Router() {

  const {logado} = useAuth()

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

            <Route element={<RouterLogica/>}>
              <Route path="/homeLogado" element={<HomeLogado/>}/>
              <Route path="/pessoas" element={<Pessoas/>}/>
            </Route>

            {/* Redireciona rotas inexistentes para a página inicial */}
            <Route path='*' element={<Navigate to="/" replace />} />
        </Routes>
    </BrowserRouter>
  )
}
