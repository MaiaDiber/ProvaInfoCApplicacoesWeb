import { Link } from 'react-router'
import './Multiplicar.scss'
import { useState } from 'react'

export default function Multiplicar(){
    const [resultado, setResultado] = useState()
    const [num1, setNum1] = useState()
    const [num2, setNum2] = useState()

    function fazerMultiplicação (){
        let resultado = Number(num1) * Number(num2)
        setResultado(resultado)
    }


    return(
        <div className="Dividir">
            <h1>Fazendo a Multiplicação</h1>

            <label htmlFor="">
                <p>Número 1</p>
                <input type="text" value={num1} onChange={(e) => setNum1(e.target.value) } />
            </label>
            <label htmlFor="">
                <p>Número 2</p>
                <input type="text" value={num2} onChange={(e) => setNum2(e.target.value) }/>
            </label>

            <button onClick={fazerMultiplicação} >Calcular</button>

            <div className="resultado">
                <h1>Resultado: {resultado}</h1>
            </div>

            <Link to={'/Div'} >
            <p>
                Pág. Dividir
            </p>
            </Link>
            <Link to={'/'} >
            <p>
                Voltar
            </p>
            </Link>
        </div>
    )
}