import { Mic, Monitor, Volume2 } from 'lucide-react'

export function AudioSourceSelector({ selectedSource, onSourceChange }) {
  const options = [
    { value: 'mic', label: 'Microphone Only', icon: Mic, description: 'Record your microphone audio' },
    { value: 'system', label: 'System Audio', icon: Volume2, description: 'Record system audio from the selected screen/tab' },
    { value: 'both', label: 'Both', icon: Monitor, description: 'Record both microphone and system audio' },
  ]

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-text-secondary">Audio Source</label>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {options.map((option) => {
          const Icon = option.icon
          const isSelected = selectedSource === option.value
          
          return (
            <button
              key={option.value}
              onClick={() => onSourceChange(option.value)}
              className={`
                relative flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all duration-150
                ${isSelected 
                  ? 'border-accent-primary bg-accent-primary/10' 
                  : 'border-border bg-surfaceHighlight hover:border-border/80'
                }
              `}
            >
              <Icon className={`w-5 h-5 ${isSelected ? 'text-accent-primary' : 'text-text-muted'}`} />
              <span className={`text-sm font-medium ${isSelected ? 'text-accent-primary' : 'text-text-primary'}`}>
                {option.label}
              </span>
              <span className="text-xs text-text-muted text-center">
                {option.description}
              </span>
              {isSelected && (
                <div className="absolute top-2 right-2 w-2 h-2 bg-accent-primary rounded-full" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
