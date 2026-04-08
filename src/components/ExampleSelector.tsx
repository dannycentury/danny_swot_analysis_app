import { useState } from 'react'
import SWOTMatrix from './SWOTMatrix'

interface Example {
  id: string
  name: string
  description: string
  data: {
    strengths: string[]
    weaknesses: string[]
    opportunities: string[]
    threats: string[]
  }
}

const EXAMPLES: Example[] = [
  {
    id: 'student',
    name: 'Student Internship',
    description: 'Elena is applying for her first internship',
    data: {
      strengths: [
        'Strong GPA and technical skills',
        'Leadership experience from clubs',
        'Fluent in 3 languages',
        'Passionate about sustainability'
      ],
      weaknesses: [
        'Limited professional experience',
        'Imposter syndrome',
        'Time management with part-time job',
        'Limited network in the industry'
      ],
      opportunities: [
        'Competitive tech internship programs',
        'Emerging green tech sector',
        'Mentorship from alumni',
        'Industry conferences and networking events'
      ],
      threats: [
        'High competition from other students',
        'Economic recession slowing hiring',
        'Visa restrictions for international placements',
        'AI displacing entry-level positions'
      ]
    }
  },
  {
    id: 'coffee',
    name: 'Local Coffee Shop',
    description: 'Bean There café in a downtown neighborhood',
    data: {
      strengths: [
        'Exceptional espresso quality',
        'Loyal local community',
        'Prime corner location',
        'Strong social media presence'
      ],
      weaknesses: [
        'Higher rent than chain competitors',
        'Limited budget for marketing',
        'Small team with limited training',
        'No mobile app for orders'
      ],
      opportunities: [
        'Growing remote worker population',
        'Craft beverage trend increase',
        'Catering to offices nearby',
        'Subscription or loyalty program'
      ],
      threats: [
        'Major chains opening nearby',
        'Rising coffee bean and supply costs',
        'Delivery apps taking commissions',
        'Post-pandemic office return slowing'
      ]
    }
  },
  {
    id: 'startup',
    name: 'Tech Startup',
    description: 'CloudSync – a project management SaaS platform',
    data: {
      strengths: [
        'Innovative AI features',
        'Strong founding team with 50+ years combined experience',
        '$2M seed funding',
        'First-mover advantage in niche market'
      ],
      weaknesses: [
        'Limited brand recognition',
        'Small sales team',
        'No established customer success process',
        'Technical debt in legacy code'
      ],
      opportunities: [
        'Enterprise market expansion',
        'Integration with popular tools',
        'International market growth',
        'Acquisition by larger companies'
      ],
      threats: [
        'Well-funded competitors',
        'Changing regulations (data privacy)',
        'Customer churn if product unstable',
        'Talent acquisition in tight market'
      ]
    }
  }
]

function ExampleDetail({ example }: { example: Example }) {
  return (
    <div className="space-y-8">
      <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{example.name}</h3>
        <p className="text-gray-700">{example.description}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {/* Strengths */}
        <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6">
          <h4 className="text-lg font-bold text-green-700 mb-4">💪 Strengths</h4>
          <ul className="space-y-2">
            {example.data.strengths.map((item, idx) => (
              <li key={idx} className="text-sm text-gray-700 flex gap-2">
                <span className="text-green-600 font-bold">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="bg-amber-50 border-2 border-amber-500 rounded-lg p-6">
          <h4 className="text-lg font-bold text-amber-700 mb-4">⚠️ Weaknesses</h4>
          <ul className="space-y-2">
            {example.data.weaknesses.map((item, idx) => (
              <li key={idx} className="text-sm text-gray-700 flex gap-2">
                <span className="text-amber-600 font-bold">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Opportunities */}
        <div className="bg-blue-50 border-2 border-blue-500 rounded-lg p-6">
          <h4 className="text-lg font-bold text-blue-700 mb-4">🎯 Opportunities</h4>
          <ul className="space-y-2">
            {example.data.opportunities.map((item, idx) => (
              <li key={idx} className="text-sm text-gray-700 flex gap-2">
                <span className="text-blue-600 font-bold">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Threats */}
        <div className="bg-red-50 border-2 border-red-500 rounded-lg p-6">
          <h4 className="text-lg font-bold text-red-700 mb-4">🚨 Threats</h4>
          <ul className="space-y-2">
            {example.data.threats.map((item, idx) => (
              <li key={idx} className="text-sm text-gray-700 flex gap-2">
                <span className="text-red-600 font-bold">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function ExampleSelector() {
  const [activeExample, setActiveExample] = useState('student')

  const example = EXAMPLES.find(ex => ex.id === activeExample)!

  return (
    <div className="space-y-8">
      {/* Tabs */}
      <div className="flex flex-wrap gap-4 border-b border-gray-200">
        {EXAMPLES.map(ex => (
          <button
            key={ex.id}
            onClick={() => setActiveExample(ex.id)}
            className={`example-tab ${activeExample === ex.id ? 'active' : 'text-gray-600 hover:text-gray-900'}`}
          >
            {ex.name}
          </button>
        ))}
      </div>

      {/* Example Content */}
      <ExampleDetail example={example} />
    </div>
  )
}
