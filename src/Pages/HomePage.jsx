import { NavBar } from "../Components/NavBar"
import { SectionNoticias } from "../Components/SectionNoticias"


export function HomePage() {
  return (
    <>
        <h1>Home Page</h1>
        <strong>El usuario siempre debe empezar aqui</strong>
        <NavBar/>
        <SectionNoticias/>
    </>
  )
}

