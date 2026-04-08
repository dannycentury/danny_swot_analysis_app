import { useState } from 'react'
import { AlertCircle } from 'lucide-react'

interface Step1ProblemStatementProps {
  objective: string
  onObjectiveChange: (value: string) => void
  onNext: () => void
}

export default function Step1ProblemStatement({
  objective,
  onObjectiveChange,
  onNext,
}: Step1ProblemStatementProps) {
  const [error, setError] = useState('')

  const handleNext = () => {
    if (!objective.trim()) {
      setError('Please enter your objective or problem statement')
      return
    }
    setError('')
    onNext()
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Objective</h2>
        <p className="text-lg text-gray-600">
          Define the specific problem or goal you are analyzing.
        </p>
      </div>

      {/* Input Section */}
      <div className="bg-white rounded-lg border-2 border-gray-200 p-8 mb-8">
        <textarea
          value={objective}
          onChange={(e) => {
            onObjectiveChange(e.target.value)
            setError('')
          }}
          placeholder="Example: I want to start a sustainable fashion brand for Gen Z consumers..."
          className="w-full h-32 p-4 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none resize-none text-base"
        />

        {/* Character count */}
        <div className="mt-3 text-sm text-gray-500">
          {objective.length} characters
        </div>

        {/* Error message */}
        {error && (
          <div className="mt-4 flex gap-2 items-start bg-red-50 border border-red-200 rounded-lg p-4">
            <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}
      </div>

      {/* Guidance Box */}
      <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6 mb-12">
        <h3 className="font-bold text-blue-900 mb-2">💡 Tip</h3>
        <p className="text-blue-800 text-sm">
          Be specific. Instead of "improve my business," try "become the leading sustainable 
          option for eco-conscious Gen Z shoppers in the US." This will help you identify 
          more relevant SWOT factors.
        </p>
      </div>

      {/* Navigation */}
      <div className="flex justify-end">
        <button
          onClick={handleNext}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-lg transition-colors"
        >
          Next: Internal Factors →
        </button>
      </div>
    </div>
  )
}
