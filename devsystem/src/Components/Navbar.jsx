import { Link } from 'react-router-dom'
import "../Styles/Navbar.scss"
import { useAuth } from '../Context/AuthContext'

export default function Navbar() {
 const {logado, setLogado } = useAuth()

 function sair(){
    //Remove autenticação
    sessionStorage.removeItem("logado")

    //Atualiza o estado de autenticação
    setLogado(false)

    //Redireciona para o Login
    window.location.replace("/")
 }

 return (
    <nav>
        <section className='container'>
            {/*<Link to="/">Login</Link>*/}
            {!logado && (
                <>
                    <Link to = "/">Login</Link>
                </>
            )}
            <Link to="/sobre">Sobre</Link>

            {logado && (
                <>
                    <button className='btn-sair' onClick={sair}>
                      Sair
                    </button>
                </>
            )}
        </section>
    </nav>
  )
}
