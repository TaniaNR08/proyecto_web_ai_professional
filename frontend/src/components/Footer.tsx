import React from 'react'

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container container-center d-flex justify-content-between align-items-center">
        <div>© {new Date().getFullYear()} Proyecto AI. Todos los derechos reservados.</div>
        <div>
          <a href="#" className="text-white me-3">Twitter</a>
          <a href="#" className="text-white me-3">LinkedIn</a>
          <a href="#" className="text-white">GitHub</a>
        </div>
      </div>
    </footer>
  )
}
