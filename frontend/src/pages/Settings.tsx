import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Settings as SettingsIcon, Palette, Keyboard, Globe } from 'lucide-react'

const SETTINGS_CATEGORIES = [
  {
    icon: Palette,
    title: 'Theme',
    description: 'Customize the visual appearance',
    unavailable: true,
  },
  {
    icon: Keyboard,
    title: 'Keyboard Shortcuts',
    description: 'View and customize keyboard shortcuts',
    unavailable: true,
  },
  {
    icon: Globe,
    title: 'Language',
    description: 'Change interface language',
    unavailable: true,
  },
]

export default function Settings() {
  return (
    <div className="min-h-screen bg-cyber-black flex flex-col">
      <header className="h-14 bg-cyber-dark/50 border-b border-cyber-terminal/10 flex items-center px-6">
        <Link 
          to="/" 
          className="flex items-center gap-2 text-cyber-terminal/60 hover:text-cyber-terminal transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-2xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <SettingsIcon className="w-16 h-16 text-cyber-terminal/30 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-cyber-terminal mb-2">
              Settings
            </h1>
            <p className="text-cyber-terminal/50">
              Coming soon in future updates
            </p>
          </motion.div>

          <div className="space-y-2">
            {SETTINGS_CATEGORIES.map((category, index) => {
              const Icon = category.icon
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`cyber-border p-4 flex items-center gap-4 ${
                    category.unavailable ? 'opacity-40' : ''
                  }`}
                >
                  <Icon className="w-5 h-5 text-cyber-terminal/50" />
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-cyber-terminal">
                      {category.title}
                    </h3>
                    <p className="text-xs text-cyber-terminal/30">
                      {category.description}
                    </p>
                  </div>
                  {category.unavailable && (
                    <span className="text-xs text-cyber-warning/50 px-2 py-1 border border-cyber-warning/20">
                      SOON
                    </span>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}