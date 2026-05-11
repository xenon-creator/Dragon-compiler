import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Terminal, Code2, FileText, Settings, Zap } from 'lucide-react'

const NAV_ITEMS = [
  { path: '/', label: 'Terminal', icon: Terminal },
  { path: '/compiler', label: 'Compiler', icon: Code2 },
  { path: '/docs', label: 'Docs', icon: FileText },
  { path: '/settings', label: 'Settings', icon: Settings },
]

export default function Navbar() {
  const location = useLocation()

  return (
    <nav className="h-14 bg-cyber-dark/90 backdrop-blur-md border-b border-cyber-terminal/10 flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-cyber-terminal" />
          <span className="text-sm font-bold text-cyber-terminal glow-text">DRAGON</span>
        </Link>
      </div>

      <div className="flex items-center gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`relative px-4 py-2 text-sm flex items-center gap-2 transition-colors ${
                isActive
                  ? 'text-cyber-terminal'
                  : 'text-cyber-terminal/50 hover:text-cyber-terminal'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute bottom-0 left-2 right-2 h-px bg-cyber-terminal"
                />
              )}
              <Icon className="w-4 h-4" />
              <span className="hidden md:inline">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}