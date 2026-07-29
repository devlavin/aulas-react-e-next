'use client'

import { useState } from "react"

export default function Page(){

    let [numero, setNumero] = useState(0)
    
    function incrementar(){
        setNumero (numero + 1)
    }

    function decrementar(){
        setNumero (numero - 1)
    }

    return(

        <div>
            <h1 className="meuTexto">Estado</h1>
            <button
            onClick={incrementar} 
            className="bg-blue-400 p-2"
            >
                Incrementar
                </button> <br />
            
            <button
            onClick={decrementar} 
            className="bg-red-400 p-2"
            >
                Decrementar
                </button>

            <p>Numero: {numero} </p>
        </div>
    )
}