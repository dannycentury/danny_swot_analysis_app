import { FormStep } from '../types/swot'

interface StepProgressBarProps {
  currentStep: FormStep
}

const STEPS: { id: FormStep; label: string; index: number }[] = [
  { id: 'objective', label: 'Objective', index: 1 },
  { id: 'internal', label: 'Internal Factors', index: 2 },
  { id: 'external', label: 'External Factors', index: 3 },
  { id: 'review', label: 'Review', index: 4 },
]

export default function StepProgressBar({ currentStep }: StepProgressBarProps) {
  const currentIndex = STEPS.find(s => s.id === currentStep)?.index || 1
  const progress = (currentIndex / STEPS.length) * 100

  return (
    <div className="mb-12">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-3">
          {STEPS.map((step) => (
            <div key={step.id} className="flex flex-col items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 transition-all ${
                  step.index <= currentIndex
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {step.index}
              </div>
              <span
                className={`text-xs sm:text-sm font-medium text-center ${
                  step.index <= currentIndex ? 'text-blue-600' : 'text-gray-500'
                }`}
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>

        {/* Progress line */}
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}
