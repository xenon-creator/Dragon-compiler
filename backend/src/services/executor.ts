import { spawn, execSync } from 'child_process'
import { writeFile, rm, mkdir } from 'fs/promises'
import { join, resolve } from 'path'
import { v4 as uuidv4 } from 'uuid'

const TEMP_DIR = './temp'
const ABS_TEMP_DIR = resolve(process.cwd(), TEMP_DIR)

export interface ExecutionResult {
  stdout: string
  stderr: string
  executionTime: string
  exitCode: number
}

// Ensure Docker is available
try {
  execSync('docker --version', { stdio: 'ignore' })
  console.log("✅ Docker is available. Sandboxing enabled.")
} catch {
  console.error("❌ Docker is not running or not installed. Executions will fail.")
}

const RUNTIME_IMAGES: Record<string, string> = {
  python: 'python:3.11-alpine',
  javascript: 'node:20-alpine',
  typescript: 'denoland/deno:alpine', // Deno runs TS natively and securely
  cpp: 'gcc:13',
  c: 'gcc:13',
  java: 'openjdk:21-slim',
  ruby: 'ruby:3.2-alpine',
  go: 'golang:1.21-alpine',
  rust: 'rust:1.74-alpine',
  php: 'php:8.2-cli-alpine',
}

async function cleanup(dir: string) {
  try {
    await rm(dir, { recursive: true, force: true })
  } catch {
    // Ignore cleanup errors
  }
}

export async function executeCode(
  language: string,
  code: string
): Promise<ExecutionResult> {
  const startTime = Date.now()
  const uuid = uuidv4()
  
  // Create an isolated directory for this specific execution to prevent race conditions
  const executionDir = join(ABS_TEMP_DIR, uuid)
  await mkdir(executionDir, { recursive: true })

  const image = RUNTIME_IMAGES[language]
  if (!image) {
    await cleanup(executionDir)
    throw new Error(`Unsupported language: ${language}`)
  }

  let fileName: string
  let compileCmd: string | null = null
  let runCmd: string

  switch (language) {
    case 'python':
      fileName = 'main.py'
      runCmd = `python ${fileName}`
      break
    case 'javascript':
      fileName = 'main.js'
      runCmd = `node ${fileName}`
      break
    case 'typescript':
      fileName = 'main.ts'
      runCmd = `deno run ${fileName}`
      break
    case 'cpp':
      fileName = 'main.cpp'
      compileCmd = `g++ -O2 ${fileName} -o main`
      runCmd = `./main`
      break
    case 'c':
      fileName = 'main.c'
      compileCmd = `gcc -O2 ${fileName} -o main`
      runCmd = `./main`
      break
    case 'java':
      fileName = 'Main.java'
      compileCmd = `javac ${fileName}`
      runCmd = `java Main`
      break
    case 'ruby':
      fileName = 'main.rb'
      runCmd = `ruby ${fileName}`
      break
    case 'go':
      fileName = 'main.go'
      runCmd = `GO111MODULE=off go run ${fileName}`
      break
    case 'rust':
      fileName = 'main.rs'
      compileCmd = `rustc ${fileName}`
      runCmd = `./main`
      break
    case 'php':
      fileName = 'main.php'
      runCmd = `php ${fileName}`
      break
    default:
      await cleanup(executionDir)
      throw new Error(`Unsupported language: ${language}`)
  }

  const filePath = join(executionDir, fileName)
  await writeFile(filePath, code)

  // Construct the shell command to run inside Docker
  const innerCmd = compileCmd ? `${compileCmd} && ${runCmd}` : runCmd

  // Security limits: Memory 256m, CPUs 0.5, no network (except loopback)
  // The first time a language is run, docker will pull the image which might take some time.
  const dockerCmd = `docker run --rm --memory="256m" --cpus="0.5" --network="none" -v "${executionDir}:/app" -w /app ${image} sh -c "${innerCmd}"`

  return new Promise((resolve) => {
    let stdout = ''
    let stderr = ''
    let killed = false

    const proc = spawn(dockerCmd, {
      shell: true,
      timeout: 30000, // 30s timeout to allow for image pulling on first run
    })

    const timeout = setTimeout(() => {
      killed = true
      proc.kill('SIGKILL')
      resolve({
        stdout,
        stderr: stderr || 'Execution timed out after 30 seconds (this may happen if Docker is pulling an image for the first time).',
        executionTime: '30000ms',
        exitCode: 124,
      })
    }, 30000)

    proc.stdout?.on('data', (data) => {
      stdout += data.toString()
    })

    proc.stderr?.on('data', (data) => {
      stderr += data.toString()
    })

    proc.on('close', async (code) => {
      clearTimeout(timeout)
      await cleanup(executionDir)

      // Docker exit code 125 means docker run failed entirely (e.g. invalid volume mount or daemon down)
      if (code === 125) {
         resolve({
          stdout: '',
          stderr: `Sandbox Error: Docker failed to start container. Check if Docker Desktop is running and allows mounting ${executionDir}.\n\nDetails: ${stderr}`,
          executionTime: `${Date.now() - startTime}ms`,
          exitCode: 125,
        })
        return
      }

      resolve({
        stdout: stdout.slice(0, 50000), // Max 50k chars
        stderr: stderr.slice(0, 50000),
        executionTime: `${Date.now() - startTime}ms`,
        exitCode: code ?? 0,
      })
    })

    proc.on('error', async (error) => {
      clearTimeout(timeout)
      await cleanup(executionDir)
      resolve({
        stdout: '',
        stderr: `Execution System Error: ${error.message}`,
        executionTime: `${Date.now() - startTime}ms`,
        exitCode: 1,
      })
    })
  })
}