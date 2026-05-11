import { useCompilerStore } from '../store/compilerStore'
import { SUPPORTED_LANGUAGES } from '../types'
import { 
  FolderOpen, 
  FileCode, 
  Terminal, 
  Play, 
  Settings, 
  Zap
} from 'lucide-react'
import { executeCode } from '../services/api'

const SIDEBAR_ITEMS = [
  { icon: FolderOpen, label: 'Explorer', id: 'explorer' },
  { icon: FileCode, label: 'Files', id: 'files' },
  { icon: Terminal, label: 'Terminal', id: 'terminal' },
]

export default function Sidebar() {
  const { language, code, setOutput, isExecuting, setIsExecuting } = useCompilerStore()

  const handleRun = async () => {
    if (isExecuting) return
    setIsExecuting(true)
    try {
      const result = await executeCode(language, code)
      setOutput(result)
    } catch (error) {
      console.error('Execution error:', error)
    } finally {
      setIsExecuting(false)
    }
  }

  return (
    <div className="w-14 bg-cyber-dark/50 border-r border-cyber-terminal/10 flex flex-col items-center py-4">
      <div className="flex flex-col gap-2 mb-4">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              className="w-10 h-10 flex items-center justify-center text-cyber-terminal/40 hover:text-cyber-terminal hover:bg-cyber-terminal/10 transition-colors rounded"
            >
              <Icon className="w-5 h-5" />
            </button>
          )
        })}
      </div>

      <div className="flex-1" />

      <div className="flex flex-col gap-2">
        <button
          onClick={handleRun}
          disabled={isExecuting}
          className="w-10 h-10 flex items-center justify-center text-cyber-terminal/40 hover:text-cyber-accent hover:bg-cyber-accent/10 transition-colors rounded disabled:opacity-50"
          title="Run code"
        >
          <Play className="w-5 h-5" />
        </button>

        <button
          className="w-10 h-10 flex items-center justify-center text-cyber-terminal/40 hover:text-cyber-terminal hover:bg-cyber-terminal/10 transition-colors rounded"
          title="Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}

export function LanguageSelector() {
  const { language, setLanguage } = useCompilerStore()

  return (
    <div className="flex items-center gap-1 bg-cyber-dark/50 px-3 py-2 border-r border-cyber-terminal/10">
      <Zap className="w-4 h-4 text-cyber-accent" />
      <span className="text-xs text-cyber-terminal/60 mr-2">LANG:</span>
      {SUPPORTED_LANGUAGES.map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={`px-2 py-1 text-xs rounded transition-colors ${
            language === lang
              ? 'bg-cyber-terminal/20 text-cyber-terminal'
              : 'text-cyber-terminal/40 hover:text-cyber-terminal hover:bg-cyber-terminal/10'
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  )
}