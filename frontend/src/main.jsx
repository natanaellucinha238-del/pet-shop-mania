import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // O index.css foi removido daqui!
import App from './App.jsx' // O index.css foi removido daqui!

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

