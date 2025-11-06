import React from 'react'

export default function Footer(){
  return (
    <footer>
      <div className="container foot">
        <small>© <span id="year">{new Date().getFullYear()}</span> ET 35 — Demo </small>
        <div className="links">
          <a href="#inicio">Inicio</a>
          <span aria-hidden="true">·</span>
          <a href="#especialidades">Especialidades</a>
          <span aria-hidden="true">·</span>
          <a href="#cooperadora">Cooperadora</a>
          <span aria-hidden="true">·</span>
        </div>
      </div>
    </footer>
  )
}
