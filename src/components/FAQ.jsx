import React from 'react'

export default function FAQ(){
  return (
    <section id="faq">
      <div className="container">
        <h2 className="section-title">Dudas sobre la inscripción</h2>
        <p className="section-sub">Lo básico para iniciar la inscripción.</p>
        <p><b>¡Últimas noticias sobre la inscripción 2026!</b></p>
        <details>
          <summary>¿Cómo es el proceso de inscripción?</summary>
          <p className="mt-2 muted">La preinscripción se realiza vía sistema oficial de la Ciudad. Luego se presentan documentación y certificados en preceptoría.</p>
        </details>
      </div>
    </section>
  )
}
