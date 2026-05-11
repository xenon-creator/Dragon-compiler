import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Sidebar, { LanguageSelector } from '../components/Sidebar'
import Terminal from '../components/Terminal'
import CodeEditor from '../components/CodeEditor'
import OutputConsole from '../components/OutputConsole'
import PythonLibraries from '../components/PythonLibraries'
import { useCompilerStore } from '../store/compilerStore'
import { executeCode } from '../services/api'
import { FolderOpen, Terminal as TerminalIcon, FileCode } from 'lucide-react'

export default function Compiler() {
  const { language, code, setOutput, isExecuting, setIsExecuting } = useCompilerStore()

  useEffect(() => {
    const handleKeyDown = async (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault()
        if (!isExecuting) {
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
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [language, code, isExecuting, setOutput, setIsExecuting])

  return (
    <div className="h-screen flex flex-col bg-cyber-black">
      <div className="scanline-overlay opacity-30" />
      <Navbar />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        
        <div className="flex-1 flex flex-col">
          <div className="h-10 bg-cyber-dark/50 border-b border-cyber-terminal/10 flex items-center justify-between px-2">
            <div className="flex items-center gap-1">
              <FolderOpen className="w-4 h-4 text-cyber-terminal/30" />
              <FileCode className="w-4 h-4 text-cyber-terminal/30" />
              <TerminalIcon className="w-4 h-4 text-cyber-terminal/30" />
            </div>
            <LanguageSelector />
          </div>
          
          <div className="flex-1 flex overflow-hidden">
            <motion.div 
              className="flex-1 flex flex-col lg:flex-row"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="flex-1 flex flex-col min-h-0 lg:basis-1/2">
                <div className="flex-none h-[55%]">
                  <CodeEditor />
                </div>
                <div className="flex-none h-[45%] border-t border-cyber-terminal/20">
                  <OutputConsole />
                </div>
                <PythonLibraries />
              </div>
              
              <div className="h-64 lg:h-auto lg:w-96 lg:border-l border-cyber-terminal/20">
                <Terminal />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}