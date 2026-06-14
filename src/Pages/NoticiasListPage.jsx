import { SectionNoticias } from "../Components/SectionNoticias"
import BackBTN from "../Components/BackBTN"

export function NoticiasListPage() {
  return (
    <div>
      <h1>Noticias</h1>
      <strong>Listado de todas las noticias</strong>
      <BackBTN/>
      <SectionNoticias/>
    </div>
  )
}

