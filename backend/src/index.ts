import express from 'express'
import cors from 'cors'
import { v4 as uuidv4 } from 'uuid'

const app = express()
app.use(cors())
app.use(express.json())

// In-memory stores
const entries: { id:string, text:string, result:string, created:string }[] = []
const contacts: { id:string, name:string, email:string, message:string, created:string }[] = []

// Simulated worker queue
const queue: { id:string, text:string, resolve: Function, reject: Function }[] = []
let running=0
const CONCURRENCY=2

function runNext(){
  if(running>=CONCURRENCY || queue.length===0) return
  const job = queue.shift()!
  running++
  setTimeout(()=>{
    try{
      const out = job.text.split('').reverse().join('') + ' (IA-sim)'
      const idx = entries.findIndex(en=>en.id===job.id)
      if(idx>=0) entries[idx].result = out
      job.resolve(out)
    }catch(e){ job.reject(e) }finally{ running--; runNext() }
  }, 800 + Math.random()*1000)
}

function enqueue(id:string, text:string){
  return new Promise<string>((resolve,reject)=>{ queue.push({id,text,resolve,reject}); runNext() })
}

// API: login
app.post('/api/login',(req,res)=>{
  const { username,password } = req.body
  if(!username || !password) return res.status(400).json({ message:'Faltan credenciales' })
  if(username==='admin' && password==='1234') return res.json({ token:'fake-jwt-token-123456' })
  return res.status(401).json({ message:'Credenciales inválidas' })
})

// API: save data
app.post('/api/data',(req,res)=>{
  const { text } = req.body
  if(!text) return res.status(400).json({ message:'Falta text' })
  const id = uuidv4(); const created = new Date().toISOString()
  entries.push({ id, text, result:'Procesando...', created })
  enqueue(id,text).then(()=>{}).catch(()=>{})
  res.json({ id })
})

// API: list data
app.get('/api/data',(req,res)=>{ res.json(entries) })

// API: contact
app.post('/api/contact',(req,res)=>{
  const { name,email,message } = req.body
  if(!name || !email || !message) return res.status(400).json({ message:'Faltan campos' })
  contacts.push({ id: uuidv4(), name, email, message, created: new Date().toISOString() })
  res.json({ ok:true })
})

app.use((err:any,req:any,res:any,next:any)=>{ console.error(err); res.status(500).json({ message:'Error interno' }) })

const PORT = process.env.PORT || 4000
app.listen(PORT,()=>console.log('Server listening on',PORT))
