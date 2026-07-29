"use client";

import { useState } from "react";

export default function Entrada() {
    const [valor, setValor] = useState("");
    function alterarValor (e: any){
        console.log(e);
        setValor(e.target.value) //esse e é de evento
    }

    return (
        <div>
            <h1 className="p-2">Entrada de dados</h1>
            <input 
            value={valor} 
            className="campo-texto"
            //onChange={ e => setValor(e.target.value)}
            onChange={ alterarValor } 
            type="text" />

            <h4 className="p-2">Valor digitado: {valor}</h4>
        </div>
    );
}
