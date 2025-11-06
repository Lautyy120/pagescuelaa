import React from 'react'

export default function Contacto(){
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('¡Mensaje enviado! (demo)')
  }
  return (
    <section id="contacto">
      <div className="container">
        <h2 className="section-title">Contacto</h2>
        <p className="section-sub">Escribinos. Respondemos a la brevedad.</p>
        <form className="grid-2" onSubmit={handleSubmit}>
          <div>
            <label className="visually-hidden" htmlFor="nombre">Nombre</label>
            <input id="nombre" name="nombre" placeholder="Nombre y apellido" required />
          </div>
          <div>
            <label className="visually-hidden" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="Correo electrónico" required />
          </div>
          <div style={{gridColumn: '1 / -1'}}>
            <label className="visually-hidden" htmlFor="mensaje">Mensaje</label>
            <textarea id="mensaje" name="mensaje" rows="5" placeholder="Contanos en qué podemos ayudarte" required />
          </div>
          <div>
            <button className="btn btn-primary" type="submit">Enviar</button>
          </div>
        </form>
        <p className="muted mt-3">📍 Av. Lope de Vega 2150 — CABA · ☎ 4567-5838 · <a href="mailto:det_35_de18@bue.edu.ar">det_35_de18@bue.edu.ar</a></p>
      </div>
      <a href="#contacto" className="floating-button" aria-label="Ir a la sección de contacto">✉️</a>
    </section>
  )
}
