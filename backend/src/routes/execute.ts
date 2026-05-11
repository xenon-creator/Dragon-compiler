import { Router } from 'express'
import type { Request, Response } from 'express'
import { executeCode } from '../services/executor.js'

export const executeRouter = Router()

executeRouter.post('/execute', async (req: Request, res: Response) => {
  try {
    const { language, code } = req.body

    if (!language || !code) {
      res.status(400).json({
        error: 'Missing required fields: language and code are required',
      })
      return
    }

    const validLanguages = ['python', 'javascript', 'typescript', 'cpp', 'c', 'java', 'ruby', 'go', 'rust', 'php']
    if (!validLanguages.includes(language)) {
      res.status(400).json({
        error: `Invalid language. Supported: ${validLanguages.join(', ')}`,
      })
      return
    }

    const result = await executeCode(language, code)
    res.json(result)
  } catch (error) {
    console.error('Execution error:', error)
    res.status(500).json({
      error: 'Execution failed',
      message: error instanceof Error ? error.message : 'Unknown error',
    })
  }
})