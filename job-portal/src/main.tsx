import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Apply dark class immediately to avoid flash
try {
  if (localStorage.getItem('theme') !== 'light') {
    document.documentElement.classList.add('dark')
  }
} catch {}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
