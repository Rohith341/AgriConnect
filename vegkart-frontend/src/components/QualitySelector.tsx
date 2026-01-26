import type { QualityType } from '../types'

interface QualitySelectorProps {
  selectedQuality: QualityType
  onQualityChange: (quality: QualityType) => void
  disabled?: boolean
}

const qualityOptions: { value: QualityType; label: string; description: string; color: string }[] = [
  {
    value: 'PREMIUM',
    label: 'Premium',
    description: 'Best quality, hand-picked',
    color: 'bg-purple-100 text-purple-700 border-purple-300'
  },
  {
    value: 'STANDARD',
    label: 'Standard',
    description: 'Good quality, fresh',
    color: 'bg-blue-100 text-blue-700 border-blue-300'
  },
  {
    value: 'ECONOMY',
    label: 'Economy',
    description: 'Budget-friendly',
    color: 'bg-green-100 text-green-700 border-green-300'
  }
]

export const QualitySelector = ({ selectedQuality, onQualityChange, disabled = false }: QualitySelectorProps) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700">
        Select Quality
      </label>
      <div className="grid grid-cols-3 gap-2">
        {qualityOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => !disabled && onQualityChange(option.value)}
            disabled={disabled}
            className={`
              relative p-3 rounded-lg border-2 transition-all text-center
              ${selectedQuality === option.value
                ? `${option.color} border-opacity-100 shadow-sm`
                : 'bg-white border-slate-200 hover:border-slate-300'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            <div className="font-medium text-sm">{option.label}</div>
            <div className="text-xs mt-1 opacity-75">{option.description}</div>
            {selectedQuality === option.value && (
              <div className="absolute top-1 right-1 w-2 h-2 bg-current rounded-full"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
