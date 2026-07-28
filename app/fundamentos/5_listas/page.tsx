export default function Page(){

    const usuarios = [
        {id: 1, nome: 'Elara', email: "elara@gmail.com"},
        {id: 2, nome: 'Joao', email: "joao@gmail.com"},
        {id: 3, nome: 'Donna', email: "Dna@gmail.com"},
        {id: 4, nome: 'Ehan', email: "ethan@gmail.com"},
        {id: 5, nome: 'Maria', email: "maria@gmail.com"},
    ]

    // o key otimiza
    const lista = usuarios.map( usuarios => 
    <li key={usuarios.id}>
        {usuarios.nome} ( { usuarios.email }) </li>
    )

    return(
        <ul>
            {lista}
        </ul>
    )
}