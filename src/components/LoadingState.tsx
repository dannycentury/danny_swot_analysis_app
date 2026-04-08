import { Zap } from 'lucide-react'

interface LoadingStateProps {
  objective: string
}

const messages = [
  "Analyzing your SWOT factors...",
  "Identifying key patterns...",
  "Generating strategic recommendations...",
  "Crafting actionable insights...",
  "Finalizing your report...",
]

export default function LoadingState({ objective }: LoadingStateProps) {
  const randomMessage = messages[Math.floor(Math.random() * messages.length)]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-12">
          {/* Animated Spinner */}
          <div className="flex justify-center mb-8">
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-spin"></div>
              <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                <Zap className="text-blue-600 animate-pulse" size={32} />
              </div>
            </div>
          </div>

          {/* Status Text */}
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
            Generating Your Report
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Our AI consultant is analyzing your SWOT data...
          </p>

          {/* Objective Preview */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6 mb-8">
            <p className="text-sm font-semibold text-blue-900 mb-2">Analyzing Objective</p>
            <p className="text-gray-900 font-medium">{objective}</p>
          </div>

          {/* Rotating Messages */}
          <div className="text-center">
            <p className="text-blue-600 font-semibold mb-6 min-h-6">
              {randomMessage}
            </p>

            {/* Progress Bars */}
            <div className="space-y-2">
              {messages.map((msg, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="text-xs text-gray-600 w-32 text-right truncate">
                    {msg}
                  </span>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 animate-pulse rounded-full"
                      style={{
                        width: `${Math.random() * 100}%`,
                        animation: `progress 2s ease-in-out infinite`,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Estimated Time */}
          <p className="text-center text-sm text-gray-600 mt-8">
            This typically takes 2-5 seconds
          </p>
        </div>
      </div>

      <style>{`
        @keyframes progress {
          0% { width: 0%; }
          50% { width: 100%; }
          100% { width: 0%; }
        }
      `}</style>
    </div>
  )
}
