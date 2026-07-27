export default function Page() {

    const regra = <h1>Maior de idade</h1>;
    const nome = "Lavinia Moreira";

    const lista = [
        <h1>Jamilton</h1>,
        <h1>Lavinia</h1>,
        <h1>Amanda</h1>,
    ]

    let salario = 1000
    let bonus = 200

    const usuario = {
        nome: 'Lavinia',
        idade: 25,
        altura: 1.58, 
    }

    function MeuBotao(){
        return (
            <button>Clique</button>
        )
    }

    return (
        <div>
            Olá,{lista[1]}
            <hr />
            O salário é: {salario + bonus}
            <hr />
            O usuário é: {usuario.nome} idade: {usuario.idade} altura {usuario.altura}
            <hr />
            {MeuBotao()}
        </div>
    )
}
