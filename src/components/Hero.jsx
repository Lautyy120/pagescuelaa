import React from 'react'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <span className="kicker">Formación Técnica Pública</span>
          <h1>ET N°35 — Formando Técnicos desde 1951</h1>
          <p>Desde 1951 formando técnicos y técnicas con fuerte base práctica.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#especialidades">Ver especialidades</a>
            <a className="btn btn-ghost" href="#recorrido">Recorrida</a>
          </div>
          <div className="card-hero mt-4" role="region" aria-label="Indicadores">
            <div className="stats">
              <div className="stat"><b>+1500</b><span className="muted">Estudiantes</span></div>
              <div className="stat"><b>2</b><span className="muted">Tecnicaturas</span></div>
              <div className="stat"><b>1951</b><span className="muted">Año de inicio</span></div>
            </div>
          </div>
        </div>
        <div className="hero-media">
          <div className="mock" style={{backgroundImage: 'url(/ET35Frente.png)'}} aria-label="Vista de talleres"></div>
          <div className="badge-floating" aria-live="polite">📍 Villa Devoto / CABA</div>
        </div>
      </div>
    </section>
  )
}
