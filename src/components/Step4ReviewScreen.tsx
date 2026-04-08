import { TrendingUp, TrendingDown, Target, AlertTriangle, Edit2 } from 'lucide-react'
import { SWOTData } from '../types/swot'

interface Step4ReviewScreenProps {
  data: SWOTData
  onBack: () => void
  onGenerateReport: () => void
  onEdit: (step: 'objective' | 'internal' | 'external') => void
}

function ReviewSection({
  title,
  items,
  icon,
  color,
  onEdit,
}: {
  title: string
  items: string[]
  icon: React.ReactNode
  color: string
  onEdit: () => void
}) {
  const colorClasses = {
    strength: 'bg-green-50 border-green-500',
    weakness: 'bg-amber-50 border-amber-500',
    opportunity: 'bg-blue-50 border-blue-500',
    threat: 'bg-red-50 border-red-500',
  }

  const textColors = {
    strength: 'text-green-700',
    weakness: 'text-amber-700',
    opportunity: 'text-blue-700',
    threat: 'text-red-700',
  }

  return (
    <div className={`border-2 rounded-lg p-6 ${colorClasses[color as keyof typeof colorClasses]}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={textColors[color as keyof typeof textColors]}>{icon}</div>
          <h3 className={`text-lg font-bold ${textColors[color as keyof typeof textColors]}`}>
            {title}
          </h3>
        </div>
        <button
          onClick={onEdit}
          className={`p-2 hover:bg-opacity-20 rounded-lg transition-colors ${textColors[color as keyof typeof textColors]}`}
          title="Edit this section"
        >
          <Edit2 size={18} />
        </button>
      </div>

      {items.length === 0 ? (
        <p className={`text-sm italic ${textColors[color as keyof typeof textColors]} opacity-70`}>
          No items added yet.
        </p>
      ) : (
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={index} className="text-sm flex gap-2">
              <span className={`font-bold ${textColors[color as keyof typeof textColors]}`}>•</span>
              <span className="text-gray-800">{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Step4ReviewScreen({
  data,
  onBack,
  onGenerateReport,
  onEdit,
}: Step4ReviewScreenProps) {
  const hasAllSections = 
    data.objective.trim() &&
    (data.strengths.some(s => s.trim()) || 
     data.weaknesses.some(w => w.trim()) ||
     data.opportunities.some(o => o.trim()) ||
     data.threats.some(t => t.trim()))

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Review Your Analysis</h2>
        <p className="text-lg text-gray-600">
          Check your SWOT analysis before generating your report. You can edit any section.
        </p>
      </div>

      {/* Objective Section */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-2 border-blue-500 rounded-lg p-8 mb-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-blue-900 mb-2">Your Objective</h3>
            <p className="text-gray-800 text-base leading-relaxed">
              {data.objective}
            </p>
          </div>
          <button
            onClick={() => onEdit('objective')}
            className="p-2 hover:bg-blue-200 rounded-lg transition-colors text-blue-700 flex-shrink-0"
            title="Edit objective"
          >
            <Edit2 size={20} />
          </button>
        </div>
      </div>

      {/* SWOT Grid */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">SWOT Factors</h3>
          <div className="text-sm text-gray-600">
            {data.strengths.filter(s => s.trim()).length +
              data.weaknesses.filter(w => w.trim()).length +
              data.opportunities.filter(o => o.trim()).length +
              data.threats.filter(t => t.trim()).length}{' '}
            total factors
          </div>
        </div>

        {/* Internal Section */}
        <div className="mb-8">
          <div className="text-sm font-bold text-gray-600 uppercase tracking-wide mb-4">
            🪞 Internal Factors
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <ReviewSection
              title="Strengths"
              items={data.strengths.filter(s => s.trim())}
              icon={<TrendingUp size={24} />}
              color="strength"
              onEdit={() => onEdit('internal')}
            />
            <ReviewSection
              title="Weaknesses"
              items={data.weaknesses.filter(w => w.trim())}
              icon={<TrendingDown size={24} />}
              color="weakness"
              onEdit={() => onEdit('internal')}
            />
          </div>
        </div>

        {/* External Section */}
        <div>
          <div className="text-sm font-bold text-gray-600 uppercase tracking-wide mb-4">
            🪟 External Factors
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <ReviewSection
              title="Opportunities"
              items={data.opportunities.filter(o => o.trim())}
              icon={<Target size={24} />}
              color="opportunity"
              onEdit={() => onEdit('external')}
            />
            <ReviewSection
              title="Threats"
              items={data.threats.filter(t => t.trim())}
              icon={<AlertTriangle size={24} />}
              color="threat"
              onEdit={() => onEdit('external')}
            />
          </div>
        </div>
      </div>

      {/* Warning if incomplete */}
      {!hasAllSections && (
        <div className="bg-amber-50 border-l-4 border-amber-500 rounded-lg p-6 mb-8">
          <p className="text-amber-800 text-sm">
            ⚠️ Your analysis appears incomplete. At minimum, add your objective and at least 
            one SWOT factor to generate a meaningful report.
          </p>
        </div>
      )}

      {/* Summary stats */}
      <div className="bg-gray-50 rounded-lg p-6 mb-8 border border-gray-200">
        <h4 className="font-bold text-gray-900 mb-4">Analysis Summary</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {data.strengths.filter(s => s.trim()).length}
            </p>
            <p className="text-sm text-gray-600">Strengths</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-amber-600">
              {data.weaknesses.filter(w => w.trim()).length}
            </p>
            <p className="text-sm text-gray-600">Weaknesses</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">
              {data.opportunities.filter(o => o.trim()).length}
            </p>
            <p className="text-sm text-gray-600">Opportunities</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600">
              {data.threats.filter(t => t.trim()).length}
            </p>
            <p className="text-sm text-gray-600">Threats</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between gap-4">
        <button
          onClick={onBack}
          className="text-gray-700 hover:text-gray-900 font-bold px-8 py-3 rounded-lg border-2 border-gray-300 hover:border-gray-400 transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={onGenerateReport}
          disabled={!hasAllSections}
          className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-bold px-8 py-3 rounded-lg transition-all shadow-lg"
        >
          Generate Report ✓
        </button>
      </div>
    </div>
  )
}
