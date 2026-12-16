
import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import CricketApp from './components/CricketApp'

const root = createRoot(document.getElementById('root'));
root.render(<StrictMode><CricketApp/></StrictMode>)
