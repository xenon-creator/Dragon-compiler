import axios from 'axios'
import type { ExecutionResult, Language } from '../types'

const API_BASE_URL = '/api'

export const executeCode = async (
  language: Language,
  code: string
): Promise<ExecutionResult> => {
  const response = await axios.post<ExecutionResult>(`${API_BASE_URL}/execute`, {
    language,
    code,
  })
  return response.data
}