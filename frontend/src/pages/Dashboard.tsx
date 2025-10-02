import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import axios from 'axios'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

type Entry = { id:string, text:string, result:string, created:string }

export default function Dashboard(){
  const [entries,setEntries]=useState<Entry[]>([])
  const [text,setText]=useState('')
  const [message,setMessage]=useState<string | null>(null)
  const [loading,setLoading]=useState(false)

  useEffect(()=>{ fetchEntries() },[])

  async function fetchEntries(){
    try{ const res=await axios.get('http://localhost:4000/api/data'); setEntries(res.data) }catch(e){}
  }

  async function handleSubmit(e:React.FormEvent){
    e.preventDefault()
    if(!text) return
    setLoading(true); setMessage(null)
    try{ await axios.post('http://localhost:4000/api/data',{text}); setText(''); fetchEntries(); setMessage('Enviado') }catch(e){ setMessage('Error') }finally{ setLoading(false) }
  }

  function handleLogout(){ localStorage.removeItem('token'); window.location.href='/login' }

  const chartData = entries.slice().reverse().map((e,i)=>({ name: new Date(e.created).toLocaleDateString(), value: i+1 }))

  return (
    <div>
      <Navbar/>
      <div className="container container-center">
        <div className="card-modern mb-3">
          <h3>Enviar texto para análisis</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input className="form-control" value={text} onChange={e=>setText(e.target.value)} placeholder="Escribe texto..." />
            </div>
            <div>
              <button className="btn btn-success" disabled={loading}>{ loading ? 'Procesando...' : 'Enviar a IA' }</button>
              <button className="btn btn-outline-secondary ms-2" onClick={handleLogout} type="button">Logout</button>
            </div>
            {message && <div className="mt-3 alert alert-info">{message}</div>}
          </form>
        </div>

        <div className="row">
          <div className="col-md-8">
            <div className="card-modern">
              <h4>Registros</h4>
              <div className="table-responsive">
                <table className="table">
                  <thead><tr><th>#</th><th>Texto</th><th>Resultado</th><th>Fecha</th></tr></thead>
                  <tbody>
                    {entries.map((e,idx)=>(
                      <tr key={e.id}><td>{idx+1}</td><td>{e.text}</td><td>{e.result}</td><td>{new Date(e.created).toLocaleString()}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card-modern">
              <h4>Estadísticas</h4>
              <div style={{ width:'100%', height:220 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card-modern mt-3">
              <h4>Galería</h4>
              <div className="gallery-grid mt-2">
                <img src="/images/gal1.jpg" className="gallery-img" alt="g1" />
                <img src="/images/gal2.jpg" className="gallery-img" alt="g2" />
                <img src="/images/gal3.jpg" className="gallery-img" alt="g3" />
              </div>
            </div>
          </div>
        </div>

      </div>
      <Footer/>
    </div>
  )
}
