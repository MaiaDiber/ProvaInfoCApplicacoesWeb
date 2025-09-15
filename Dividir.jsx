import { useState } from 'react'
import { Link } from 'react-router'
import './dividir.scss'

export default function Dividir(){
    const [dividir, setDividir] = useState()
    const [num1, setNum1] = useState()
    const [num2, setNum2] = useState()

    async function fazerDivisão() {
        let Resultado = Number(num1) / Number(num2)
        setDividir(Resultado)

    }

    return(
        <div className="Dividir">
            <h1> Área de Divisão  </h1>

            <label htmlFor="">
                <p>Número 1</p>
                <input type="text" value={num1} onChange={(e) => setNum1(e.target.value)} />
            </label>
            <label htmlFor="">
            <p>Número 2</p>
                <input type="text" value={num2}  onChange={(e) => setNum2(e.target.value)} />
            </label>

            <button onClick={fazerDivisão}>Calcular</button>

            <div className="">
                <h1>Resultado: {dividir}</h1>
            </div>

            <Link to={'/Mult'} >
            <p>Pág. Multiplicção </p>
            </Link>

            <Link to={'/'} >
            <p>
                Voltar
            </p>
            </Link>

        </div>
    )
}