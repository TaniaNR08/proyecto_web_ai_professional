import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function Login(){
  const [username,setUsername] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState<string | null>(null)
  const navigate = useNavigate()

  async function handleSubmit(e:React.FormEvent){
    e.preventDefault()
    setError(null)
    try{
      const res = await axios.post('http://localhost:4000/api/login',{username,password})
      localStorage.setItem('token',res.data.token)
      navigate('/dashboard')
    }catch(err:any){
      setError(err?.response?.data?.message || 'Error de conexión')
    }
  }

  return (
    <div>
      <Navbar/>
      <div className="container container-center">
        <div className="login-card">
          <div className="card shadow-sm">
            <div className="card-body">
              <h3>Iniciar sesión</h3>
              {error && <div className="alert alert-danger">{error}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Usuario</label>
                  <input className="form-control" value={username} onChange={e=>setUsername(e.target.value)} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Contraseña</label>
                  <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} required />
                </div>
                <button className="btn btn-primary w-100" type="submit">Entrar</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
