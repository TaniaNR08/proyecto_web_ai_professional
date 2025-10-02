import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Home(){
  return (
    <div>
      <Navbar/>
      <div className="container container-center">
        <div className="hero">
          <img src="/images/hero1.jpg" alt="hero" className="hero-img" />
          <div className="hero-copy">
            <h1>Portal profesional de Inteligencia Artificial UniLibre</h1>
            <p>Noticias, recursos y herramientas para explorar la IA. Plataforma demo con funcionalidades reales.</p>
            <div className="mt-3">
              <a className="btn btn-primary me-2" href="/dashboard">Ir al Dashboard</a>
              <a className="btn btn-outline-secondary" href="/contact">Contacto</a>
            </div>
          </div>
        </div>

        <div id="info" className="card-modern mt-4">
          <h3>¿Qué ofrecemos?</h3>
          <p>Recursos educativos, demos y ejemplos prácticos de aplicación de IA en la industria, incluyendo cursos interactivos, simulaciones, casos de uso reales en sectores como salud, logística, manufactura y finanzas, así como herramientas de código abierto y entornos de prueba para experimentar con modelos de aprendizaje automático, visión por computador y procesamiento de lenguaje natural.
</p>
        </div>

        <div id="gallery" className="card-modern mt-4 gallery">
          <h3>Galería</h3>
          <div className="gallery-grid mt-3">
            <img src="/images/gal1.jpg" className="gallery-img" alt="g1" />
            <img src="/images/gal2.jpg" className="gallery-img" alt="g2" />
            <img src="/images/gal3.jpg" className="gallery-img" alt="g3" />
            <img src="/images/gal4.jpg" className="gallery-img" alt="g4" />
            <img src="/images/gal5.jpg" className="gallery-img" alt="g5" />
            <img src="/images/gal6.jpg" className="gallery-img" alt="g6" />
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-md-8">
            <div className="card-modern">
              <h4>Últimas noticias</h4>
              <div className="news-grid mt-3">
                <div className="card p-3"><h5>IA ayuda en salud</h5><p>La inteligencia artificial en la salud se refiere al uso de algoritmos y sistemas inteligentes para apoyar el diagnóstico, tratamiento, gestión de datos médicos y toma de decisiones clínicas. Su objetivo es mejorar la eficiencia, precisión y personalización de la atención médica.</p></div>
                <div className="card p-3"><h5>Modelos eficientes</h5><p>En el contexto de inteligencia artificial, modelos eficientes son aquellos que logran un alto rendimiento (precisión, velocidad, capacidad de generalización) utilizando menos recursos computacionales, menos datos o menos tiempo de entrenamiento.
</p></div>
                <div className="card p-3"><h5>Robots colaborativos</h5><p>Los robots son máquinas programables capaces de realizar tareas físicas de forma automática o semiautomática. Pueden estar diseñados para moverse, manipular objetos, interactuar con su entorno o incluso tomar decisiones básicas, dependiendo de su nivel de inteligencia y autonomía.
</p></div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card-modern">
              <h4>Estadísticas</h4>
              <div className="stats-grid mt-3">
                <div className="stat"><h5>120k</h5><div className="muted">Usuarios</div></div>
                <div className="stat"><h5>24%</h5><div className="muted">Crecimiento</div></div>
                <div className="stat"><h5>8</h5><div className="muted">Proyectos</div></div>
              </div>
            </div>
          </div>
        </div>

      </div>
      <Footer/>
    </div>
  )
}
