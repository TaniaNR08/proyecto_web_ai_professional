import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar(){
  const loc = useLocation()
  return (
    <nav className="app-nav navbar navbar-expand-lg navbar-light mb-3">
      <div className="container container-center">
        <Link className="navbar-brand brand" to="/home">Proyecto AI</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navmenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navmenu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className={"nav-link "+(loc.pathname==='/home'?'active':'')} to="/home">Inicio</Link></li>
            <li className="nav-item"><Link className={"nav-link "+(loc.hash==='#info'?'active':'')} to="/home#info">Info</Link></li>
            <li className="nav-item"><Link className={"nav-link "+(loc.hash==='#gallery'?'active':'')} to="/home#gallery">Galería</Link></li>
            <li className="nav-item"><Link className={"nav-link "+(loc.pathname==='/dashboard'?'active':'')} to="/dashboard">Dashboard</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contact">Contacto</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
