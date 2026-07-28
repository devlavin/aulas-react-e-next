import { Acomodacao, Cabecalho, Conteudo, Menu, Rodape } from "@/components/interface";
import PaginaSite from "@/components/PaginaSite";

export default function Page() {
    
  return (
      
      <PaginaSite
      titulo="AirBnb" 
      subtitulo="Inicio" 
      >

      <h1>Página Inicio</h1>
      <img 
        src="/img/formula-1.png"
        style={ {width:90, height:90}}
      />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta beatae dolore labore sed suscipit quaerat eos quisquam eveniet ipsam ullam mollitia, placeat, id ab porro laborum quo. Eligendi, autem similique!
      </p>
      </PaginaSite>
      
  );
}
