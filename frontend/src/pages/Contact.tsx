import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import axios from 'axios'

export default function Contact(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [message,setMessage]=useState('')
  const [status,setStatus]=useState<string | null>(null)

  async function handleSubmit(e:React.FormEvent){
    e.preventDefault()
    setStatus(null)
    try{
      await axios.post('http://localhost:4000/api/contact',{name,email,message})
      setStatus('Mensaje enviado. Gracias!')
      setName('');setEmail('');setMessage('')
    }catch(err){ setStatus('Error al enviar') }
  }

  return (
    <div>
      <Navbar/>
      <div className="container container-center">
        <div className="card-modern">
          <h3>Contacto</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <input className="form-control" placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} required />
              <input className="form-control" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
            </div>
            <div className="mt-3">
              <textarea className="form-control" placeholder="Mensaje" value={message} onChange={e=>setMessage(e.target.value)} required />
            </div>
            <div className="mt-3">
              <button className="btn btn-primary" type="submit">Enviar</button>
              {status && <div className="mt-2 text-success">{status}</div>}
            </div>
          </form>
        </div>
      </div>
      <Footer/>
    </div>
  )
}
