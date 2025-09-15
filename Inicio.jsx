import { Link } from 'react-router'
import './Inicio.scss'

export default function Inicio(){
    return (
        <div className="Inicio">
            <h1>Nome: Gustavo Maia Dibernardi</h1>
            <h1>Turma: Informática - C</h1>

           <div className="Linkagem">
           <Link className='div' to={'/Div'} >
            <p className='p' >Pág. Divisão</p>
            </Link>
            <Link className='multi' to={'/Mult'} >
            <p className='p'>Pág. Multiplicação</p>
            </Link>
           </div>
        </div>
    )
}