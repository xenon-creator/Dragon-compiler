import { useRef, useEffect } from 'react'
import Editor, { type OnMount } from '@monaco-editor/react'
import type { editor } from 'monaco-editor'
import { useCompilerStore } from '../store/compilerStore'
import { LANGUAGE_EXTENSIONS, type Language } from '../types'

const MONACO_LANGUAGE_MAP: Record<Language, string> = {
  python: 'python',
  javascript: 'javascript',
  typescript: 'typescript',
  cpp: 'cpp',
  c: 'c',
  java: 'java',
  ruby: 'ruby',
  go: 'go',
  rust: 'rust',
  php: 'php',
}

const MONACO_THEME = {
  base: 'vs-dark' as const,
  inherit: true,
  rules: [
    { token: 'comment', foreground: '6a9955' },
    { token: 'keyword', foreground: '569cd6' },
    { token: 'string', foreground: 'ce9178' },
    { token: 'number', foreground: 'b5cea8' },
    { token: 'function', foreground: 'dcdcaa' },
  ],
  colors: {
    'editor.background': '#0a0a0a',
    'editor.foreground': '#00ff88',
    'editor.lineHighlightBackground': '#00ff8810',
    'editor.selectionBackground': '#00ff8830',
    'editorCursor.foreground': '#00ff88',
    'editorLineNumber.foreground': '#00ff8840',
    'editorLineNumber.activeForeground': '#00ff88',
    'editor.inactiveSelectionBackground': '#00ff8820',
  },
}

export default function CodeEditor() {
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null)
  const monacoRef = typeof window !== 'undefined' ? (window as unknown as { monaco?: typeof import('monaco-editor') }).monaco : null
  const { language, code, setCode } = useCompilerStore()

  const handleEditorMount: OnMount = (editor, monaco) => {
    editorRef.current = editor
    
    monaco.editor.defineTheme('dragon-theme', MONACO_THEME)
    monaco.editor.setTheme('dragon-theme')
    
    editor.updateOptions({
      fontFamily: 'JetBrains Mono, Fira Code, monospace',
      fontSize: 14,
      lineHeight: 1.6,
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      wordWrap: 'on',
      automaticLayout: true,
      tabSize: 4,
      insertSpaces: true,
      renderWhitespace: 'selection',
      cursorBlinking: 'smooth',
      cursorSmoothCaretAnimation: 'on',
      smoothScrolling: true,
      padding: { top: 16, bottom: 16 },
    })
  }

  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      setCode(value)
    }
  }

  useEffect(() => {
    if (editorRef.current && monacoRef) {
      const model = editorRef.current.getModel()
      if (model) {
        monacoRef.editor.setModelLanguage(model, MONACO_LANGUAGE_MAP[language])
      }
    }
  }, [language])

  return (
    <div className="h-full min-h-[400px] bg-cyber-black cyber-border flex flex-col">
      <div className="border-b border-cyber-terminal/10 px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs text-cyber-terminal/50">main.{LANGUAGE_EXTENSIONS[language]}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-cyber-terminal/30">
          <span>UTF-8</span>
          <span>LF</span>
          <span className="uppercase">{language}</span>
        </div>
      </div>
      
      <div className="flex-1">
        <Editor
          height="100%"
          language={MONACO_LANGUAGE_MAP[language]}
          value={code}
          onChange={handleEditorChange}
          onMount={handleEditorMount}
          theme="vs-dark"
          loading={
            <div className="h-full flex items-center justify-center text-cyber-terminal/50">
              <span>Loading editor...</span>
            </div>
          }
          options={{
            fontFamily: 'JetBrains Mono, Fira Code, monospace',
            fontSize: 14,
            lineHeight: 1.6,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            automaticLayout: true,
            tabSize: 4,
            insertSpaces: true,
            renderWhitespace: 'selection',
            cursorBlinking: 'smooth',
            cursorSmoothCaretAnimation: 'on',
            smoothScrolling: true,
            padding: { top: 16, bottom: 16 },
          }}
        />
      </div>
    </div>
  )
}