import { Noticia } from "./Noticia"


export function SectionNoticias() {
  return (
    <>
        <h3>Noticias</h3>
        <div>
            <Noticia titulo={"Esta es mi noticia"} descripcion={"Esta es la descripcio de esa noticia"}/>

            <Noticia titulo={"Mi segunda noticia"} descripcion={"Lo que se me oase por la cabesa no se banana jajajaja"}/>
        
            <Noticia titulo={"Otra noticia mas"} descripcion={"Esta es  la 3ra que escribo"}/>

            <Noticia titulo={"Basta ya de Noticias"} descripcion={"Si si que no tengo cabeza para eso ahora"}/>
        </div>
    </>
  )
}

