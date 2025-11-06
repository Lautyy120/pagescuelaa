import React from 'react'

export default function Recorrido(){
  return (
    <section id="recorrido">
      <div className="container">
        <h2 className="section-title">Recorrido</h2>
        <p className="section-sub">Una mirada a talleres, laboratorios, espacios comunes y patio para realizar Ed.Fisica.</p>
        <div className="gallery" aria-label="Galería de imágenes de la escuela">
          <figure className="ph">
            <iframe
              src="https://www.youtube.com/embed/S4B7r3kew-4"
              title="Presentación ET 35"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </figure>
          <figure className="ph"><img src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop" alt="Laboratorio de electrónica y robótica" loading="lazy" /></figure>
          <figure className="ph"><img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop" alt="Aula de informática con ambiente cálido" loading="lazy" /></figure>
          <figure className="ph"><img src="/patio.jpg" alt="Patio de la escuela" loading="lazy" /></figure>
        </div>
      </div>
    </section>
  )
}
