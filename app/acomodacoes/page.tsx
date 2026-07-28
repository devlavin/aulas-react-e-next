import { Acomodacao, Cabecalho, Conteudo, Menu, Rodape } from "@/components/interface";

export default function Page() {
    
  return (
    <div>
      
      <Cabecalho 
        titulo="AirBnb" 
        subtitulo="Minhas Acomodações"
        className="bg-red-200" 
      />

      <Menu />

      <Conteudo>
        <h1 className="bg-red-400">Página Acomodações</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta beatae dolore labore sed suscipit quaerat eos quisquam eveniet ipsam ullam mollitia, placeat, id ab porro laborum quo. Eligendi, autem similique!
        </p>
      </Conteudo>

      <Rodape />

      
    </div>
  );
}
