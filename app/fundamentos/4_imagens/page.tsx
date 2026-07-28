import Image from "next/image"

export default function Page(){

    const usuario = {
        nome: 'Abigail Preston',
        urlPerfil: "https://s2-galileu.glbimg.com/0zNrws25sqUekeJADUWSqHGOlXo=/0x0:897x647/888x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_fde5cd494fb04473a83fa5fd57ad4542/internal_photos/bs/2023/W/F/fEj6HrQyG5G0crPx36pA/estudante-mit-ia.jpg"
    }
    
    return( // melhor pra usar Image
        <div>
            <h1>Imagens</h1>
            <Image
            src="/img/formula-1.png"
            alt={"Nome:" + usuario.nome}
            width={300}
            height={300}
            />
            {/*<img 
            //src= {usuario.urlPerfil}
            src= "/img/formula-1.png"
            alt={"Nome:" + usuario.nome}
            style={
                {width:90, height:90}
            }
            />*/}
        </div>
        
    )
}