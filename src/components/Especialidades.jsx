import React from 'react'

export default function Especialidades(){
  return (
    <section id="especialidades">
      <div className="container">
        <h2 className="section-title">Especialidades</h2>
        <p className="section-sub">Tecnicaturas de Nivel Secundario con sólida base práctica.</p>
        <div className="tracks" role="list">
          <article className="track" role="listitem">
            <div className="cover" aria-hidden="true">🚗</div>
            <div className="body">
              <div className="pill">Automotores</div>
              <p className="muted">Formación integral en mecánica automotriz, sistemas eléctricos y diagnóstico vehicular.</p>
            </div>
          </article>
          <article className="track" role="listitem">
            <div className="cover" aria-hidden="true">💻</div>
            <div className="body">
              <div className="pill">Computación</div>
              <p className="muted">Programación, bases de datos, redes, sistemas operativos y armado/mantenimiento de PCs con enfoque profesional.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
