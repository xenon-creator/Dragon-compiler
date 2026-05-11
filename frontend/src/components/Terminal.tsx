import { useState, useRef, useEffect, useCallback, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCompilerStore } from '../store/compilerStore'
import { executeCode } from '../services/api'
import { SUPPORTED_LANGUAGES, LANGUAGE_DISPLAY_NAMES, type Language } from '../types'

const AVAILABLE_COMMANDS = [
  'help',
  'langs',
  'use',
  'run',
  'clear',
  'theme',
]

export default function Terminal() {
  const [input, setInput] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  
  const {
    language,
    setLanguage,
    code,
    setOutput,
    isExecuting,
    setIsExecuting,
    addTerminalCommand,
    terminalHistory,
  } = useCompilerStore()

  const focusInput = useCallback(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    focusInput()
  }, [focusInput])

  useEffect(() => {
    const handleClick = () => focusInput()
    const container = containerRef.current
    container?.addEventListener('click', handleClick)
    return () => container?.removeEventListener('click', handleClick)
  }, [focusInput])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInput(value)
    
    if (value.trim()) {
      const filtered = AVAILABLE_COMMANDS.filter((cmd) =>
        cmd.startsWith(value.toLowerCase())
      )
      setSuggestions(filtered)
      setShowSuggestions(filtered.length > 0 && filtered[0] !== value.toLowerCase())
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  const executeCommand = async (cmd: string) => {
    const parts = cmd.trim().toLowerCase().split(/\s+/)
    const command = parts[0]
    const args = parts.slice(1)

    const addToHistory = (output: string) => {
      addTerminalCommand({
        id: crypto.randomUUID(),
        command: cmd,
        output,
        timestamp: new Date(),
      })
    }

    switch (command) {
      case 'help':
        addToHistory(`Available commands:
  help     - Show this help message
  langs    - List available languages
  use <lang> - Switch to specified language
  run      - Execute current code
  clear    - Clear terminal history
  theme    - Switch theme (matrix/default)`)
        break

      case 'langs':
        addToHistory(`Available languages:
${SUPPORTED_LANGUAGES.map((lang) => 
  `  ${lang.padEnd(12)} - ${LANGUAGE_DISPLAY_NAMES[lang]}`
).join('\n')}
Current: ${language}`)
        break

      case 'use':
        if (!args[0]) {
          addToHistory('Usage: use <language>')
          break
        }
        const targetLang = args[0] as Language
        if (!SUPPORTED_LANGUAGES.includes(targetLang)) {
          addToHistory(`Error: Unknown language "${args[0]}". Use "langs" to see available languages.`)
          break
        }
        setLanguage(targetLang)
        addToHistory(`Switched to ${LANGUAGE_DISPLAY_NAMES[targetLang]}`)
        break

      case 'run':
        if (isExecuting) {
          addToHistory('Already executing...')
          break
        }
        addToHistory(`Executing ${LANGUAGE_DISPLAY_NAMES[language]} code...`)
        setIsExecuting(true)
        try {
          const result = await executeCode(language, code)
          setOutput(result)
          addToHistory(result.stdout || result.stderr || 'Execution complete (no output)')
        } catch (error) {
          const errorMsg = error instanceof Error ? error.message : 'Execution failed'
          addToHistory(`Error: ${errorMsg}`)
        } finally {
          setIsExecuting(false)
        }
        break

      case 'clear':
        useCompilerStore.getState().clearTerminalHistory()
        break

      case 'theme':
        addToHistory('Theme: Customizing in future update')
        break

      case '':
        break

      default:
        addToHistory(`Command not found: ${command}. Type "help" for available commands.`)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    
    executeCommand(input)
    setInput('')
    setShowSuggestions(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab' && suggestions.length > 0) {
      e.preventDefault()
      setInput(suggestions[0])
      setShowSuggestions(false)
    } else if (e.key === 'ArrowUp' && suggestions.length > 0) {
      e.preventDefault()
      const currentIndex = suggestions.indexOf(input)
      if (currentIndex > 0) {
        setInput(suggestions[currentIndex - 1])
      }
    } else if (e.key === 'ArrowDown' && suggestions.length > 0) {
      e.preventDefault()
      const currentIndex = suggestions.indexOf(input)
      if (currentIndex < suggestions.length - 1) {
        setInput(suggestions[currentIndex + 1])
      }
    }
  }

  return (
    <div 
      ref={containerRef}
      className="h-full min-h-[300px] bg-cyber-black cyber-border flex flex-col"
      onClick={focusInput}
    >
      <div className="border-b border-cyber-terminal/10 px-3 py-2 flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-cyber-error/50" />
        <div className="w-3 h-3 rounded-full bg-cyber-warning/50" />
        <div className="w-3 h-3 rounded-full bg-cyber-terminal/50" />
        <span className="ml-3 text-xs text-cyber-terminal/50">dragon@terminal</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 font-mono text-sm">
        <div className="text-cyber-terminal/40 text-xs mb-2">
          Type 'help' for available commands
        </div>
        
        {terminalHistory.map((entry) => (
          <div key={entry.id} className="mb-1">
            <div>
              <span className="text-cyber-accent">$</span>
              <span className="text-cyber-terminal/60 ml-1">{entry.command}</span>
            </div>
            {entry.output && (
              <pre className="text-cyber-terminal/80 whitespace-pre-wrap mt-1 ml-2 text-xs">
                {entry.output}
              </pre>
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="relative border-t border-cyber-terminal/10 p-3">
        <AnimatePresence>
          {showSuggestions && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-full left-3 mb-1 flex gap-1"
            >
              {suggestions.map((s) => (
                <span
                  key={s}
                  className="px-2 py-1 text-xs text-cyber-terminal/50 bg-cyber-dark border border-cyber-terminal/20"
                >
                  {s}
                </span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        
        <div className="flex items-center gap-2">
          <span className="text-cyber-accent">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-cyber-terminal outline-none font-mono text-sm"
            placeholder="Enter command..."
            spellCheck={false}
            autoComplete="off"
          />
          {isExecuting && (
            <motion.span
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="text-cyber-warning text-xs"
            >
              RUNNING
            </motion.span>
          )}
        </div>
      </form>
    </div>
  )
}