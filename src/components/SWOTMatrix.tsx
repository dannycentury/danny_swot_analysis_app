import { useState } from 'react'
import { TrendingUp, TrendingDown, Target, AlertTriangle } from 'lucide-react'

interface SWOTCardProps {
  title: string
  icon: React.ReactNode
  color: string
  proTip: string
  definition: string
  isInternal: boolean
}

function SWOTCard({ title, icon, color, proTip, definition, isInternal }: SWOTCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  const colorClasses = {
    strength: 'swot-strength bg-green-50 border-green-500',
    weakness: 'swot-weakness bg-amber-50 border-amber-500',
    opportunity: 'swot-opportunity bg-blue-50 border-blue-500',
    threat: 'swot-threat bg-red-50 border-red-500',
  }

  const textColors = {
    strength: 'text-green-700',
    weakness: 'text-amber-700',
    opportunity: 'text-blue-700',
    threat: 'text-red-700',
  }

  return (
    <div
      onClick={() => setIsFlipped(!isFlipped)}
      className={`swot-card ${colorClasses[color as keyof typeof colorClasses]} min-h-64 flex flex-col justify-center items-center text-center`}
    >
      <div className={`${isFlipped ? 'hidden' : 'flex'} flex-col items-center justify-center w-full h-full`}>
        <div className={`mb-4 ${textColors[color as keyof typeof textColors]}`}>
          {icon}
        </div>
        <h3 className={`text-2xl font-bold mb-2 ${textColors[color as keyof typeof textColors]}`}>
          {title}
        </h3>
        <p className={`text-sm ${textColors[color as keyof typeof textColors]} opacity-75 mb-4`}>
          {isInternal ? 'Internal' : 'External'}
        </p>
        <p className="text-xs text-gray-600 px-2">
          {definition}
        </p>
        <p className="text-xs text-gray-500 mt-4 font-medium">
          Click for Pro-Tip →
        </p>
      </div>

      <div className={`${isFlipped ? 'flex' : 'hidden'} flex-col items-center justify-center w-full h-full`}>
        <div className={`text-3xl mb-4 ${textColors[color as keyof typeof textColors]}`}>
          💡
        </div>
        <p className="text-sm font-bold text-gray-900 mb-4">
          Question to Ask Yourself:
        </p>
        <p className="text-base text-gray-800 leading-relaxed">
          {proTip}
        </p>
        <p className="text-xs text-gray-500 mt-6">
          Click to flip back
        </p>
      </div>
    </div>
  )
}

interface SWOTMatrixProps {
  showInternal: boolean
}

export default function SWOTMatrix({ showInternal }: SWOTMatrixProps) {
  return (
    <div className="space-y-8">
      {/* Internal/External labels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Internal Section */}
        {showInternal && (
          <div className="lg:col-span-2">
            <div className="text-sm font-bold text-gray-600 uppercase tracking-wide mb-4 text-center lg:text-left">
              🪞 Internal: The Mirror (Look Within)
            </div>
          </div>
        )}

        {/* Strengths */}
        <SWOTCard
          title="Strengths"
          icon={<TrendingUp size={48} />}
          color="strength"
          proTip="What do we do better than anyone else? What unique resources or capabilities do we possess?"
          definition="Competitive advantages and internal capabilities"
          isInternal={true}
        />

        {/* Weaknesses */}
        <SWOTCard
          title="Weaknesses"
          icon={<TrendingDown size={48} />}
          color="weakness"
          proTip="Where do we lag behind competitors? What skills or resources do we lack?"
          definition="Areas where we need improvement"
          isInternal={true}
        />
      </div>

      {/* External Section */}
      {showInternal && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="lg:col-span-2">
            <div className="text-sm font-bold text-gray-600 uppercase tracking-wide mb-4 text-center lg:text-left">
              🪟 External: The Window (Look Outside)
            </div>
          </div>

          {/* Opportunities */}
          <SWOTCard
            title="Opportunities"
            icon={<Target size={48} />}
            color="opportunity"
            proTip="What market trends or gaps can we exploit? Where can we grow or expand?"
            definition="External factors we can leverage"
            isInternal={false}
          />

          {/* Threats */}
          <SWOTCard
            title="Threats"
            icon={<AlertTriangle size={48} />}
            color="threat"
            proTip="What external factors could harm us? Who are our competitors, and what disruptions are coming?"
            definition="External challenges and risks"
            isInternal={false}
          />
        </div>
      )}

      {/* Without Internal/External grouping */}
      {!showInternal && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <SWOTCard
            title="Strengths"
            icon={<TrendingUp size={48} />}
            color="strength"
            proTip="What do we do better than anyone else? What unique resources or capabilities do we possess?"
            definition="Competitive advantages and internal capabilities"
            isInternal={true}
          />
          <SWOTCard
            title="Weaknesses"
            icon={<TrendingDown size={48} />}
            color="weakness"
            proTip="Where do we lag behind competitors? What skills or resources do we lack?"
            definition="Areas where we need improvement"
            isInternal={true}
          />
          <SWOTCard
            title="Opportunities"
            icon={<Target size={48} />}
            color="opportunity"
            proTip="What market trends or gaps can we exploit? Where can we grow or expand?"
            definition="External factors we can leverage"
            isInternal={false}
          />
          <SWOTCard
            title="Threats"
            icon={<AlertTriangle size={48} />}
            color="threat"
            proTip="What external factors could harm us? Who are our competitors, and what disruptions are coming?"
            definition="External challenges and risks"
            isInternal={false}
          />
        </div>
      )}
    </div>
  )
}
