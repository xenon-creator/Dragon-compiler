import { motion } from 'framer-motion'
import { Package } from 'lucide-react'
import { PYTHON_LIBS } from '../types'
import { useCompilerStore } from '../store/compilerStore'

export function PythonLibraries() {
  const { language } = useCompilerStore()

  if (language !== 'python') return null

  return (
    <div className="border-t border-cyber-terminal/10 p-3 max-h-40 overflow-y-auto">
      <div className="text-xs text-cyber-terminal/50 mb-2 flex items-center gap-2">
        <Package className="w-3 h-3" />
        <span>Python Libraries (pre-installed)</span>
      </div>
      <div className="grid grid-cols-3 gap-1">
        {PYTHON_LIBS.map((lib) => (
          <motion.div
            key={lib}
            whileHover={{ scale: 1.02 }}
            className="text-xs px-2 py-1 bg-cyber-dark/50 text-cyber-terminal/60 rounded cursor-pointer hover:bg-cyber-terminal/10 hover:text-cyber-terminal transition-colors text-center"
          >
            {lib}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default PythonLibraries