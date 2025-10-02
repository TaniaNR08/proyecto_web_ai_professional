# Proyecto Web AI - Professional (API backend)

## Qué incluye
- Frontend: React + Vite + Bootstrap + Recharts (Home, Login, Dashboard, Contact, Gallery, Navbar, Footer)
- Backend: Express API (login, data, contact) - in-memory storage + simulated IA queue
- Single-command dev: npm run dev (desde la raíz) after `npm install` and `npm run install-all`

## Instrucciones (Windows - PowerShell)
1. Descomprime y entra a la carpeta del proyecto:
   ```powershell
   cd C:\Users\tania\Downloads\proyecto_web_ai_professional
   ```
2. Instala dependencias de la raíz:
   ```powershell
   npm install
   ```
3. Instala dependencias de frontend y backend:
   ```powershell
   npm run install-all
   ```
4. Descarga las imágenes (ejecuta desde la carpeta `frontend`):
   ```powershell
   cd frontend
   mkdir public\images
   Invoke-WebRequest "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80" -OutFile "public/images/hero1.jpg"
   Invoke-WebRequest "https://images.unsplash.com/photo-1581092334574-05b9c1e3c1f0?auto=format&fit=crop&w=1200&q=80" -OutFile "public/images/gal1.jpg"
   Invoke-WebRequest "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80" -OutFile "public/images/gal2.jpg"
   Invoke-WebRequest "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=600&q=80" -OutFile "public/images/gal3.jpg"
   Invoke-WebRequest "https://images.unsplash.com/photo-1581091012184-5c0d6bb5b2db?auto=format&fit=crop&w=600&q=80" -OutFile "public/images/gal4.jpg"
   Invoke-WebRequest "https://images.unsplash.com/photo-1526378728230-0a7d7a5f6f49?auto=format&fit=crop&w=600&q=80" -OutFile "public/images/gal5.jpg"
   Invoke-WebRequest "https://images.unsplash.com/photo-1526378728230-0a7d7a5f6f49?auto=format&fit=crop&w=600&q=80" -OutFile "public/images/gal6.jpg"
   cd ..
   ```
5. Levanta todo (desde la raíz):
   ```powershell
   npm run dev
   ```

## Credenciales
- Usuario: admin
- Contraseña: 1234

## Nota
El backend usa almacenamiento en memoria (no persistente). Para producción conecta a una base de datos (Postgres/MongoDB) y añade autenticación real (JWT + refresh tokens).
