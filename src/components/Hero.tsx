import { Lightbulb } from 'lucide-react'

export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-slate-900 to-blue-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-start gap-6 mb-8">
          <Lightbulb size={48} className="mt-1 flex-shrink-0" />
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              What is SWOT Analysis?
            </h1>
            <p className="text-lg text-blue-100 max-w-2xl">
              SWOT is a strategic planning framework that helps individuals and organizations 
              assess their current position by evaluating internal strengths & weaknesses, 
              and external opportunities & threats. It's the foundation for smart decision-making.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-sm text-blue-200 mb-1">S</p>
            <p className="font-bold text-green-300">Strengths</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-sm text-blue-200 mb-1">W</p>
            <p className="font-bold text-amber-300">Weaknesses</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-sm text-blue-200 mb-1">O</p>
            <p className="font-bold text-cyan-300">Opportunities</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-sm text-blue-200 mb-1">T</p>
            <p className="font-bold text-red-300">Threats</p>
          </div>
        </div>
      </div>
    </div>
  )
}
