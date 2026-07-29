"use client";

import { useState } from "react";

export default function Calcular() {

    const [peso, setPeso] = useState('')
    const [altura, setAltura] = useState('')
    const [resultado, setResultado] = useState('')

    function calcularImc(){
        const p = parseFloat(peso)
        const a = parseFloat(altura)

        const imc = p / (a * a)

        if (imc <= 18) {
            setResultado('Abaixo do peso')
        } else if (imc > 18 && imc < 25) {
            setResultado('Peso normal')
        } else if (imc > 25 && imc < 30) {
            setResultado('Sobrepeso')
        } else if (imc > 30 && imc < 35) {
            setResultado('Obesidade grau I')
        } else if (imc > 35 && imc < 40) {
            setResultado('Obesidade grau II')
        } else {
            setResultado('Obesidade grau III - GRAVE')
        }
    }

    return (
        <div className="p-2">
            <h1>Calcular IMC</h1>
            <hr />

            <h2>Digite o peso</h2>
            <input
            value={peso}
            onChange={e=>setPeso(e.target.value)}
            placeholder="ex:90"             
            className="campo-texto"
            type="number" />KG

            <h2>Digite a altura</h2>
            <input
            value={altura}
            onChange={e=>setAltura(e.target.value)}
            placeholder="ex:1.30"             
            className="campo-texto"
            type="number" />m

            <br />
            <button
            onClick={calcularImc}
            className="meuBotao"
            >
                Calcular
            </button>

            <br />
            <span>Resultado: {resultado}</span>


        </div>
    );
}
