import { useState } from 'react'
import { SWOTData, FormStep, emptySWOTData } from '../types/swot'
import StepProgressBar from './StepProgressBar'
import Step1ProblemStatement from './Step1ProblemStatement'
import Step2InternalFactors from './Step2InternalFactors'
import Step3ExternalFactors from './Step3ExternalFactors'
import Step4ReviewScreen from './Step4ReviewScreen'
import { CheckCircle } from 'lucide-react'

interface AnalysisFormProps {
  onAnalysisComplete?: (data: SWOTData) => void
}

export default function AnalysisForm({ onAnalysisComplete }: AnalysisFormProps) {
  const [currentStep, setCurrentStep] = useState<FormStep>('objective')
  const [formData, setFormData] = useState<SWOTData>(emptySWOTData)
  const [isComplete, setIsComplete] = useState(false)

  const handleObjectiveChange = (value: string) => {
    setFormData(prev => ({ ...prev, objective: value }))
  }

  const handleStrengthsChange = (values: string[]) => {
    setFormData(prev => ({ ...prev, strengths: values }))
  }

  const handleWeaknessesChange = (values: string[]) => {
    setFormData(prev => ({ ...prev, weaknesses: values }))
  }

  const handleOpportunitiesChange = (values: string[]) => {
    setFormData(prev => ({ ...prev, opportunities: values }))
  }

  const handleThreatsChange = (values: string[]) => {
    setFormData(prev => ({ ...prev, threats: values }))
  }

  const handleBack = () => {
    const steps: FormStep[] = ['objective', 'internal', 'external', 'review']
    const currentIndex = steps.indexOf(currentStep)
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1])
    }
  }

  const handleNext = () => {
    const steps: FormStep[] = ['objective', 'internal', 'external', 'review']
    const currentIndex = steps.indexOf(currentStep)
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1])
    }
  }

  const handleEdit = (step: 'objective' | 'internal' | 'external') => {
    setCurrentStep(step === 'objective' ? 'objective' : 'internal')
  }

  const handleGenerateReport = () => {
    setIsComplete(true)
    onAnalysisComplete?.(formData)
  }

  if (isComplete) {
    return (
      <div className="min-h-screen bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Success Screen */}
          <div className="text-center py-12">
            <div className="flex justify-center mb-6">
              <div className="bg-green-100 rounded-full p-6">
                <CheckCircle className="text-green-600" size={64} />
              </div>
            </div>

            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Analysis Complete! 🎉
            </h2>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Your SWOT analysis has been created successfully. Your report is being generated...
            </p>

            {/* Data Summary */}
            <div className="bg-gray-50 rounded-lg p-8 mb-8 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Your Analysis Data</h3>

              <div className="mb-8 text-left">
                <p className="text-sm text-gray-600 mb-2">Objective</p>
                <p className="text-base text-gray-900">{formData.objective}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white rounded p-4">
                  <p className="text-2xl font-bold text-green-600">
                    {formData.strengths.filter(s => s.trim()).length}
                  </p>
                  <p className="text-sm text-gray-600">Strengths</p>
                </div>
                <div className="bg-white rounded p-4">
                  <p className="text-2xl font-bold text-amber-600">
                    {formData.weaknesses.filter(w => w.trim()).length}
                  </p>
                  <p className="text-sm text-gray-600">Weaknesses</p>
                </div>
                <div className="bg-white rounded p-4">
                  <p className="text-2xl font-bold text-blue-600">
                    {formData.opportunities.filter(o => o.trim()).length}
                  </p>
                  <p className="text-sm text-gray-600">Opportunities</p>
                </div>
                <div className="bg-white rounded p-4">
                  <p className="text-2xl font-bold text-red-600">
                    {formData.threats.filter(t => t.trim()).length}
                  </p>
                  <p className="text-sm text-gray-600">Threats</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  setIsComplete(false)
                  setCurrentStep('objective')
                  setFormData(emptySWOTData)
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-lg transition-colors"
              >
                Create Another Analysis
              </button>

              <button
                onClick={() => window.location.href = '/'}
                className="bg-gray-600 hover:bg-gray-700 text-white font-bold px-8 py-3 rounded-lg transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Bar */}
        <StepProgressBar currentStep={currentStep} />

        {/* Form Content */}
        <div className="bg-white rounded-lg shadow-md p-8 sm:p-12">
          {currentStep === 'objective' && (
            <Step1ProblemStatement
              objective={formData.objective}
              onObjectiveChange={handleObjectiveChange}
              onNext={handleNext}
            />
          )}

          {currentStep === 'internal' && (
            <Step2InternalFactors
              strengths={formData.strengths}
              weaknesses={formData.weaknesses}
              onStrengthsChange={handleStrengthsChange}
              onWeaknessesChange={handleWeaknessesChange}
              onBack={handleBack}
              onNext={handleNext}
            />
          )}

          {currentStep === 'external' && (
            <Step3ExternalFactors
              opportunities={formData.opportunities}
              threats={formData.threats}
              onOpportunitiesChange={handleOpportunitiesChange}
              onThreatsChange={handleThreatsChange}
              onBack={handleBack}
              onNext={handleNext}
            />
          )}

          {currentStep === 'review' && (
            <Step4ReviewScreen
              data={formData}
              onBack={handleBack}
              onGenerateReport={handleGenerateReport}
              onEdit={handleEdit}
            />
          )}
        </div>
      </div>
    </div>
  )
}
