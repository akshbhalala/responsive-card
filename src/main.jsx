import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CardApp from './cardapp'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CardApp />
  </StrictMode>,
)
