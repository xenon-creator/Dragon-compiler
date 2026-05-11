import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Terminal, Code2, Shield, Zap } from 'lucide-react'

const FEATURES = [
  {
    icon: Terminal,
    title: 'Terminal Commands',
    description: 'Use Linux-style commands to interact with the compiler',
  },
  {
    icon: Code2,
    title: 'Multi-Language Support',
    description: 'Python, JavaScript, C++, and Java support',
  },
  {
    icon: Shield,
    title: 'Secure Sandboxing',
    description: 'Docker-based isolated execution environment',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Instant code execution with minimal overhead',
  },
]

export default function Docs() {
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
        <div className="max-w-4xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold text-cyber-terminal glow-text mb-4">
              DRAGON COMPILER
            </h1>
            <p className="text-cyber-terminal/60">
              Next-generation online code compiler
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-4 mb-12">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="cyber-border p-6"
                >
                  <Icon className="w-8 h-8 text-cyber-terminal mb-4" />
                  <h3 className="text-lg font-semibold text-cyber-terminal mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-cyber-terminal/50">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <Link
              to="/compiler"
              className="btn-cyber inline-flex items-center gap-2"
            >
              <Terminal className="w-4 h-4" />
              Launch Compiler
            </Link>
          </motion.div>
        </div>
      </main>
    </div>
  )
}