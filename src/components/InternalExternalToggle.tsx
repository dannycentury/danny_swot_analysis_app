interface InternalExternalToggleProps {
  showInternal: boolean
  onToggle: (value: boolean) => void
}

export default function InternalExternalToggle({ 
  showInternal, 
  onToggle 
}: InternalExternalToggleProps) {
  return (
    <div className="bg-gray-100 rounded-full p-1 flex gap-2">
      <button
        onClick={() => onToggle(true)}
        className={`px-6 py-2 rounded-full font-medium transition-all ${
          showInternal
            ? 'bg-white text-blue-600 shadow-md'
            : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        Internal + External
      </button>
      <button
        onClick={() => onToggle(false)}
        className={`px-6 py-2 rounded-full font-medium transition-all ${
          !showInternal
            ? 'bg-white text-blue-600 shadow-md'
            : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        Compact View
      </button>
    </div>
  )
}
