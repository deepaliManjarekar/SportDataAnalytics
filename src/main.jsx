import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import CricketApp from './components/CricketApp'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CricketApp />
  </StrictMode>,
)
