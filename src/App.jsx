import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Especialidades from './components/Especialidades'
import Recorrido from './components/Recorrido'
import Comunidad from './components/Comunidad'
import Cooperadora from './components/Cooperadora'
import FAQ from './components/FAQ'
import Contacto from './components/Contacto'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main id="inicio">
        <Hero />
        <Especialidades />
        <Recorrido />
        <Comunidad />
        <Cooperadora />
        <FAQ />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}
