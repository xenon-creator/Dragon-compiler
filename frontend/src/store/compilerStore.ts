import { create } from 'zustand'
import type { Language, ExecutionResult, TerminalCommand } from '../types'
import { DEFAULT_CODE } from '../types'

interface CompilerStore {
  language: Language
  code: string
  output: ExecutionResult | null
  isExecuting: boolean
  terminalHistory: TerminalCommand[]
  isTerminalOpen: boolean
  
  setLanguage: (language: Language) => void
  setCode: (code: string) => void
  setOutput: (output: ExecutionResult | null) => void
  setIsExecuting: (isExecuting: boolean) => void
  addTerminalCommand: (command: TerminalCommand) => void
  clearTerminalHistory: () => void
  setIsTerminalOpen: (isOpen: boolean) => void
}

export const useCompilerStore = create<CompilerStore>((set) => ({
  language: 'python',
  code: DEFAULT_CODE.python,
  output: null,
  isExecuting: false,
  terminalHistory: [],
  isTerminalOpen: true,
  
  setLanguage: (language) => set({ 
    language,
    code: DEFAULT_CODE[language],
    output: null,
  }),
  
  setCode: (code) => set({ code }),
  
  setOutput: (output) => set({ output }),
  
  setIsExecuting: (isExecuting) => set({ isExecuting }),
  
  addTerminalCommand: (command) => set((state) => ({
    terminalHistory: [...state.terminalHistory, command],
  })),
  
  clearTerminalHistory: () => set({ terminalHistory: [] }),
  
  setIsTerminalOpen: (isTerminalOpen) => set({ isTerminalOpen }),
}))