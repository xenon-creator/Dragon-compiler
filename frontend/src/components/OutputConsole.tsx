import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle, Clock, Cpu } from 'lucide-react'
import { useCompilerStore } from '../store/compilerStore'

export default function OutputConsole() {
  const outputRef = useRef<HTMLDivElement>(null)
  const { output, isExecuting, language } = useCompilerStore()

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [output])

  return (
    <div className="h-full min-h-[200px] bg-cyber-black cyber-border flex flex-col">
      <div className="border-b border-cyber-terminal/10 px-3 py-2 flex items-center gap-2">
        <AlertCircle className="w-4 h-4 text-cyber-terminal/50" />
        <span className="text-xs text-cyber-terminal/50">Output Console</span>
        {output && (
          <div className="ml-auto flex items-center gap-3 text-xs text-cyber-terminal/30">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {output.executionTime}
            </span>
            <span className="flex items-center gap-1">
              <Cpu className="w-3 h-3" />
              {language}
            </span>
          </div>
        )}
      </div>
      
      <div 
        ref={outputRef}
        className="flex-1 overflow-y-auto p-3 font-mono text-sm"
      >
        {!output && !isExecuting && (
          <div className="text-cyber-terminal/30 text-xs">
            Run your code using "run" command or Ctrl+Enter
          </div>
        )}
        
        {isExecuting && (
          <div className="flex items-center gap-2 text-cyber-warning">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="w-4 h-4 border-2 border-cyber-warning/30 border-t-cyber-warning rounded-full"
            />
            <span className="text-xs">Executing {language} code...</span>
          </div>
        )}
        
        {output && (
          <div className="space-y-2">
            {output.stdout && (
              <pre className="text-cyber-terminal whitespace-pre-wrap text-xs">
                {output.stdout}
              </pre>
            )}
            
            {output.stderr && (
              <pre className="text-cyber-error whitespace-pre-wrap text-xs">
                {output.stderr}
              </pre>
            )}
            
            {!output.stdout && !output.stderr && (
              <div className="flex items-center gap-2 text-cyber-terminal/50">
                <CheckCircle className="w-4 h-4" />
                <span className="text-xs">Execution complete (no output)</span>
              </div>
            )}
            
            <div className="pt-2 mt-2 border-t border-cyber-terminal/10 flex items-center gap-2 text-xs text-cyber-terminal/30">
              <CheckCircle className="w-3 h-3 text-cyber-terminal" />
              <span>Exit code: {output.exitCode}</span>
              <span className="ml-2">Time: {output.executionTime}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}