import { NavLink } from "react-router-dom"
import { HomePage } from "../Pages/HomePage"
import { NoticiasListPage } from "../Pages/NoticiasListPage"

export function NavBar() {
  return (
    <nav className='nav-container'>
        <ul className='nav-list'>
          <NavLink to="">Inicio</NavLink>
          <NavLink to="noticias-list-page">Noticias</NavLink>
          <NavLink to="podcast-list-page">Podcast</NavLink>
          <NavLink to="Gallery-page">Galeria</NavLink>
        </ul>
    </nav>
  )
}

