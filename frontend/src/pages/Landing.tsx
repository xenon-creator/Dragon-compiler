import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Terminal, Code2, Shield, Zap, ChevronRight, Github } from 'lucide-react'
import './Landing.css'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col bg-[#050505] text-[#e6edf3] relative font-sans selection:bg-[#22c55e]/30">
      <div className="bg-grid-pattern" />
      <div className="hero-glow" />

      {/* Navbar */}
      <header className="nav-glass w-full z-50 shrink-0">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#0d1117] border border-[rgba(255,255,255,0.08)] flex items-center justify-center">
              <Terminal className="w-4 h-4 text-[#22c55e]" />
            </div>
            <span className="font-semibold tracking-wide text-sm font-mono">DRAGON COMPILER</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {['Features', 'Docs', 'About'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-[#9ca3af] hover:text-[#e6edf3] transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          <div>
            <button
              onClick={() => navigate('/compiler')}
              className="px-4 py-2 text-sm font-medium border border-[rgba(255,255,255,0.08)] rounded-md text-[#e6edf3] hover:bg-[#0d1117] transition-colors flex items-center gap-2"
            >
              Launch Terminal
              <ChevronRight className="w-4 h-4 text-[#9ca3af]" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content - Flex grow to center vertically */}
      <main className="flex-1 w-full relative z-10 flex flex-col justify-center px-6 py-4">
        <div className="max-w-7xl mx-auto w-full flex flex-col gap-10 lg:gap-14">
          
          {/* Hero Section */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(255,255,255,0.08)] bg-[#0d1117] mb-6">
                <span className="w-2 h-2 rounded-full bg-[#22c55e]" />
                <span className="text-xs font-medium text-[#9ca3af]">Secure Multi-Language Compiler</span>
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                DRAGON COMPILER
              </h1>
              
              <h2 className="text-xl lg:text-2xl text-[#9ca3af] font-medium mb-4">
                Code. Compile. Run.
              </h2>
              
              <p className="text-[#9ca3af] text-base mb-8 leading-relaxed max-w-lg">
                A fast, secure, and modern online compiler built for developers. Experience a premium terminal-based workflow right in your browser.
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => navigate('/compiler')}
                  className="btn-primary px-5 py-2.5 text-sm rounded-md font-medium flex items-center gap-2"
                >
                  <Terminal className="w-4 h-4" />
                  Launch Terminal
                </button>
                <button
                  className="btn-secondary px-5 py-2.5 text-sm rounded-md font-medium flex items-center gap-2"
                >
                  View Documentation
                </button>
              </div>
            </motion.div>

            {/* Right Column: Terminal Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-[500px] mx-auto lg:ml-auto"
            >
              <div className="terminal-preview-card font-mono text-[13px] leading-relaxed shadow-2xl">
                <div className="terminal-header gap-2 py-2.5 px-4">
                  <div className="flex gap-2 mr-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#eab308]/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e]/80" />
                  </div>
                  <div className="flex-1 text-center text-[#9ca3af] text-xs font-medium">bash - dragon@compiler</div>
                </div>
                <div className="p-4 min-h-[220px]">
                  <div className="mb-3">
                    <span className="text-prompt">dragon@compiler:~$</span>{' '}
                    <span className="text-command">python app.py</span>
                  </div>
                  <div className="text-output mb-3">
                    Hello World
                  </div>
                  <div className="text-success mb-5">
                    Execution completed successfully
                  </div>
                  <div>
                    <span className="text-prompt">dragon@compiler:~$</span>
                    <span className="cursor-blink" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Features Section */}
          <div id="features" className="w-full">
            <div className="grid md:grid-cols-4 gap-4">
              {[
                {
                  icon: Code2,
                  title: 'Multi-Language Support',
                  desc: 'Run Python, JS, C++, Go, Rust instantly.',
                },
                {
                  icon: Shield,
                  title: 'Secure Execution',
                  desc: 'Fully isolated, ephemeral Docker environments.',
                },
                {
                  icon: Zap,
                  title: 'Fast Performance',
                  desc: 'Optimized runtimes for millisecond execution.',
                },
                {
                  icon: Terminal,
                  title: 'Terminal Workflow',
                  desc: 'Familiar command-line interface built for devs.',
                },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="feature-card p-5"
                >
                  <div className="w-8 h-8 rounded border border-[rgba(255,255,255,0.08)] bg-[#0d1117] flex items-center justify-center mb-3">
                    <feature.icon className="w-4 h-4 text-[#9ca3af]" />
                  </div>
                  <h3 className="text-sm font-semibold mb-1.5">{feature.title}</h3>
                  <p className="text-[#9ca3af] text-xs leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[rgba(255,255,255,0.05)] bg-[#050505] relative z-10 shrink-0">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between text-xs text-[#9ca3af]">
          <div className="flex items-center gap-2">
            <span>Dragon Compiler © 2026</span>
            <span>•</span>
            <span>Built for developers</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#e6edf3] transition-colors flex items-center gap-2">
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}