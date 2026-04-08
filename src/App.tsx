import { useState, useEffect } from 'react'
import { SWOTData } from './types/swot'
import Hero from './components/Hero'
import SWOTMatrix from './components/SWOTMatrix'
import InternalExternalToggle from './components/InternalExternalToggle'
import ExampleSelector from './components/ExampleSelector'
import MythReality from './components/MythReality'
import AnalysisForm from './components/AnalysisForm'
import ReportPage from './components/ReportPage'
import LoadingState from './components/LoadingState'
import ErrorState from './components/ErrorState'
import { useGeminiReport } from './hooks/useGeminiReport'

type AppView = 'education' | 'analysis' | 'report'

export default function App() {
  const [showInternal, setShowInternal] = useState(true)
  const [currentView, setCurrentView] = useState<AppView>('education')
  const [analysisData, setAnalysisData] = useState<SWOTData | null>(null)
  const { report, loading, error, generateReport, reset } = useGeminiReport()

  // Generate report when moving to report view with analysis data
  useEffect(() => {
    if (currentView === 'report' && analysisData && !report && !loading) {
      generateReport(analysisData)
    }
  }, [currentView, analysisData, report, loading, generateReport])

  const handleAnalysisComplete = (data: SWOTData) => {
    setAnalysisData(data)
    setCurrentView('report')
  }

  const handleNewAnalysis = () => {
    reset()
    setAnalysisData(null)
    setCurrentView('analysis')
  }

  // Education View
  if (currentView === 'education') {
    return (
      <div className="min-h-screen bg-white">
        <Hero />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Main Educational SWOT Matrix */}
          <section className="mb-20">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
              <h2 className="text-3xl font-bold text-gray-900">The SWOT Framework</h2>
              <InternalExternalToggle 
                showInternal={showInternal}
                onToggle={setShowInternal}
              />
            </div>
            <SWOTMatrix showInternal={showInternal} />
          </section>

          {/* Example Selector */}
          <section className="mb-20 border-t pt-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Real-World Examples</h2>
            <ExampleSelector />
          </section>

          {/* Myth vs Reality */}
          <section className="border-t pt-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Myth vs. Reality</h2>
            <MythReality />
          </section>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12 mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Analyze?</h3>
            <p className="text-blue-100 mb-6">
              Now that you understand SWOT, let's create your own analysis!
            </p>
            <button 
              onClick={() => setCurrentView('analysis')}
              className="bg-white text-blue-600 font-bold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Start Your Analysis
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Analysis Form View
  if (currentView === 'analysis') {
    return (
      <div>
        {/* Back to Education button */}
        <div className="bg-gray-100 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <button
              onClick={() => setCurrentView('education')}
              className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              ← Back to Learning
            </button>
          </div>
        </div>
        <AnalysisForm onAnalysisComplete={handleAnalysisComplete} />
      </div>
    )
  }

  // Report View
  if (currentView === 'report') {
    if (loading) {
      return <LoadingState objective={analysisData?.objective || 'Your Analysis'} />
    }

    if (error) {
      return (
        <ErrorState
          error={error}
          onRetry={() => {
            if (analysisData) {
              generateReport(analysisData)
            }
          }}
          onBack={() => setCurrentView('analysis')}
        />
      )
    }

    if (report && analysisData) {
      return (
        <ReportPage
          data={analysisData}
          report={report}
          onNewAnalysis={handleNewAnalysis}
        />
      )
    }

    return null
  }

  return null
}
