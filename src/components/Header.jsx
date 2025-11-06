import React, { useState, useEffect } from 'react'

export default function Header() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode)
  }, [darkMode])

  return (
    <header>
      <div className="container nav">
        <a className="brand" href="#inicio" aria-label="Ir al inicio">
          <img src="/Escudo.png" alt="Escudo de la Escuela Tecnica 35" className="logo" />
          <span>ET N°35 Ing. Eduardo Latzina</span>
        </a>
        <nav className="nav-links" aria-label="Principal">
          <a href="#especialidades">Especialidades</a>
          <a href="#recorrido">Recorrido</a>
          <a href="#comunidad">Comunidad</a>
          <a href="#cooperadora">Cooperadora</a>
          <a href="#faq">FAQs</a>
        </nav>
        <div className="nav-actions">
          <button className="btn btn-ghost" onClick={() => setDarkMode(d => !d)} aria-pressed={darkMode}>
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  )
}
