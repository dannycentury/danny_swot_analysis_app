import { CheckCircle, XCircle } from 'lucide-react'

interface MythRealityItem {
  myth: string
  reality: string
  explanation: string
}

const MYTHS: MythRealityItem[] = [
  {
    myth: 'All Strengths are always good; all Weaknesses are always bad.',
    reality: 'Context matters. A strength in one market could be irrelevant in another. A weakness you identify might be an opportunity to innovate.',
    explanation: 'Example: Being a small, nimble company is a strength for startups but a weakness competing against established players.'
  },
  {
    myth: 'Strengths and Opportunities are the same thing.',
    reality: 'Strengths are about YOU (internal). Opportunities are about your market/environment (external).',
    explanation: 'Example: Your "strong social media presence" is a strength. "Growing demand for your product" is an opportunity.'
  },
  {
    myth: 'You should ignore Weaknesses and Threats.',
    reality: 'Understanding what can hurt you is critical. Weaknesses and Threats inform your strategy and risk mitigation.',
    explanation: 'Example: A startup should know its limitations so it can hire for those gaps or pivot before it\'s too late.'
  },
  {
    myth: 'SWOT analysis is a one-time exercise.',
    reality: 'SWOT should be revisited regularly (quarterly or annually) as your situation and market change.',
    explanation: 'Example: Economic downturns, competitor actions, or new technologies shift your entire SWOT landscape.'
  },
  {
    myth: "There's no difference between Internal vs. External factors.",
    reality: "You can directly control internals (S/W) but only respond to externals (O/T).",
    explanation: "Example: You can hire better talent to address weaknesses. You can't force customers to buy more, but you can prepare for the opportunity."
  },
  {
    myth: 'If you list it in SWOT, you must act on it.',
    reality: 'SWOT is a brainstorm. Prioritization comes next—focus on the factors that actually matter for your goals.',
    explanation: 'Example: A minor weakness might not warrant immediate action if your strategy doesn\'t depend on that area.'
  }
]

function MythRealityRow({ item }: { item: MythRealityItem }) {
  return (
    <div className="border-b border-gray-200 py-6 last:border-b-0">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Myth */}
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <XCircle className="text-red-500 flex-shrink-0 mt-1" size={24} />
            <div>
              <h4 className="font-bold text-gray-900 mb-2">Myth</h4>
              <p className="text-gray-700">{item.myth}</p>
            </div>
          </div>
        </div>

        {/* Reality */}
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={24} />
            <div>
              <h4 className="font-bold text-gray-900 mb-2">Reality</h4>
              <p className="text-gray-700">{item.reality}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Explanation */}
      <div className="mt-4 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <p className="text-sm text-gray-700">
          <span className="font-semibold text-blue-900">💡 Why? </span>
          {item.explanation}
        </p>
      </div>
    </div>
  )
}

export default function MythReality() {
  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded">
        <p className="text-gray-800">
          SWOT analysis is powerful, but only when done correctly. Here are the most common misconceptions we see:
        </p>
      </div>

      <div className="space-y-8">
        {MYTHS.map((myth, idx) => (
          <MythRealityRow key={idx} item={myth} />
        ))}
      </div>

      {/* Quick Checklist */}
      <div className="mt-12 bg-gray-50 rounded-lg p-8 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-6">✅ SWOT Analysis Checklist</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex gap-3">
            <input type="checkbox" id="check1" className="w-5 h-5 text-green-600" defaultChecked />
            <label htmlFor="check1" className="text-gray-700">Strengths are realistic & specific</label>
          </div>
          <div className="flex gap-3">
            <input type="checkbox" id="check2" className="w-5 h-5 text-green-600" defaultChecked />
            <label htmlFor="check2" className="text-gray-700">I've separated Internal from External</label>
          </div>
          <div className="flex gap-3">
            <input type="checkbox" id="check3" className="w-5 h-5 text-green-600" defaultChecked />
            <label htmlFor="check3" className="text-gray-700">Weaknesses are actionable</label>
          </div>
          <div className="flex gap-3">
            <input type="checkbox" id="check4" className="w-5 h-5 text-green-600" defaultChecked />
            <label htmlFor="check4" className="text-gray-700">I've researched market trends</label>
          </div>
          <div className="flex gap-3">
            <input type="checkbox" id="check5" className="w-5 h-5 text-green-600" defaultChecked />
            <label htmlFor="check5" className="text-gray-700">Opportunities are realistic</label>
          </div>
          <div className="flex gap-3">
            <input type="checkbox" id="check6" className="w-5 h-5 text-green-600" defaultChecked />
            <label htmlFor="check6" className="text-gray-700">I've considered my timeline</label>
          </div>
          <div className="flex gap-3">
            <input type="checkbox" id="check7" className="w-5 h-5 text-green-600" defaultChecked />
            <label htmlFor="check7" className="text-gray-700">Threats include both known & emerging risks</label>
          </div>
          <div className="flex gap-3">
            <input type="checkbox" id="check8" className="w-5 h-5 text-green-600" defaultChecked />
            <label htmlFor="check8" className="text-gray-700">I have a next action plan</label>
          </div>
        </div>
      </div>
    </div>
  )
}
