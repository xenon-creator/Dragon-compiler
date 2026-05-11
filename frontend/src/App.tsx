import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Compiler from './pages/Compiler'
import Docs from './pages/Docs'
import Settings from './pages/Settings'

function App() {
  return (
    <div className="min-h-screen bg-cyber-black">
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/compiler" element={<Compiler />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </div>
  )
}

export default App