import { MOODS } from '../lib/constants'
import { PS } from '../lib/theme'

export default function MoodPicker({ selected, onSelect }) {
  return (
    <div className="flex justify-center gap-3 flex-wrap">
      {MOODS.map((mood) => {
        const isActive = selected === mood.value
        return (
          <button
            key={mood.value}
            onClick={() => onSelect(mood.value)}
            className="flex flex-col items-center justify-center gap-1.5"
            style={{
              width: 76,
              height: 90,
              borderRadius: 16,
              border: isActive ? `3px solid ${mood.ring}` : `1.5px solid ${PS.grayBorder}`,
              background: isActive ? mood.color : PS.offWhite,
              transform: isActive ? 'scale(1.08)' : 'scale(1)',
              boxShadow: isActive ? `0 4px 16px ${mood.accent}35` : 'none',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              padding: 0,
            }}
          >
            <span className="text-3xl leading-none">{mood.emoji}</span>
            <span
              className="text-xs font-medium"
              style={{ color: isActive ? mood.ring : PS.textMuted }}
            >
              {mood.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
