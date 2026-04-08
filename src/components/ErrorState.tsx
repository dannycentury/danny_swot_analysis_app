import { AlertCircle, RefreshCw } from 'lucide-react'

interface ErrorStateProps {
  error: string
  onRetry: () => void
  onBack: () => void
}

export default function ErrorState({ error, onRetry, onBack }: ErrorStateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <AlertCircle className="text-red-600" size={32} />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Report Generation Failed
          </h1>
          
          <p className="text-gray-600 text-center mb-6">
            Sorry, we encountered an issue while generating your report.
          </p>

          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <p className="text-sm font-mono text-red-900 break-words">
              {error}
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h3 className="font-bold text-blue-900 mb-2">What could help:</h3>
            <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
              <li>Check your internet connection</li>
              <li>Verify your API key is correctly configured</li>
              <li>Try again in a moment</li>
              <li>Contact support if the issue persists</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onRetry}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg transition-colors"
            >
              <RefreshCw size={20} />
              Try Again
            </button>
            <button
              onClick={onBack}
              className="bg-gray-600 hover:bg-gray-700 text-white font-bold px-6 py-3 rounded-lg transition-colors"
            >
              Back to Analysis
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
