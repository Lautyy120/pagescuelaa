import React, { useEffect } from 'react'

export default function Comunidad(){
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.animate([
            { opacity: 0, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ], { duration: 500, easing: 'ease-out', fill: 'both' })
          observer.unobserve(e.target)
        }
      })
    }, { threshold: 0.12 })
    document.querySelectorAll('.timeline > *').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="comunidad">
      <div className="container">
        <h2 className="section-title">Comunidad educativa</h2>
        <p className="section-sub">Proyectos, egresos y actividades que nos integran con el barrio.</p>
        <div className="timeline" role="list">
          <div className="milestone" role="listitem"><div className="year">1951</div><div>Se inaugura la escuela y comienzan las primeras cohortes técnicas.</div></div>
          <div className="milestone" role="listitem"><div className="year">1998</div><div>Se incorpora la orientación en Computación, ampliando la oferta formativa.</div></div>
          <div className="milestone" role="listitem"><div className="year">2021</div><div>Proyectos de robótica y prácticas profesionalizantes con empresas locales.</div></div>
        </div>
      </div>
    </section>
  )
}
