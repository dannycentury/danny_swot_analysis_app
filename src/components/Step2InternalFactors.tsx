import { useState } from 'react'
import { X, Plus, TrendingUp, TrendingDown, InfoIcon } from 'lucide-react'

interface Step2InternalFactorsProps {
  strengths: string[]
  weaknesses: string[]
  onStrengthsChange: (values: string[]) => void
  onWeaknessesChange: (values: string[]) => void
  onBack: () => void
  onNext: () => void
}

function Reminder({ title, description }: { title: string; description: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-gray-500 hover:text-gray-700 transition-colors"
        title="Show reminder"
      >
        <InfoIcon size={18} />
      </button>

      {isOpen && (
        <div className="absolute top-8 left-0 w-48 bg-gray-900 text-white text-xs rounded-lg p-3 z-10 shadow-lg">
          <p className="font-semibold mb-1">{title}</p>
          <p className="opacity-90">{description}</p>
          <div className="absolute bottom-full left-4 w-2 h-2 bg-gray-900 rotate-45" />
        </div>
      )}
    </div>
  )
}

function QuadrantInput({
  title,
  icon,
  color,
  values,
  onChange,
  reminder,
}: {
  title: string
  icon: React.ReactNode
  color: string
  values: string[]
  onChange: (values: string[]) => void
  reminder: { title: string; description: string }
}) {
  const colorClasses = {
    strength: 'border-green-500 bg-green-50',
    weakness: 'border-amber-500 bg-amber-50',
  }

  const textColors = {
    strength: 'text-green-700',
    weakness: 'text-amber-700',
  }

  const addItem = () => {
    onChange([...values, ''])
  }

  const updateItem = (index: number, value: string) => {
    const updated = [...values]
    updated[index] = value
    onChange(updated)
  }

  const removeItem = (index: number) => {
    onChange(values.filter((_, i) => i !== index))
  }

  return (
    <div className={`border-2 rounded-lg p-6 ${colorClasses[color as keyof typeof colorClasses]}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={textColors[color as keyof typeof textColors]}>{icon}</div>
        <h3 className={`text-xl font-bold ${textColors[color as keyof typeof textColors]}`}>
          {title}
        </h3>
        <Reminder title={reminder.title} description={reminder.description} />
      </div>

      {/* Input items */}
      <div className="space-y-3 mb-4">
        {values.map((value, index) => (
          <div key={index} className="flex gap-2">
            <input
              type="text"
              value={value}
              onChange={(e) => updateItem(index, e.target.value)}
              placeholder={`${title} ${index + 1}...`}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-sm"
            />
            <button
              onClick={() => removeItem(index)}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors"
              title="Remove"
            >
              <X size={18} />
            </button>
          </div>
        ))}
      </div>

      {/* Add button */}
      <button
        onClick={addItem}
        className={`w-full flex items-center justify-center gap-2 px-4 py-2 border-2 border-dashed rounded-lg transition-colors ${
          color === 'strength'
            ? 'border-green-300 hover:bg-green-100 text-green-700'
            : 'border-amber-300 hover:bg-amber-100 text-amber-700'
        }`}
      >
        <Plus size={18} />
        Add another
      </button>
    </div>
  )
}

export default function Step2InternalFactors({
  strengths,
  weaknesses,
  onStrengthsChange,
  onWeaknessesChange,
  onBack,
  onNext,
}: Step2InternalFactorsProps) {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Internal Factors</h2>
        <p className="text-lg text-gray-600">
          What's true about YOUR organization? (Things you can control or change)
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
        <QuadrantInput
          title="Strengths"
          icon={<TrendingUp size={28} />}
          color="strength"
          values={strengths}
          onChange={onStrengthsChange}
          reminder={{
            title: 'Internal ✓',
            description:
              'Competitive advantages you have: skills, resources, relationships, reputation.',
          }}
        />

        <QuadrantInput
          title="Weaknesses"
          icon={<TrendingDown size={28} />}
          color="weakness"
          values={weaknesses}
          onChange={onWeaknessesChange}
          reminder={{
            title: 'Internal ✓',
            description:
              'Areas to improve: gaps in skills, resources, or capabilities.',
          }}
        />
      </div>

      {/* Guidance */}
      <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-6 mb-12">
        <h3 className="font-bold text-green-900 mb-2">🎯 Internal Focus</h3>
        <p className="text-green-800 text-sm">
          Both Strengths and Weaknesses are about YOUR current state. Look inward: your team, 
          budget, technology, brand, experience, etc. These are factors you can actively manage.
        </p>
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="text-gray-700 hover:text-gray-900 font-bold px-8 py-3 rounded-lg border-2 border-gray-300 hover:border-gray-400 transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-lg transition-colors"
        >
          Next: External Factors →
        </button>
      </div>
    </div>
  )
}
