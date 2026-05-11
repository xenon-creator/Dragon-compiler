import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <AnimatePresence mode="wait">
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </AnimatePresence>,
)