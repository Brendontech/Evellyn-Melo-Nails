import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Painel from './Painel'
import './painel.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Painel />
  </StrictMode>,
)
