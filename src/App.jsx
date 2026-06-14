import React from 'react'
import { Header } from './Components/Header'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HomePage } from './Pages/HomePage.jsx'
import {NoticiasListPage} from "./Pages/NoticiasListPage.jsx"
import { PodcastListPage } from "./Pages/PodcastListPage.jsx";
import {GalleryPage} from './Pages/GalleryPage.jsx'
import "./App.css"



function App() {
  return (
    <>
      <BrowserRouter>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/noticias-list-page' element={<NoticiasListPage />} />
            <Route path='/podcast-list-page' element={<PodcastListPage />} />
            <Route path='/gallery-page' element={<GalleryPage />} />
          </Routes>
      </BrowserRouter>
    </>
  )
}

export default App