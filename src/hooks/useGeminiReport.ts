import { useState, useCallback } from 'react'
import { SWOTData } from '../types/swot'
import { callGeminiAPI } from '../services/geminiAPI'

interface UseGeminiReportReturn {
  report: string | null
  loading: boolean
  error: string | null
  generateReport: (data: SWOTData) => Promise<void>
  reset: () => void
}

export function useGeminiReport(): UseGeminiReportReturn {
  const [report, setReport] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generateReport = useCallback(async (data: SWOTData) => {
    setLoading(true)
    setError(null)
    setReport(null)

    try {
      const reportText = await callGeminiAPI(data)
      setReport(reportText)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate report'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }, [])

  const reset = useCallback(() => {
    setReport(null)
    setLoading(false)
    setError(null)
  }, [])

  return {
    report,
    loading,
    error,
    generateReport,
    reset,
  }
}
